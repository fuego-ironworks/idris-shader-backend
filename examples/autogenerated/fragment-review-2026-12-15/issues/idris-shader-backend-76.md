# Trace generated GLSL lines back to checked helper calls, including shared expressions

[Open issue on GitHub](https://github.com/fuego-ironworks/idris-shader-backend/issues/76)

When a driver reports a line in the generated fragment, it should be possible to find the checked computation that produced it. One line can serve several source expressions.

## A small case already in this repository

[CompilerSphere](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Example/CompilerSphere.idr#L20-L33) uses `sinF time` for both `pz` and `pulse`. The [checked-in IR](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/generated/compiler-sphere.ir) assigns the calls to `_idris_t4` and `_idris_t30`. In the [fragment](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/generated/compiler-sphere.frag#L14-L40), line 14 evaluates sine once and line 39 reuses `_idris_t4`. Looking for the second identifier in GLSL fails. Recomputing sine to restore the name would undo a useful optimization.

[Lower](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Backend/GLSLES/Lower.idr#L475-L487) has a helper stack, and [Emit](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Backend/GLSLES/Emit.idr#L245-L265) decides which aliases survive. The [Idriç ANF conversion](https://github.com/isomorphisms/Idric/blob/2bce7677f513d711875e978bd6f5ad28b9e54d58/Compiler/ANF.idr#L206-L209) retains file context but assigns a number to the let binding. Use the information that survives before proposing a change to the compiler API.

## First pass

- Add an optional plain-text source map linking checked source locations and qualified helper calls to typed IR values, then to final GLSL lines. Mark unavailable locations explicitly. Retain multiple origins for a shared expression and distinguish an alias from a removed computation.
- Support both directions. Starting at either sine call should find the same emitted statement. Starting at that statement should explain both uses. Include a nested helper in a branch, a loop-carried value and an operand-only identity.
- Bind the map to the exact emitted bytes and source revision. Reject a stale map after a source or fragment change. Repeated compiles should give deterministic maps without absolute build paths.
- Enabling the map must leave production GLSL bytes, uniform names and the one-sine check unchanged. Include a larger checked fragment to check usefulness beyond the sphere.

This covers review of successfully emitted code. Coordinate it with [typed cleanup](https://github.com/isomorphisms/flexible-pipes/issues/114) and [mathematical naming](https://github.com/isomorphisms/flexible-pipes/issues/116) so later passes can carry the same provenance.
