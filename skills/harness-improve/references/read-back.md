# Read-Back Without the Verifier Agent

Read in step 8 when the client cannot dispatch the plugin's
read-only `harness-verifier` agent.

- **The client has subagents but not this agent.**
  Dispatch a clean-context subagent with the same input
  (every changed file, the entrypoint, and the intent lines; nothing else)
  and these checks: load conditions, pointers and commands resolve,
  entrypoint length, undefined terms, contradictions between files.
- **No subagent can be dispatched.**
  Re-read every changed file as a new agent would
  and record the read-back as degraded.

The reader gets intent lines, never the plan or the report:
a reader that knows the story fills the gaps the next agent falls into.
