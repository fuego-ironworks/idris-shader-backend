module Test.Backend.AlternateBoolean

import Shader.Source

%default covering

namespace Alternate
  public export
  data Flag = True | False | Other Double

%noinline
choose : Double -> Alternate.Flag
choose value = if value < 2.0 then Alternate.True else Alternate.False

%noinline
asNumber : Alternate.Flag -> Double
asNumber Alternate.True = 1.0
asNumber Alternate.False = 0.0
asNumber (Alternate.Other value) = value

%export "glsles:fragment|u_active=uniform"
probe : Double -> ShaderFloatTuple 4
probe active =
  let result = asNumber (choose active)
   in vec4 result result result 1.0

main : IO ()
main = pure ()
