module Test.Backend.PrimitiveComparison

import Shader.Source

%default covering

sumUntil : Double -> Double -> Double -> Double
sumUntil active index state =
  case prim__lt_Double index (minF active 4.0) of
    0 => state
    _ => sumUntil active (index + 1.0) (state + index)

%export "glsles:fragment|u_active=uniform"
probe : Double -> ShaderFloatTuple 4
probe active =
  let result = sumUntil active 0.0 0.0
   in vec4 result result result 1.0

main : IO ()
main = pure ()
