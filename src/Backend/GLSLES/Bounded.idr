module Backend.GLSLES.Bounded

import Backend.GLSLES.Boolean
import Backend.GLSLES.Declarations
import Compiler.ANF
import Core.Name
import Core.TT
import Data.Either
import Data.List
import Data.Vect

%default covering

Bindings : Type
Bindings = List (Int, Administrative_Normal_Form)

public export
record BoundedLoopShape where
  constructor MkBoundedLoopShape
  loopParameters : List Int
  loopIndexParameter : Int
  loopStateParameter : Int
  loopActiveParameter : Int
  loopMaximum : Nat
  loopBody : Administrative_Normal_Form

peelLets : Administrative_Normal_Form -> (Bindings, Administrative_Normal_Form)
peelLets (Administrative_Normal_Form_Binding _ variable value scope) =
  let (rest, terminal) = peelLets scope
   in ((variable, value) :: rest, terminal)
peelLets expression = ([], expression)

lookupBinding : Int -> Bindings -> Maybe Administrative_Normal_Form
lookupBinding _ [] = Nothing
lookupBinding wanted ((variable, value) :: rest) =
  if wanted == variable then Just value else lookupBinding wanted rest

localNumber : Administrative_Normal_Form_Variable -> Maybe Int
localNumber (Administrative_Normal_Form_Local_Variable variable) = Just variable
localNumber Administrative_Normal_Form_Erased_Variable = Nothing

floatConstant : Bindings -> Administrative_Normal_Form_Variable -> Maybe Double
floatConstant bindings (Administrative_Normal_Form_Local_Variable variable) = do
  expression <- lookupBinding variable bindings
  case expression of
    Administrative_Normal_Form_Primitive_Value _ (Db value) => Just value
    Administrative_Normal_Form_Variable_Expression _ alias => floatConstant bindings alias
    _ => Nothing
floatConstant _ Administrative_Normal_Form_Erased_Variable = Nothing

naturalBound : Double -> Maybe Nat
naturalBound value =
  if value <= 0.0
     then Nothing
     else
       let candidate : Nat = cast value
        in if the Double (cast candidate) == value
              then Just candidate
              else Nothing

data ComparisonSource = PrimitiveLessThan | NamedComparison Name

record LoopGuard where
  constructor MkLoopGuard
  comparisonSource : ComparisonSource
  capFunction : Name
  indexParameter : Int
  activeParameter : Int
  maximum : Nat

||| Recognize the candidate's data flow first. A nonrecursive helper with
||| a similar condition must still be lowered as an ordinary function.
matchGuard : Administrative_Normal_Form -> Maybe LoopGuard
matchGuard (Administrative_Normal_Form_Binding _ bound cap comparison) = do
  (source, index, argument) <- comparisonOperands comparison
  guard (argument == Administrative_Normal_Form_Local_Variable bound)
  indexParameter <- localNumber index
  (primitive, active, maximum) <- capOperands cap
  Just (MkLoopGuard source primitive indexParameter active maximum)
  where
    comparisonOperands : Administrative_Normal_Form ->
      Maybe (ComparisonSource, Administrative_Normal_Form_Variable, Administrative_Normal_Form_Variable)
    comparisonOperands (Administrative_Normal_Form_Primitive_Operation _ Nothing (LT DoubleType) [index, limit]) =
      Just (PrimitiveLessThan, index, limit)
    comparisonOperands (Administrative_Normal_Form_Named_Function_Application _ Nothing name [index, limit]) =
      Just (NamedComparison name, index, limit)
    comparisonOperands _ = Nothing

    capOperands : Administrative_Normal_Form -> Maybe (Name, Int, Nat)
    capOperands (Administrative_Normal_Form_Binding _ constant
                   (Administrative_Normal_Form_Primitive_Value _ (Db value))
                   (Administrative_Normal_Form_External_Primitive _ Nothing primitive [left, right])) = do
      maximum <- naturalBound value
      let limit = Administrative_Normal_Form_Local_Variable constant
      active <- if left == limit then localNumber right
                else if right == limit then localNumber left
                else Nothing
      Just (primitive, active, maximum)
    capOperands _ = Nothing
matchGuard _ = Nothing

||| The Double method returns intToBool (prim__lt_Double left right).
||| Check the conversion on the comparison result, including its polarity.
preservesTruth : Int -> Administrative_Normal_Form -> Bool
preservesTruth result (Administrative_Normal_Form_Constant_Case _ scrutinee alternatives fallback) =
  scrutinee == Administrative_Normal_Form_Local_Variable result &&
  case constantBranches alternatives fallback of
    Right (Administrative_Normal_Form_Primitive_Value _ yes,
           Administrative_Normal_Form_Primitive_Value _ no) =>
      boolConstant yes == Just True && boolConstant no == Just False
    _ => False
preservesTruth _ _ = False

implementsDoubleLessThan : Administrative_Normal_Form_Definition -> Bool
implementsDoubleLessThan (Make_Administrative_Normal_Form_Function [left, right]
    (Administrative_Normal_Form_Binding _ result
      (Administrative_Normal_Form_Primitive_Operation _ Nothing (LT DoubleType) [first, second])
      conversion)) =
  first == Administrative_Normal_Form_Local_Variable left &&
  second == Administrative_Normal_Form_Local_Variable right &&
  preservesTruth result conversion
implementsDoubleLessThan _ = False

