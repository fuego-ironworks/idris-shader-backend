# Fix bounded-loop miscompilation when a different comparison has the same name as <

[Open issue on GitHub](https://github.com/fuego-ironworks/idris-shader-backend/issues/77)

**Wrong result from checked source.** At `u_active = 4` a custom guard should sum 0 + 1 + 2 = 3. The generated fragment returns 6. Confirmed on main `93308d288ce9957d03591c3afc60f0c15c8c3ec7` and the app pin `8ecb501375110cb326e7fecb109f794185382112` using Idriç `2bce7677f513d711875e978bd6f5ad28b9e54d58`.

## Minimal reproduction

Start with [BoundedLoopProbe](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Example/BoundedLoopProbe.idr). Add this declaration after the default directive.

```idris
namespace Alternate
  public export %noinline
  (<) : Double -> Double -> Bool
  (<) left right = right > left + 1.0
```

Change only the condition of `sum_until` to `if Alternate.(<) index (minF active 4.0)`. Compile each source using the registered `--cg glsles` backend with `dump-anf` and `dump-ir`.

The ANF retains the distinct function and the increment in its body. The typed loop has already lost that distinction. Both fragments have SHA-256 `e2ee6a04dc62d6742d6cdc93174b92a2ca82998be83ae696144240786de82630`. At active counts 0 through 5, actual RGBA32F red-channel readback on Mesa llvmpipe 25.0.7 was **0, 0, 1, 3, 6, 6** for both. Custom semantics require **0, 0, 0, 1, 3, 3**.

## Where the meaning changes

[matchLessThan](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Backend/GLSLES/Bounded.idr#L82-L109) accepts a spelling match. [matchMinBound](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Backend/GLSLES/Bounded.idr#L59-L76) has the same problem. A separately qualified `%extern minF : Double -> Double -> Double` in the example module produces the identical loop. Calling that same external directly instead triggers the correct [canonical declaration refusal](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Backend/GLSLES/Lower.idr#L281-L289).

## Acceptance

- Check the resolved declaration and operation semantics before replacing a guard. Retain the verified primitive and genuine Prelude cases, including supported display-name wrappers. Do not infer meaning from an unqualified name or suffix.
- Preserve the custom result if supported. Otherwise fail explicitly with the qualified guard and no usable fragment. Refuse the unrelated external consistently inside and outside a loop.
- Run the original and altered probes through the real backend, check failure status for refusals and compare executed results for accepted programs. Preserve zero-trip, fractional active count, exact cap and over-cap controls. Include a regression that restores name-only matching and fails the test.

This belongs before further specialization of [structured loops](https://github.com/fuego-ironworks/idris-shader-backend/issues/39). It is independent of the [array index and liveness work](https://github.com/isomorphisms/flexible-pipes/issues/114).
