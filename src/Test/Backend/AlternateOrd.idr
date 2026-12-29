module Test.Backend.AlternateOrd

import Shader.Source

%default covering

[Reversed] Ord Double where
  (<) left right = intToBool (prim__lt_Double right left)

sumUntil : Double -> Double -> Double -> Double
sumUntil active index state =
  if Prelude.EqOrd.(<) @{Reversed} index (minF active 4.0)
     then sumUntil active (index + 1.0) (state + index)
     else state

%export "glsles:fragment|u_active=uniform"
probe : Double -> ShaderFloatTuple 4
probe active =
  let result = sumUntil active 0.0 0.0
   in vec4 result result result 1.0

main : IO ()
main = pure ()
