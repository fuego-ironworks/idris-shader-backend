# Exercise Wave and quotient through the live Android uniform upload before timing either mode

[Open issue on GitHub](https://github.com/isomorphismes/holomorphic/issues/69)

The [checked reference tests](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/_/shader/exercise-generated-emulator.grease#L76-L101) cover the five-term walk. In the subsequent **local motion experiment** `ff50144b68a7f20a58b620433958d3bbadecad7a` the [first-frame qualification order](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/android/app/src/main/cpp/analytic_continuation_random.c#L978-L994) still runs numerical and overlay probes before the first upload of the new field mode and series. The default mode is 0. The frozen performance pose also explicitly selects the reference walk. This is an integration task for the motion experiment, which is not on the linked public revision.

## How to catch a false pass

I replayed the production reference probes in a host GLES adapter on Mesa llvmpipe 25.0.7. Starting fragment SHA-256 `b5e1eb39b786434b5dd3972af142a9c21eba30ed5854c5fd96cf3701851ef80f`. In two separate diagnostic copies I reversed the sign of the Wave coefficient addition and the sign of the second product in the denominator's real part. Both copies still produced the same reference log after removing only CPU readback durations, including 34 numeric and 34 color samples. Even full versus localized overlay comparisons agreed because both draws used the same damaged math.

An independent ascending power sum checked actual phase and log modulus at 25 points (x = 0.5j and y = 0.625k for j,k from −2 to 2), times 0, 0.125, 4, 4.5 and 8.25, degrees 6 and 32, with all 26 initial factors.

| Shader | Wave failures / 250 | Quotient failures / 250 |
| --- | ---: | ---: |
| Original | 0 | 0 |
| Wave sign reversed | 192 | 0 |
| Denominator sign reversed | 0 | 196 |

This isolates test sensitivity on software GLES. It does not show that a modified APK would pass source identity checks.

## Acceptance

- Share the live scene upload with the in-app probes. Explicitly set and record mode, degree, active count, time and coefficient digest on the selected linked program. Include a 32 → 2 change to expose stale tails, plus Wave 2 at time 1 as a known-value check.
- Retain the original five-term tests, large-q rejection, exact overlay checks and byte binding. Require separate numeric and color comparisons for both modes. Fail on either sign error, dropped upload, wrong mode or missing sample set. Exercise these as controlled fixtures with their own identities.
- Replay the same frozen scene identifiers in a separate timing run without readbacks. Keep Android execution, physical renderer identity and performance results separate. Record which mode actually ran alongside [timer window accounting](https://github.com/isomorphismes/holomorphic/issues/68).

Related [C67 performance work](https://github.com/isomorphisms/flexible-pipes/issues/236).
