module Backend.GLSLES.Codegen

import Backend.GLSLES.Emit
import Backend.GLSLES.FloatSemantics
import Backend.GLSLES.Interface
import Backend.GLSLES.IR
import Backend.GLSLES.Lower
import Backend.GLSLES.Signature
import Compiler.ANF
import Compiler.Common
import Core.Context
import Core.Core
import Core.FC
import Core.Options
import Data.String
import Idris.Syntax
import System.File
import System

%default covering

backendError : String -> Core a
backendError message = coreLift $ die ("Error: GLSL ES backend: " ++ message)

fromEither : Either String a -> Core a
fromEither (Left message) = backendError message
fromEither (Right value) = pure value

findANF : Name -> List (Name, Administrative_Normal_Form_Definition) -> Maybe Administrative_Normal_Form_Definition
findANF _ [] = Nothing
findANF wanted ((name, definition) :: rest) =
  if wanted == name then Just definition else findANF wanted rest

renderANFDefinitions : List (Name, Administrative_Normal_Form_Definition) -> String
renderANFDefinitions [] = ""
renderANFDefinitions ((name, definition) :: rest) =
  show name ++ " = " ++ show definition ++ "\n" ++ renderANFDefinitions rest

entryType : {auto c : Ref Ctxt Defs} -> Name -> Core ClosedTerm
entryType name = do
  context <- get Ctxt
  found <- lookupCtxtExact name (gamma context)
  case found of
    Nothing => backendError ("could not recover the type of exported entry " ++ show name)
    Just global => toFullNames (type global)

public export
writeShader : String -> String -> Core ()
writeShader path source = do
  result <- coreLift $ writeFile path source
  case result of
    Left error => backendError ("could not write " ++ path ++ ": " ++ show error)
    Right () => pure ()

public export
directiveValue : String -> List String -> Maybe String
directiveValue _ [] = Nothing
directiveValue needle (value :: rest) =
  if isPrefixOf needle value
     then Just (pack (drop (length (unpack needle)) (unpack value)))
     else directiveValue needle rest

selectedFloatWidth : List String -> Either String FloatWidth
selectedFloatWidth values = case directiveValue "float-width=" values of
  Nothing => Right defaultFloatWidth
  Just "" => Left "float-width directive requires f16 or f32"
  Just value => parseFloatWidth value

selectedFloatPrecision : FloatWidth -> List String -> Either String ShaderPrecision
selectedFloatPrecision width values = case directiveValue "float-precision=" values of
  Nothing => Right (shaderPrecision width)
  Just "lowp" => Right Low
  Just "mediump" => Right Medium
  Just "highp" => Right High
  Just "" => Left "float-precision directive requires lowp, mediump, or highp"
  Just value => Left ("float-precision must be lowp, mediump, or highp, received " ++ value)

requireSingleShaderExport : List (Name, String) -> Core (Name, String)
requireSingleShaderExport [] =
  backendError "no shader entry; add %export \"glsles:fragment|name=in,name=uniform\""
requireSingleShaderExport [entry] = pure entry
requireSingleShaderExport entries =
  backendError ("expected one glsles export, received " ++ show (length entries))

public export
record ExportedShader where
  constructor MkExportedShader
  shaderEntryName : Name
  shaderExportAnnotation : String
  shaderDefinitions : ShaderDefs

public export
prepareExportedShader : String -> Ref Ctxt Defs -> ClosedTerm -> Core ExportedShader
prepareExportedShader group defs term = do
  compilation <- getCompileDataWith {c = defs} [group] False Administrative_Normal_Form term
  (resolvedName, annotation) <- requireSingleShaderExport (exported compilation)
  entryName <- toFullNames resolvedName
  pure (MkExportedShader entryName annotation (anf compilation))

