# Design notes — Snooze excuse

The joke reframes snoozing as a deliberate, almost professional decision:
the dream is treated like a show whose plot just got good, and the snooze
button becomes an "extension" granted to it. The excuse admits the act
while shifting blame onto the dream's timing, which reads funnier than
denying the oversleep outright.

Alternatives considered: blaming the alarm clock as a toxic ex, and
claiming the bed filed a restraining order against mornings. Both leaned
on overused alarm-clock tropes; the dream-plot angle is more specific and
lands in a single beat.

Implementation: pure Node `main.ts`, no dependencies. Writes the line to
`entry.txt` under `MAKEFUN_OUTPUT_DIR` (creating the directory if needed)
and prints the same line to stdout.
