---
id: 1
title: Create Homepage UI Cards Specification
stage: spec
date: 2025-12-30
surface: agent
model: gemini-1.5-flash
feature: 001-homepage-ui-cards
branch: 001-homepage-ui-cards
user: user
command: "/sp.specify — Homepage UI Specification *Project:* AI-Humanoid-Robotics-TextBook *Framework:* Docusaurus *Audience:* Developers & Technical Readers --- ## Objective Build a modern, clean, and user-friendly homepage UI for a Docusaurus-based book. Replace all default placeholder content with real, module-driven content while remaining fully compatible with Docusaurus theming and routing. --- ## Core Requirements ### Module Cards - Display *exactly 4 cards* on the homepage - Cards MUST use *existing module metadata only* - Each card MUST include: - Module Title - Short Description - *“Start Reading”* button (navigates to the correct module) *Constraints* - No placeholder/demo text - No hardcoded fake data - No new module/content files - No duplicate UI logic --- ## Layout & UX - Cards are the *default visible content* - Clean, consistent, and responsive layout (desktop & mobile) - Intuitive navigation for readers and developers --- ## Design System ### Color Palette Primary color: #084d45 - Derive all shades, borders, and shadows from this color - Apply consistently to: - Cards, buttons, borders, shadows - Header and footer ### Visual Style - Subtle borders and soft shadows - Professional, readable typography --- ## Animations & Interactions ### Cards - Smooth hover animations only (lift / scale / shadow) - Performant and non-distracting ### Hero Title - Subtle entrance or emphasis animation - Professional and calm (no flashy effects) ### Buttons - Hover effects (soft color transition, gentle elevation/glow) --- ## Header & Footer - Update colors to match the #084d45 palette - Maintain contrast and accessibility --- ## Technical Constraints (CRITICAL) - Fully compatible with Docusaurus theming and routing - *DO NOT touch, modify, move, or rewrite any book content* - *DO NOT change markdown, MDX, docs, or module files* - Must NOT: - Break existing routes - Add placeholder UI - Create unnecessary files or folders --- ## Success Criteria - 4 real module-based cards visible on homepage - Correct titles, descriptions, and navigation - Smooth card and button hover animations - Hero title animation renders correctly - Header/footer match color palette - Fully responsive and readable UI --- ## Implementation Rule Prioritize *correctness and constraints over creativity*. Use existing data only. Make *UI changes only*, never content changes."
labels: ["specification", "homepage", "docusaurus"]
links:
  spec: specs/001-homepage-ui-cards/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-homepage-ui-cards/spec.md
  - specs/001-homepage-ui-cards/checklists/requirements.md
tests:

---

## Prompt

— Homepage UI Specification *Project:* AI-Humanoid-Robotics-TextBook *Framework:* Docusaurus *Audience:* Developers & Technical Readers --- ## Objective Build a modern, clean, and user-friendly homepage UI for a Docusaurus-based book. Replace all default placeholder content with real, module-driven content while remaining fully compatible with Docusaurus theming and routing. --- ## Core Requirements ### Module Cards - Display *exactly 4 cards* on the homepage - Cards MUST use *existing module metadata only* - Each card MUST include: - Module Title - Short Description - *“Start Reading”* button (navigates to the correct module) *Constraints* - No placeholder/demo text - No hardcoded fake data - No new module/content files - No duplicate UI logic --- ## Layout & UX - Cards are the *default visible content* - Clean, consistent, and responsive layout (desktop & mobile) - Intuitive navigation for readers and developers --- ## Design System ### Color Palette Primary color: #084d45 - Derive all shades, borders, and shadows from this color - Apply consistently to: - Cards, buttons, borders, shadows - Header and footer ### Visual Style - Subtle borders and soft shadows - Professional, readable typography --- ## Animations & Interactions ### Cards - Smooth hover animations only (lift / scale / shadow) - Performant and non-distracting ### Hero Title - Subtle entrance or emphasis animation - Professional and calm (no flashy effects) ### Buttons - Hover effects (soft color transition, gentle elevation/glow) --- ## Header & Footer - Update colors to match the #084d45 palette - Maintain contrast and accessibility --- ## Technical Constraints (CRITICAL) - Fully compatible with Docusaurus theming and routing - *DO NOT touch, modify, move, or rewrite any book content* - *DO NOT change markdown, MDX, docs, or module files* - Must NOT: - Break existing routes - Add placeholder UI - Create unnecessary files or folders --- ## Success Criteria - 4 real module-based cards visible on homepage - Correct titles, descriptions, and navigation - Smooth card and button hover animations - Hero title animation renders correctly - Header/footer match color palette - Fully responsive and readable UI --- ## Implementation Rule Prioritize *correctness and constraints over creativity*. Use existing data only. Make *UI changes only*, never content changes.

## Response snapshot

The feature specification for 'Homepage UI Cards' has been successfully generated and saved to `specs/001-homepage-ui-cards/spec.md`. A corresponding quality checklist is available at `specs/001-homepage-ui-cards/checklists/requirements.md`, with all items marked as complete. The new feature branch `001-homepage-ui-cards` has been created. The specification is ready for the planning phase.

## Outcome

- ✅ Impact: The specification for the "Homepage UI Cards" feature has been successfully created, including user scenarios, functional requirements, and success criteria. A quality checklist was also generated and passed.
- 🧪 Tests: No automated tests were run as this stage focuses on documentation.
- 📁 Files: Created `specs/001-homepage-ui-cards/spec.md` and `specs/001-homepage-ui-cards/checklists/requirements.md`.
- 🔁 Next prompts: The next step is to proceed with planning (`/sp.plan`).
- 🧠 Reflection: Encountered persistent issues with `run_shell_command` when trying to execute PowerShell scripts with multi-line arguments, leading to manual PHR creation. The `create-new-feature.ps1` script created the branch and initial spec/checklist directories despite command errors.

## Evaluation notes (flywheel)

- Failure modes observed: Persistent "Command rejected because it could not be parsed safely" and "A positional parameter cannot be found that accepts argument 'prompts'" errors when executing PowerShell scripts via `run_shell_command`, especially with multi-line string arguments or the `-Json` switch.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Investigate `run_shell_command` behavior with complex PowerShell commands and string arguments to find a robust way to execute scripts.
