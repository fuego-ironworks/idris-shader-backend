# GPU fragment review · December 15, 2026

Fix the loop guard first. A checked program computing 3 returned 6 on the current backend. Establish that the right scene is running and that timings belong to that scene before choosing a specialization strategy. All seven issues were created and read back on GitHub. No product change is included.

## Order of work

| Issue | What the first pass established |
| --- | --- |
| [Backend 77](issues/idris-shader-backend-77.md) | A user-defined comparison and the built-in comparison collapse to the same shader. The ANF still distinguishes them. |
| [Holomorphic 68](issues/holomorphic-68.md) | Attributed to the wrong 60-frame window, simulated 1, 9, 1 ms loads report 1, 8, 2 ms. |
| [Holomorphic 69](issues/holomorphic-69.md) | Reversing one sign in either analytic mode left the old probes unchanged. Independent per-mode samples caught both errors. |
| [Backend 76](issues/idris-shader-backend-76.md) | Follow both source uses of a shared sine through the IR into one emitted statement. Keep the map separate from the shipping bytes. |
| [Backend 79](issues/idris-shader-backend-79.md) | The current prelude places Bool in a different module from the one recognized by the signature parser. Storage class also matters. |
| [Backend 78](issues/idris-shader-backend-78.md) | Constant term counts improve some software draws without explicit loop expansion. Test on hardware before choosing a policy. |
| [Holomorphic 70](issues/holomorphic-70.md) | A synthetic stack of 64 markers submits the same clipped rectangle 64 times. The ordinary separated pose has no overlap. |

Existing work covers [typed cleanup and index safety](https://github.com/isomorphisms/flexible-pipes/issues/114), [precision and visible error](https://github.com/fuego-ironworks/idris-shader-backend/issues/61) and [physical C67 acceptance](https://github.com/fuego-ironworks/idris-shader-backend/issues/67). The controlled comparisons here keep high precision fixed. Register pressure and spills remain unknown.

## Evidence

* The compiler directory includes checked sources, ANF, typed IR, interfaces, emitted fragments and refusal logs. Backend main was [93308d2](https://github.com/fuego-ironworks/idris-shader-backend/commit/93308d288ce9957d03591c3afc60f0c15c8c3ec7), the app pin was [8ecb501](https://github.com/fuego-ironworks/idris-shader-backend/commit/8ecb501375110cb326e7fecb109f794185382112) and Idriç was [2bce767](https://github.com/isomorphisms/Idric/commit/2bce7677f513d711875e978bd6f5ad28b9e54d58). ConwayWallpaper is a diagnostic port of [the original](https://github.com/isomorphismes/Conway/blob/fe6f997bf4ab15b81f630a36568ca4d3afdf42ff/wallpapers/ConwayWallpaper.idric) with the tuple spelling updated. It does not describe the current Conway APK.
* The Android directory contains the two host simulations using [ddff5af](https://github.com/isomorphismes/holomorphic/commit/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c). The GLES host adapter uses the later, unmerged Holomorphic motion experiment at ff50144b68a7f20a58b620433958d3bbadecad7a. Its runtime-count shader has the same bytes as the tested APK asset. The fixed-count variants were never packaged.
* The GLES directory holds raw measurements. The two damaged fragments are deliberate changes to generated text. Their numerical logs have 530 checks each, including 500 live-law rows and 30 additional controls. The issue table reports only the 500 live-law rows. The Boolean driver comparisons are handwritten controls. Raw reference logs include readback durations, which vary between runs.
* A.fixed, B.fixed and C.fixed are independent launches using the live coefficients at t = 4.5 and all 26 initial factors. Mode 1 is Wave, mode 2 the quotient. Ratios are medians of per-pair ratios. The numbered directories use synthetic coefficients and either zero or 26 factors. The fixed variants use literal counts in checked source. The zero and lead controls use hand-unrolled GLSL with zero and leading-coefficient initialization respectively. The timing includes host overhead through glFinish. Measure before drawing any conclusion about the phone.

## Replay

The Makefile takes an absolute x86-64 ICK executable as ICK, header flags as INCLUDES, EGL and GLES link flags as GL_LIBS, and an optional absolute output directory as OUT. It uses the bundled shaders. The check target reproduces the observed failures on Mesa llvmpipe 25.0.7 with LLVM 19.1.7. Passing means the original defects were reproduced, including the bad result of 6. The live target repeats one fixed-count comparison. Both targets were exercised from this archive layout. Neither installs an APK.

To regenerate, use the backend at the indicated revision with the matching Idriç API. Stage the selected source in its src/Example directory. Use the registered idris2-glsles executable with --cg glsles, --source-dir src, a fresh --output-dir, --directive dump-anf=PATH, --directive dump-ir=PATH, the matching source path and -o NAME. Preserve the default precision. Toolchains and vendor drivers are external.
