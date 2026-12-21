module Example.BoolUniform

import Shader.Source

%default covering

%export "glsles:fragment|u_active=uniform"
bounded_loop_probe : Bool -> ShaderFloatTuple 4
bounded_loop_probe active =
  let accumulated = if active then 1.0 else 0.0
   in vec4 accumulated accumulated accumulated 1.0

%export "mali-g57-valhall-mock:fragment|u_active=uniform"
bounded_loop_mock : Bool -> ShaderFloatTuple 4
bounded_loop_mock = bounded_loop_probe

main : IO ()
main = pure ()