||| Keep the checked source type alongside the interface. Lowering erases
||| distinctions such as vector and covector coordinates with the same packing.
checkShaderEntry : Ref Ctxt Defs -> ExportedShader -> Core (EntrySpec, ClosedTerm)
checkShaderEntry defs shader = do
  annotation <- fromEither (parseRawEntry (shaderExportAnnotation shader))
  sourceType <- entryType {c = defs} (shaderEntryName shader)
  (argumentTypes, resultType) <- fromEither (shaderSignature sourceType)
  entry <- fromEither (makeEntrySpec annotation argumentTypes resultType)
  pure (entry, sourceType)

public export
checkShaderInterface : Ref Ctxt Defs -> ExportedShader -> Core EntrySpec
checkShaderInterface defs shader = do
  (entry, _) <- checkShaderEntry defs shader
  pure entry

public export
lowerExportedShader : EntrySpec -> ExportedShader -> Core FragmentProgram
lowerExportedShader spec shader = do
  let entryName = shaderEntryName shader
  let definitions = shaderDefinitions shader
  Just definition <- pure (findANF entryName definitions)
    | Nothing => backendError ("could not find Administrative_Normal_Form for exported entry " ++ show entryName)
  fromEither (lowerFragment spec entryName definitions definition)

public export
writeRequestedIR : List String -> FloatWidth -> FragmentProgram -> Core ()
writeRequestedIR requestedDirectives width program =
  case directiveValue "dump-ir=" requestedDirectives of
    Nothing => pure ()
    Just "" => backendError "dump-ir directive requires a path"
    Just path => do
      renderedIR <- fromEither (dumpFragmentIRWithWidth width program)
      writeShader path renderedIR

||| Write each diagnostic at the stage it describes so it remains available
||| when a subsequent stage rejects the shader.
public export
compileGLSLES :
  Ref Ctxt Defs ->
  Ref Syn SyntaxInfo ->
  (tmpDir : String) -> (outputDir : String) ->
  ClosedTerm -> (outfile : String) -> Core (Maybe String)
compileGLSLES defs _ _ outputDir term outfile = do
  shader <- prepareExportedShader "glsles" defs term
  (entry, sourceType) <- checkShaderEntry defs shader
  writeSourceInterface sourceType
  session <- getSession {c = defs}
  let requested = directives session
  writeRequestedANF requested shader
  program <- lowerExportedShader entry shader
  width <- fromEither (selectedFloatWidth requested)
  writeRequestedIR requested width program
  fragmentPath <- writeFragmentOutput requested width program
  pure (Just fragmentPath)
  where
    outputStem : String
    outputStem = outputDir ++ "/" ++ outfile

    writeSourceInterface : ClosedTerm -> Core ()
    writeSourceInterface sourceType = do
      schema <- fromEither (checkedSourceSchema sourceType)
      writeShader (outputStem ++ ".source-interface")
        ("schema=checked-shader-source-v1\n" ++ schema ++
         "arithmetic=shader-profile-approximation; source Double does not promise binary64\n")

    writeRequestedANF : List String -> ExportedShader -> Core ()
    writeRequestedANF requested shader =
      case directiveValue "dump-anf=" requested of
        Nothing => pure ()
        Just "" => backendError "dump-anf directive requires a path"
        Just path => writeShader path (renderANFDefinitions (shaderDefinitions shader))

    writeFragmentOutput : List String -> FloatWidth -> FragmentProgram -> Core String
    writeFragmentOutput requested width program = do
      precision <- fromEither (selectedFloatPrecision width requested)
      source <- fromEither (emitFragmentWithPrecision precision program)
      let fragmentPath = outputStem ++ ".frag"
      writeShader fragmentPath source
      pure fragmentPath

public export
executeGLSLES :
  Ref Ctxt Defs ->
  Ref Syn SyntaxInfo ->
  (tmpDir : String) -> ClosedTerm -> Core ()
executeGLSLES defs syn tmpDir term =
  coreLift $ putStrLn "GLSL ES shaders are compiled, not executed by Idris2."

public export
glslesCodegen : Codegen
glslesCodegen = MkCG compileGLSLES executeGLSLES Nothing Nothing
