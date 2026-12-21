module Test.Backend.PreludeBoolean

import Shader.Source

%default covering

%noinline
choose : Double -> Bool
choose value = if value < 2.0 then True else False

%export "glsles:fragment|u_active=uniform"
probe : Double -> ShaderFloatTuple 4
probe active =
  let result = if choose active then 1.0 else 0.0
   in vec4 result result result 1.0

main : IO ()
main = pure ()
