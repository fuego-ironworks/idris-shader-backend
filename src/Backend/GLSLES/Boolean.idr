module Backend.GLSLES.Boolean

import Backend.GLSLES.Declarations
import Compiler.ANF
import Core.TT
import Data.List

%default total

export
boolConstant : Constant -> Maybe Bool
boolConstant (I 0) = Just False
boolConstant (I 1) = Just True
boolConstant (I8 0) = Just False
boolConstant (I8 1) = Just True
boolConstant (I16 0) = Just False
boolConstant (I16 1) = Just True
boolConstant (I32 0) = Just False
boolConstant (I32 1) = Just True
boolConstant (I64 0) = Just False
boolConstant (I64 1) = Just True
boolConstant (BI 0) = Just False
boolConstant (BI 1) = Just True
boolConstant (B8 0) = Just False
boolConstant (B8 1) = Just True
boolConstant (B16 0) = Just False
boolConstant (B16 1) = Just True
boolConstant (B32 0) = Just False
boolConstant (B32 1) = Just True
boolConstant (B64 0) = Just False
boolConstant (B64 1) = Just True
boolConstant _ = Nothing

public export
Branches : Type
Branches = (Administrative_Normal_Form, Administrative_Normal_Form)

||| Resolve both alternatives before lowering or specializing a case.
||| Default branches may fill a missing alternative, never mask an
||| unrecognized constructor.
selectBranches : List (Bool, Administrative_Normal_Form) ->
                 Maybe Administrative_Normal_Form -> Either String Branches
selectBranches alternatives fallback = do
  whenFalse <- branch False "false"
  whenTrue <- branch True "true"
  Right (whenTrue, whenFalse)
  where
    branch : Bool -> String -> Either String Administrative_Normal_Form
    branch tag label =
      case lookup tag alternatives <|> fallback of
        Just body => Right body
        Nothing => Left ("boolean case has no " ++ label ++ "/default branch")

export
constantBranches : List Administrative_Normal_Form_Constant_Alternative ->
                   Maybe Administrative_Normal_Form -> Either String Branches
constantBranches alternatives fallback = do
  branches <- traverse decode alternatives
  selectBranches branches fallback
  where
    decode : Administrative_Normal_Form_Constant_Alternative ->
             Either String (Bool, Administrative_Normal_Form)
    decode (Make_Administrative_Normal_Form_Constant_Alternative tag body) =
      case boolConstant tag of
        Just value => Right (value, body)
        Nothing => Left ("unsupported boolean case constant: " ++ show tag)

export
constructorBranches : List Administrative_Normal_Form_Constructor_Alternative ->
                      Maybe Administrative_Normal_Form -> Either String Branches
constructorBranches alternatives fallback = do
  branches <- traverse decode alternatives
  selectBranches branches fallback
  where
    decode : Administrative_Normal_Form_Constructor_Alternative ->
             Either String (Bool, Administrative_Normal_Form)
    decode (Make_Administrative_Normal_Form_Constructor_Alternative name _ _ fields body) =
      case (booleanConstructor name, fields) of
        (Just value, []) => Right (value, body)
        _ => Left ("unsupported boolean case constructor: " ++ show (declarationName name))
