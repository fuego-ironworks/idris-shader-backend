# Recognize checked Bool uniforms and reject unsupported Boolean fragment inputs explicitly

[Open issue on GitHub](https://github.com/fuego-ironworks/idris-shader-backend/issues/79)

A Boolean control should work as a uniform without making the caller invent a numeric convention. On [main](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Backend/GLSLES/Signature.idr#L28-L35) and `8ecb501`, this ordinary checked entry fails with `unsupported shader entry type Prelude.Basics.Bool`.

```idris
%export "glsles:fragment|u_active=uniform"
bounded_loop_probe : Bool -> ShaderFloatTuple 4
bounded_loop_probe active =
  let accumulated = if active then 1.0 else 0.0
   in vec4 accumulated accumulated accumulated 1.0
```

Use the imports and main function from [BoundedLoopProbe](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Example/BoundedLoopProbe.idr). The [tested Idriç prelude](https://github.com/isomorphisms/Idric/blob/2bce7677f513d711875e978bd6f5ad28b9e54d58/_/libs/prelude/Prelude/Basics.idr#L165) defines `Bool` in Basics. The signature parser expects `Prelude.Types.Bool`. Internal Boolean predicates already work.

There is a second issue behind the first. Changing `uniform` to `in` gives the same refusal today, but [Emit.declaration](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Backend/GLSLES/Emit.idr#L160-L175) would write `flat in bool` once type recognition succeeds. I tested the two declarations in small **handwritten** GLES 3.00 controls with Mesa llvmpipe 25.0.7. The uniform linked and returned black and white for 0 and 1. The input failed fragment compilation with `fragment shader input cannot have type bool`.

## Acceptance

- Resolve the actual canonical Boolean type. Refuse unrelated user types called Bool. Keep storage class validation separate from type identity.
- Compile the uniform fixture with the registered backend, preserve Bool in the checked interface and IR, link the generated GLES and read back both states. Check an existing numeric branch for regression.
- Reject a Boolean fragment input with a storage-specific diagnostic before emitting a usable fragment. Do not silently change its wire type. Confirm the existing flat integer input still works with a matched vertex interface.

Keep this confined to the shader interface. It does not require changing applications that intentionally use multi-valued integer mode selectors.
