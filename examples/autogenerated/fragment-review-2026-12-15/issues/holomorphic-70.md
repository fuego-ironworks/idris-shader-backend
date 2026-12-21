# Avoid repeating the full marker compositor for identical scissor rectangles

[Open issue on GitHub](https://github.com/isomorphismes/holomorphic/issues/70)

On the [checked Android branch](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/android/app/src/main/cpp/analytic_continuation_random.c#L933-L974), the localized pass submits a separate draw per visible marker. Each draw computes the **complete** ordered overlay using the same uniforms. If 64 markers have the same bounds, the same pixels are recomputed 64 times.

## Reproduction

I ran the unchanged region calculation on an ICK host adapter that records the scissor at each draw. Count only the localized overlay draws, including controls, after the field pass. The first two rows use the [existing qualification poses](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/_/shader/holo_overlay_qualification.h#L64-L120). For the stack, place all 32 explicit zeros and 32 explicit poles at the origin at zoom 1, keeping the 24 remote positions. For the separated control use one zero at −0.34 and one pole at +0.34.

| Pose | Overlay draws | Sum of rectangle areas | Distinct covered pixels |
| --- | ---: | ---: | ---: |
| 192 × 128, many markers | 65 | 37,520 | 19,851 |
| 192 × 128, zoomed out | 27 | 25,695 | 13,604 |
| 720 × 1600, stack | 65 | 51,912 | 15,624 |
| 720 × 1600, separated | 3 | 16,248 | 16,248 |

The stack repeats one 24 × 24 rectangle 64 times. The other dense cases include **partial** overlaps, which exact deduplication alone cannot remove. These are geometric counts. They don't measure fragment invocations or establish a cause of slow frames in ordinary scenes.

## Smallest useful experiment

- Collect clipped rectangles separately from factor data. Skip duplicate or wholly contained draws only where the complete output and rendering state are identical. Keep every mathematical factor, multiplicity, offscreen contribution, marker and composition order. Do not replace a sparse set with one large bounding box.
- Require exact RGBA8 equality to the full compositor for all original poses plus stacked, overlapping, edge-clipped, separated and control-overlap cases. Keep the missing-marker and missing-factor negative controls. The described stack should require just one marker draw plus the existing control region on this revision.
- Compare region preparation CPU cost, submissions, covered area and actual timings on both sparse and dense scenes. Use [correct window attribution](https://github.com/isomorphismes/holomorphic/issues/68). Retain the simple path if the common case regresses without a worthwhile dense-scene benefit.

This follows the localized pass in [C67 performance work](https://github.com/isomorphisms/flexible-pipes/issues/236).
