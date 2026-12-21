# Shader follower review · December 8, 2026

**The sweep completed and all three checkpoint comparisons require review.** At 5:03 p.m. EST the scheduled run on ai-ci commit `43e295b869ce0e004ff7ad245712de228cddf5a9` validated the policy, resolved the three branches and emitted one checkpoint warning per branch. The job returned success after writing the review packet. Its status describes collection. [Run log](https://github.com/isomorphisms/ai-ci/actions/runs/48172088004/job/147852555662) · [Workflow at the run revision](https://github.com/isomorphisms/ai-ci/blob/43e295b869ce0e004ff7ad245712de228cddf5a9/.github/workflows/shader-follower-sweep.yml#L112) · [Checkpoint policy](https://github.com/isomorphisms/ai-ci/blob/43e295b869ce0e004ff7ad245712de228cddf5a9/shader-followers/README.md#checkpoints)

## What changed

Each recorded checkpoint is an ancestor of its branch head. Counts include merge commits.

| Target | Checkpoint → observed head | Commits ahead | Content of the delta |
|---|---|---:|---|
| PowerVR GE8322 / GLES | [4f807b85 → f3ed48fc](https://github.com/fuego-ironworks/idris-shader-backend/compare/4f807b8561bd4704c85ce63af01c277d74c93769...f3ed48fce28bbee0c0eb9d588e061502f4f323ff) | 23 | 15 changed paths. Adds a Cauchy–Riemann checker, six generated fragment shaders, and changes to Android runner packaging, renderer checks and framebuffer acceptance. |
| Switch Tegra X1 / Maxwell | [bbaaa36a → 577cd922](https://github.com/fuego-ironworks/idris-shader-backend/compare/bbaaa36aaed1ce7f8f532826ead225aee8430cf7...577cd9220cf005c7112ee1b8093193d03befba2a) | 2 | One content commit and its merge. Adds a single GLSL example containing the checker. |
| WebGPU / WGSL | [e257a198 → feb25e3b](https://github.com/fuego-ironworks/idris-shader-backend/compare/e257a198f0b53b6a8252de5ebdd7e0c29851952f...feb25e3be79594bc4227f83a1c145f2e78206f00) | 2 | One content commit and its merge. Adds a single WGSL example containing the checker. |

## Tests performed for this review

All three sources compute the residual from the same two Cauchy–Riemann equations. They scale the tolerance by derivative magnitude and require a derivative strictly above the supplied floor for conformality. This shared formula is already present in all three languages or dialects.

| Target and evidence | Result | Limit |
|---|---|---|
| PowerVR branch GLSL ES, software execution | Compiled and linked the exact helper in a fragment shader on Mesa 25.0.7 llvmpipe. Five framebuffer readbacks matched the expected residual squared, derivative squared and two flags. | Software GLES. The helper was outside the six physical phone probes. |
| Switch branch GLSL, target compilation | UAM 1.1.0 compiled a fragment wrapper calling both helper paths. A fresh compile reproduced the 1,024-byte DKSH module byte for byte. Its SHA-256 was `670761b9d9814b68e4969ea9fd72553e34ce24c7a1c39a0ef15b35ba24ab04c0`. UAM also emitted 512 bytes of raw Maxwell code. A deliberately undeclared symbol in the helper made compilation fail. | Compiler output. Execution and numerical results on Tegra X1 remain unverified here. |
| WGSL, software execution | wgpu-native via wgpu-py 0.33.0 executed the exact helper in a compute harness on Mesa llvmpipe's OpenGL backend. Both the analytic-derivative and finite-difference paths returned the expected flags for three inputs each. | Six software results. The target CI's ordinary GLSL job runs other shaders. |

[PowerVR helper](https://github.com/fuego-ironworks/idris-shader-backend/blob/f3ed48fce28bbee0c0eb9d588e061502f4f323ff/targets/powervr-ge8322/examples/cauchy_riemann_local_check.glsl) · [Switch helper](https://github.com/fuego-ironworks/idris-shader-backend/blob/577cd9220cf005c7112ee1b8093193d03befba2a/targets/switch-maxwell-sm53/examples/cauchy_riemann_local_check.glsl) · [WGSL helper](https://github.com/fuego-ironworks/idris-shader-backend/blob/feb25e3be79594bc4227f83a1c145f2e78206f00/targets/webgpu-wgsl/examples/cauchy_riemann_local_check.wgsl)

| Input | PowerVR branch on Mesa: residual², derivative² | Cauchy–Riemann flag | Conformal flag |
|---|---|---|---|
| Identity | 0, 1 | true | true |
| Complex conjugation | 4, 1 | false | false |
| Constant | 0, 0 | true | false |
| Identity, derivative floor 1 | 0, 1 | true | false |
| Identity, derivative floor 0.5 | 0, 1 | true | true |

The GLES test used zero tolerance and a zero floor except where shown. WGSL returned the same two flags for the first three inputs on both paths at tolerance and floor `0.00001`.

## Existing physical evidence

The September 16 MIRO A1 receipt records six compile/link passes and six framebuffer passes on the PowerVR Rogue GE8322 at source `7a2c75f1564dfe82fddee4e975367faf5a3720e4`. All six recorded shader blob IDs and the runner C source still match the PowerVR head seen by the sweep. The Cauchy–Riemann helper was added separately and is outside that receipt. The Android packaging and device-specific renderer checks are local to Android. [Physical receipt](https://github.com/fuego-ironworks/idris-shader-backend/pull/16#issuecomment-5717347742) · [Device evidence index](https://github.com/fuego-ironworks/idris-shader-backend/issues/65)

The recorded checkpoints are still the three revisions in the table. The software tests and Switch compilation above supply additional evidence for a checkpoint decision. The scheduled job itself performed none of them.
