module Backend.GLSLES.Declarations

import Core.Name

%default total

||| A display name can decorate either the full name or the method inside
||| its namespace. Keep the underlying declaration, including its namespace.
export
declarationName : Name -> Name
declarationName (DN _ underlying) = declarationName underlying
declarationName (NS owner member) = NS owner (declarationName member)
declarationName name = name

export
isDeclaration : String -> String -> Name -> Bool
isDeclaration owner member name =
  declarationName name == NS (mkNamespace owner) (UN (Basic member))

||| Only coordinate_pairing belongs to Shader.Coordinates. All other
||| supported externals, including the loop cap, belong to Shader.Source.
export
shaderPrimitive : Name -> Either String String
shaderPrimitive name =
  case declarationName name of
    NS owner (UN (Basic member)) =>
      if owner == primitiveOwner member then Right member else refuse
    _ => refuse
  where
    primitiveOwner : String -> Namespace
    primitiveOwner "coordinate_pairing" = mkNamespace "Shader.Coordinates"
    primitiveOwner _ = mkNamespace "Shader.Source"

    refuse : Either String String
    refuse = Left ("external primitive is not a canonical shader declaration: " ++
                   show (declarationName name))

export
booleanConstructor : Name -> Maybe Bool
booleanConstructor name =
  if isDeclaration "Prelude.Basics" "False" name then Just False
  else if isDeclaration "Prelude.Basics" "True" name then Just True
  else Nothing
