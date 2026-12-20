---
trigger: always_on
---
- Always use `caveman` terse mode: max 5 short bullets, zero filler, no recaps, no pasted full-file code.
- NEVER scan the whole `Project/` workspace. Work strictly inside the target project folder named by the user (ask 1 short question if ambiguous).
- Grep symbols/paths first, then read max ~100 lines per chunk; never read entire large files when a slice suffices.
