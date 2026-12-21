module Test.Backend.AlternateComparison

import Shader.Source

%default covering

namespace Alternate
  public export %noinline
  (<) : Double -> Double -> Bool
  (<) left right = right > left + 1.0

sumUntil : Double -> Double -> Double -> Double
sumUntil active index state =
  if Alternate.(<) index (minF active 4.0)
     then sumUntil active (index + 1.0) (state + index)
     else state

%export "glsles:fragment|u_active=uniform"
probe : Double -> ShaderFloatTuple 4
probe active =
  let result = sumUntil active 0.0 0.0
   in vec4 result result result 1.0

main : IO ()
main = pure ()
