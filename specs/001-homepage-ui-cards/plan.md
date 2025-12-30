# Implementation Plan: Homepage UI Cards

**Branch**: `001-homepage-ui-cards` | **Date**: 2025-12-30 | **Spec**: [specs/001-homepage-ui-cards/spec.md](specs/001-homepage-ui-cards/spec.md)
**Input**: Feature specification from `/specs/001-homepage-ui-cards/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

This plan outlines the implementation for creating a modern, clean, and user-friendly homepage UI for a Docusaurus-based book. The primary goal is to replace existing placeholder content with exactly four module-driven cards, leveraging existing module metadata while strictly adhering to Docusaurus theming and routing. The implementation will focus on UI changes only, ensuring no book content is modified and no existing routes are broken. The design includes a consistent color palette derived from `#084d45`, subtle animations for cards, buttons, and the hero title, and full responsiveness across devices.

## Technical Context

**Language/Version**: TypeScript/JavaScript (Docusaurus project)
**Primary Dependencies**: React, Docusaurus (inherent to the project)
**Storage**: N/A (Read-only UI)
**Testing**: NEEDS CLARIFICATION (Docusaurus UI testing strategy)
**Target Platform**: Web (Modern browsers)
**Project Type**: Web application (Frontend Docusaurus)
**Performance Goals**: Smooth UI interactions (60fps where animations are present), fast page load times (standard web best practices).
**Constraints**:
*   Fully compatible with Docusaurus theming and routing.
*   DO NOT touch, modify, move, or rewrite any book content (markdown, MDX, docs, module files).
*   Must NOT break existing routes.
*   Must NOT add placeholder UI not driven by actual module data.
**Scale/Scope**: Homepage UI for a single book, displaying 4 modules.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

*   **Structured, Accurate, and Spec-Driven Writing**: This plan is directly derived from the feature specification, ensuring alignment. The UI implementation will similarly adhere to the plan.
*   **Clarity, Coherence, and Consistency**: The UI implementation will aim for clarity and consistency in design and user experience, reflecting the book's brand voice.
*   **Hands-On Learning Focus**: While this feature is UI-focused, it supports the learning experience by providing clear navigation to modules.
*   **Constraints (Technology Stack)**: Sticking to Docusaurus and its ecosystem. No new major technologies introduced.
*   **Constraints (Deployment Target)**: The changes are within a Docusaurus project destined for web deployment (e.g., GitHub Pages).
*   **Constraints (Scope)**: The feature is focused on the homepage UI and aligns with the overall book scope.

No immediate constitution violations are identified.

## Project Structure

### Documentation (this feature)

```text
specs/001-homepage-ui-cards/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
my-book/
├── src/
│   ├── components/
│   │   └── HomepageFeatures/
│   │       └── index.tsx          # Likely modification here for module cards
│   ├── css/
│   │   └── custom.css             # Likely modification here for styling
│   └── pages/
│       └── index.tsx              # Homepage entry point (main modification)
├── docusaurus.config.ts           # Possible modification for theme config, color palette
├── sidebars.ts                    # Contains module structure/metadata
└── ... (other Docusaurus files)
```

**Structure Decision**: The project is a Docusaurus web application. Key modifications will be focused on `my-book/src/pages/index.tsx` for the main UI, `my-book/src/components/HomepageFeatures/index.tsx` for the card component, `my-book/src/css/custom.css` for styling, and `my-book/docusaurus.config.ts` for global theme settings. The existing `my-book/sidebars.ts` will be a crucial read-only data source for module metadata.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
