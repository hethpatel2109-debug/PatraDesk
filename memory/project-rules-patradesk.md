---
name: project-rules-patradesk
description: Core project rules for PatraDesk development.
metadata:
  type: project
---

- Offline-first: No cloud/server dependencies in v1.
- Gujarati-first: Must handle Unicode and formatting correctly.
- Modular development: Build in phases (Engine -> Memory -> Output -> Packaging).
- Privacy: No external data collection; client data stays local.
- Tech Stack: Vanilla JS/HTML/CSS initially; eventually wrap in Tauri for desktop deployment.
- Beginner-friendly: Keep technical explanations simple and step-by-step.
[[patradesk-blueprint]]