public export
LookupDefinition : Type
LookupDefinition = Name -> Maybe Administrative_Normal_Form_Definition

checkComparison : LookupDefinition -> ComparisonSource -> Either String ()
checkComparison _ PrimitiveLessThan = Right ()
checkComparison resolve (NamedComparison name) =
  if isDeclaration "Prelude.EqOrd" "<_Ord_Double" name &&
     maybe False implementsDoubleLessThan (resolve name)
     then Right ()
     else Left ("unsupported bounded-loop comparison: " ++ describe name)
  where
    describe : Name -> String
    describe method =
      let resolved = declarationName method in
      if method == resolved then show method
      else show method ++ " (resolved as " ++ show resolved ++ ")"

checkGuard : LookupDefinition -> LoopGuard -> Either String ()
checkGuard resolve candidate = do
  primitive <- shaderPrimitive (capFunction candidate)
  if primitive == "minF"
     then checkComparison resolve (comparisonSource candidate)
     else Left ("unsupported bounded-loop cap: " ++ show (capFunction candidate))

matchCase : Administrative_Normal_Form -> Maybe (LoopGuard, Administrative_Normal_Form, Int)
matchCase (Administrative_Normal_Form_Binding _ result condition branches) = do
  candidate <- matchGuard condition
  (step, done) <- matchBranches result branches
  state <- stateReturn done
  Just (candidate, step, state)
  where
    matchBranches : Int -> Administrative_Normal_Form -> Maybe Branches
    matchBranches result (Administrative_Normal_Form_Constant_Case _ scrutinee alternatives fallback) = do
      guard (localNumber scrutinee == Just result)
      getRight (constantBranches alternatives fallback)
    matchBranches result (Administrative_Normal_Form_Constructor_Case _ scrutinee alternatives fallback) = do
      guard (localNumber scrutinee == Just result)
      getRight (constructorBranches alternatives fallback)
    matchBranches _ _ = Nothing

    stateReturn : Administrative_Normal_Form -> Maybe Int
    stateReturn (Administrative_Normal_Form_Variable_Expression _ variable) = localNumber variable
    stateReturn _ = Nothing
matchCase _ = Nothing

argumentFor : Int -> List Int -> List Administrative_Normal_Form_Variable -> Maybe Administrative_Normal_Form_Variable
argumentFor _ [] [] = Nothing
argumentFor wanted (parameter :: params) (argument :: arguments) =
  if wanted == parameter
     then Just argument
     else argumentFor wanted params arguments
argumentFor _ _ _ = Nothing

sameInvariantArguments : Int -> Int -> List Int -> List Administrative_Normal_Form_Variable -> Bool
sameInvariantArguments _ _ [] [] = True
sameInvariantArguments indexParameter stateParameter
                       (parameter :: params) (argument :: arguments) =
  let current =
        if parameter == indexParameter || parameter == stateParameter
           then True
           else argument == Administrative_Normal_Form_Local_Variable parameter
   in current &&
      sameInvariantArguments indexParameter stateParameter params arguments
sameInvariantArguments _ _ _ _ = False

isOne : Bindings -> Administrative_Normal_Form_Variable -> Bool
isOne bindings variable = case floatConstant bindings variable of
  Just value => value == 1.0
  Nothing => False

matchIncrement : Int -> Bindings -> Administrative_Normal_Form_Variable -> Bool
matchIncrement indexParameter bindings (Administrative_Normal_Form_Local_Variable variable) =
  case lookupBinding variable bindings of
    Nothing => False
    Just expression =>
      let (innerBindings, terminal) = peelLets expression
          index = Administrative_Normal_Form_Local_Variable indexParameter in
      case terminal of
        Administrative_Normal_Form_Primitive_Operation _ Nothing (Add DoubleType) [left, right] =>
          (left == index && isOne innerBindings right) ||
          (right == index && isOne innerBindings left)
        _ => False
matchIncrement _ _ Administrative_Normal_Form_Erased_Variable = False

validParameters : List Int -> Int -> Int -> Int -> Bool
validParameters params index state active =
  index /= state && index /= active && state /= active &&
  elem index params && elem state params && elem active params

isIterationStep : Name -> List Int -> Int -> Int -> Administrative_Normal_Form -> Bool
isIterationStep self params index state step =
  let (bindings, terminal) = peelLets step in
  case terminal of
    Administrative_Normal_Form_Named_Function_Application _ Nothing called arguments =>
      called == self && sameInvariantArguments index state params arguments &&
      maybe False (matchIncrement index bindings) (argumentFor index params arguments)
    _ => False

||| Only a tail call carrying the state back to this function can become
||| a loop. Once recognized, prove the operations we are about to erase.
public export
matchBoundedLoop : LookupDefinition -> Name -> Administrative_Normal_Form_Definition ->
                   Either String (Maybe BoundedLoopShape)
matchBoundedLoop resolve self (Make_Administrative_Normal_Form_Function params body) = do
  Just (candidate, step, state) <- pure (matchCase body)
    | Nothing => Right Nothing
  let index = indexParameter candidate
  let active = activeParameter candidate
  if validParameters params index state active &&
     isIterationStep self params index state step
     then do
       checkGuard resolve candidate
       Right (Just (MkBoundedLoopShape params index state active (maximum candidate) step))
     else Right Nothing
matchBoundedLoop _ _ _ = Right Nothing
