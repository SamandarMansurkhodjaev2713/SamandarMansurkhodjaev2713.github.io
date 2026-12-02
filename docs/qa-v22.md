# BYRO v22 — cold HERO passage

The scope is the first scroll through O into the Pushkin Museum event. The image files, responsive candidates, optical masks, type treatment, and authored durations remain those of v21.

1. Reproduced a cold entrance on the public v21 in Chromium, with a fresh context and disabled HTTP cache. Measured the first swipe at 390×843 with CPU×4 and the first wheel notch at 1440×900. The early Skip path was more variable than the full intro. The room had already downloaded in these samples, including the slow frames.
2. Start preparing the room as the intro exits without waiting on HERO photo decoding. Use the same responsive candidate and existing decode path.
3. Let the intro's actual exit animation complete before hiding its layer. Retain a fallback for browsers that do not emit the event. Keep viewport reads grouped and rewrite the optical geometry only when it changes.
4. During the passage, reuse the previous frame when the destination rounds to the same physical pixel, skip the still-hidden Approach, and update pointer hit testing once the scripted scroll settles or is interrupted. The original easing, target and exact final scroll remain.
5. Rebuilt all 43 routes and passed the 15 navigation tests. Verified the asset tree against v21 byte-for-byte. The public cold measurements and screenshot are delivered with the release report.

Measurements are a lab sample. The mobile input path uses CDP touch events. Cached paint, GPU scheduling and mobile hardware differ between devices.
