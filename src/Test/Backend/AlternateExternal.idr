module Test.Backend.AlternateExternal

import Shader.Source
import Test.Backend.AlternateMinimum

%default covering

%export "glsles:fragment|u_active=uniform"
probe : Double -> ShaderFloatTuple 4
probe active =
  let result = AlternateMinimum.minF active 4.0
   in vec4 result result result 1.0

main : IO ()
main = pure ()
