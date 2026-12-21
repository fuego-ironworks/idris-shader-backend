# Measure fixed trip counts in generated Horner loops before adding an unrolling pass

[Open issue on GitHub](https://github.com/fuego-ironworks/idris-shader-backend/issues/78)

Can the existing backend get most of the benefit by making a single invariant visible to the driver? A previous handwritten comparison changed the trip count, indexing, initialization and loop structure together. The first experiment here changes only the source of the active count.

## Checked experiment

On backend [93308d2](https://github.com/fuego-ironworks/idris-shader-backend/blob/93308d288ce9957d03591c3afc60f0c15c8c3ec7/src/Backend/GLSLES/Emit.idr#L300-L329) with Idriç `2bce7677f513d711875e978bd6f5ad28b9e54d58`, compile the local Holomorphic motion experiment `ff50144b68a7f20a58b620433958d3bbadecad7a` three ways. In `HolomorphicLive.idr`, keep `count = int_to_double series_count` or replace the RHS by `7.0` or `33.0`. The latter two are legal **only** for degrees 6 and 32 respectively. Both retain zero-initialized Horner loops. No handwritten GLSL in these three variants.

| Generated fragment | SHA-256 |
| --- | --- |
| Runtime count | `b5e1eb39b786434b5dd3972af142a9c21eba30ed5854c5fd96cf3701851ef80f` |
| Count 7 | `5e6ecbadedb7fe83eed34ce99037b6afc839b1f38cf8e0d67332744aedd6a2ae` |
| Count 33 | `c7c282bc413b291731145f3818b457867e662576ca4eb073797d0db2c99f5e68` |

Mesa llvmpipe 25.0.7, four threads, field only, 384 × 256, zoom 0.6875, live coefficients at 4.5 seconds, 26 fixed initial factors. Each column is the median of 20 paired wall-time ratios (draw through glFinish), alternating order after four warmup pairs. Lower is faster. Every field matched the runtime version pixel for pixel.

| Fixed / runtime | Run A | Run B | Run C |
| --- | ---: | ---: | ---: |
| Wave 6 | 0.952 | 0.962 | 0.954 |
| Quotient 6 | 0.887 | 0.911 | 0.918 |
| Wave 32 | 0.877 | 0.877 | 0.826 |
| Quotient 32 | 0.718 | 0.733 | 0.789 |

Workload matters. With synthetic coefficients and a different frozen divisor, Wave 6 ratios ranged from 0.869 to 1.112. These are software timings. They cannot establish register pressure, driver unrolling or a phone speedup.

## Decision experiment

1. After [guard correctness](https://github.com/fuego-ironworks/idris-shader-backend/issues/77), use a small in-tree checked Horner fixture with one and two complex accumulators and up to 33 coefficient pairs. Pass the literal at the call site, preserve [structured loops](https://github.com/fuego-ironworks/idris-shader-backend/issues/39) and keep the runtime-count control. Share the lowering path with [typed cleanup](https://github.com/isomorphisms/flexible-pipes/issues/114). No new frontend or app-specific primitive is needed for this comparison.
2. Test switching degrees, inactive coefficients, zero count and a deliberately mismatched variant. Ensure host selection cannot silently render the wrong degree. Account for a specialized program dropping its inactive count uniform. Check raw phase/log, singularities and RGBA against the same inputs.
3. On the [physical C67](https://github.com/fuego-ironworks/idris-shader-backend/issues/67), use [the same app scenes](https://github.com/isomorphismes/holomorphic/issues/69). Separate compile/link, first draw, program switch, sustained GPU time where supported, and frame intervals. Record register or spill counts only where available.
4. Compare explicit unrolling only if a material gap remains. Include code size, startup costs and negative results. Keep the generic implementation when specialization does not pay for itself.
