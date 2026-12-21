# Keep late GPU timer results out of the next 60-frame report

[Open issue on GitHub](https://github.com/isomorphismes/holomorphic/issues/68)

A delayed result from the previous scene changes both the mean and maximum reported for the current scene. This affects the optional interactive GPU timer on the [checked Android branch](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/android/app/src/main/cpp/analytic_continuation_random.c#L1048), even if every result is ready immediately. The separate 1,800-attempt capture disables these queries.

## Reproduction

I compiled the unchanged [timer header](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/_/shader/holo_gpu_timer.h#L69-L147) with x86-64 ICK and replayed the [draw and reset cadence](https://github.com/isomorphismes/holomorphic/blob/ddff5af67b4a3f1c288eaaef9ed434641dc3b80c/android/app/src/main/cpp/analytic_continuation_random.c#L1104-L1145) using synthetic GL answers. Use four slots, no GL errors or disjoint events, and return the elapsed time assigned on the issuing draw. Feed three successive windows with 1, 9 and 1 ms per query respectively.

| When results become available | Reported means in ms | Last window max in ms | Stale samples per window |
| --- | --- | --- | --- |
| Immediately | 1, 8, 2 | 9 | 0, 1, 1 |
| Nine draws later | 1, 7, 3 | 9 | 0, 2, 2 |

The last query starts on draw 57. The last poll is on draw 56. Resetting counters at draw 60 leaves that slot pending. The next poll adds its result to the new totals. A constant 3 ms test hides the error.

## Fix and verify

- Attribute each slot to its issuing draw and window. Finish reports asynchronously or explicitly exclude and count late samples. Keep polling nonblocking. An extra poll alone leaves the delayed case broken.
- Replay both cases above. Each populated window must report its own mean and maximum of 1, 9 and 1 ms respectively. Account for attempts, pending, consumed, dropped and rejected samples without double counting.
- Test an unavailable result, a disjoint interval and context recreation. Keep the raw performance capture query-free.

This is a measurement bug. It gives no estimate of physical GPU speed. Related work on [C67 performance](https://github.com/isomorphisms/flexible-pipes/issues/236).
