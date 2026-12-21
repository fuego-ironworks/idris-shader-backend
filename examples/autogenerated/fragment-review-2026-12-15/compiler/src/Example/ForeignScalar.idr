module Example.ForeignScalar

import Shader.Source

%default covering
%extern
minF : Double -> Double -> Double

sum_until : Double -> Double -> Double -> Double
sum_until active index state =
  if index < Example.ForeignScalar.minF active 4.0
     then sum_until active (index + 1.0) (state + index)
     else state

%export "glsles:fragment|u_active=uniform"
bounded_loop_probe : Double -> ShaderFloatTuple 4
bounded_loop_probe active =
  let accumulated = Example.ForeignScalar.minF active 4.0
   in vec4 accumulated accumulated accumulated 1.0

%export "mali-g57-valhall-mock:fragment|u_active=uniform"
bounded_loop_mock : Double -> ShaderFloatTuple 4
bounded_loop_mock = bounded_loop_probe

main : IO ()
main = pure ()
