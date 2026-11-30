# Read-Back Without the Verifier Agent

Read in step 7 when the client cannot dispatch the plugin's
read-only `harness-verifier` agent.

- **Another subagent can be dispatched.**
  Use any clean-context subagent with the same input
  (the paths and their intent lines, nothing else),
  asking per file for its load condition, unresolved pointers,
  conflicting facts, undefined terms,
  and whether it does what its intent line says.
- **No subagent can be dispatched.**
  Re-read the files yourself in a fresh pass from the entrypoint,
  as an agent that never saw this build,
  and record the read-back as degraded.

Either way, fix every gap and read the fixed files back the same way.
