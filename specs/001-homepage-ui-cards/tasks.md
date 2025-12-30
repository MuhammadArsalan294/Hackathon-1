# Tasks: Homepage UI Cards

**Input**: Design documents from `/specs/001-homepage-ui-cards/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Initialize Docusaurus development environment (if not already set up) my-book/

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T002 Read Docusaurus configuration from my-book/docusaurus.config.ts for existing theme details
- [x] T003 Read module metadata from my-book/sidebars.ts to identify available modules and their paths
- [x] T004 Identify the current homepage content in my-book/src/pages/index.tsx for replacement

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

## Phase 3: User Story 1 - View Module Overview (Priority: P1) 🎯 MVP

**Goal**: Display exactly 4 module cards with titles, descriptions, and functional "Start Reading" buttons on the homepage.

**Independent Test**: A user can access the homepage and observe 4 distinct module cards, each with a title, short description, and a "Start Reading" button that navigates to the correct module page.

### Implementation for User Story 1

- [x] T005 [US1] Design and implement the basic structure for 4 module cards in my-book/src/components/HomepageFeatures/index.tsx
- [x] T006 [US1] Fetch module data (title, short description, path) from my-book/sidebars.ts for display on cards
- [x] T007 [P] [US1] Populate the first module card with extracted data in my-book/src/components/HomepageFeatures/index.tsx
- [x] T008 [P] [US1] Populate the second module card with extracted data in my-book/src/components/HomepageFeatures/index.tsx
- [x] T009 [P] [US1] Populate the third module card with extracted data in my-book/src/components/HomepageFeatures/index.tsx
- [x] T010 [P] [US1] Populate the fourth module card with extracted data in my-book/src/components/HomepageFeatures/index.tsx
- [x] T011 [US1] Implement "Start Reading" buttons on each module card that navigate to the correct module path in my-book/src/components/HomepageFeatures/index.tsx
- [x] T012 [US1] Integrate the module card display into the homepage at my-book/src/pages/index.tsx, replacing default content

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

## Phase 4: User Story 2 - Interact with Homepage UI (Priority: P2)

**Goal**: Implement smooth and non-distracting visual feedback for homepage elements, including card and button hovers, and a hero title animation.

**Independent Test**: A user can hover over module cards and buttons on the homepage and observe subtle animations. The hero title displays its animation upon page load.

### Implementation for User Story 2

- [x] T013 [US2] Implement smooth hover animations (lift, scale, or shadow) for module cards in my-book/src/css/custom.css and/or my-book/src/components/HomepageFeatures/index.tsx
- [x] T014 [US2] Implement subtle hover effects (soft color transition, gentle elevation/glow) for "Start Reading" buttons in my-book/src/css/custom.css and/or my-book/src/components/HomepageFeatures/index.tsx
- [x] T015 [US2] Implement a subtle entrance or emphasis animation for the Hero Title on the homepage in my-book/src/pages/index.tsx and/or my-book/src/css/custom.css

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

## Phase 5: User Story 3 - Consistent Branding (Priority: P2)

**Goal**: Apply a consistent color palette derived from `#084d45` to the homepage UI elements, including header, footer, cards, and buttons, ensuring accessibility.

**Independent Test**: A user can observe that the homepage header, footer, and other UI elements (cards, buttons, borders, shadows) consistently apply colors derived from the `#084d45` palette and maintain contrast.

### Implementation for User Story 3

- [x] T016 [US3] Update Docusaurus theme configuration to use primary color #084d45 in my-book/docusaurus.config.ts
- [x] T017 [US3] Apply styling to header and footer to match the #084d45 palette in my-book/src/css/custom.css
- [x] T018 [US3] Apply consistent styling derived from the #084d45 palette to module cards (borders, shadows) in my-book/src/css/custom.css
- [x] T019 [US3] Apply consistent styling derived from the #084d45 palette to "Start Reading" buttons in my-book/src/css/custom.css
- [x] T020 [US3] Ensure overall UI maintains contrast and accessibility with the new color palette in my-book/src/css/custom.css

**Checkpoint**: All user stories should now be independently functional

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final review, responsiveness, verification, and optional testing setup.

- [x] T021 Ensure homepage layout is responsive across desktop and mobile in my-book/src/css/custom.css
- [x] T022 Verify that no existing book content files (markdown, MDX, docs, module files) have been modified
- [x] T023 Verify that no existing Docusaurus routes are broken
- [x] T024 Perform manual UI testing to confirm all animations and interactions function as expected
- [x] T025 Consider setting up automated E2E tests (Cypress/Playwright) for critical user flows
- [x] T026 Consider setting up visual regression tests (VRT) for key homepage elements

## Dependencies & Execution Order

### Phase Dependencies

-   **Setup (Phase 1)**: No dependencies - can start immediately
-   **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
-   **User Stories (Phase 3+)**: All depend on Foundational phase completion
    -   User stories can then proceed in parallel (if staffed)
    -   Or sequentially in priority order (P1 → P2 → P3)
-   **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

-   **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
-   **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
-   **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

-   Tests (if included) MUST be written and FAIL before implementation
-   Models before services
-   Services before endpoints
-   Core implementation before integration
-   Story complete before moving to next priority

### Parallel Opportunities

-   All Setup tasks marked [P] can run in parallel
-   All Foundational tasks marked [P] can run in parallel (within Phase 2)
-   Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
-   All tests for a user story marked [P] can run in parallel
-   Models within a story marked [P] can run in parallel
-   Different user stories can be worked on in parallel by different team members

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
# Not applicable as automated tests are optional and not yet requested.

# Launch all tasks for populating individual module cards for User Story 1 together:
- [ ] T007 [P] [US1] Populate the first module card with extracted data in my-book/src/components/HomepageFeatures/index.tsx
- [ ] T008 [P] [US1] Populate the second module card with extracted data in my-book/src/components/HomepageFeatures/index.tsx
- [ ] T009 [P] [US1] Populate the third module card with extracted data in my-book/src/components/HomepageFeatures/index.tsx
- [ ] T010 [P] [US1] Populate the fourth module card with extracted data in my-book/src/components/HomepageFeatures/index.tsx
```

## Implementation Strategy

### MVP First (User Story 1 Only)

1.  Complete Phase 1: Setup
2.  Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3.  Complete Phase 3: User Story 1
4.  **STOP and VALIDATE**: Test User Story 1 independently
5.  Deploy/demo if ready

### Incremental Delivery

1.  Complete Setup + Foundational → Foundation ready
2.  Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3.  Add User Story 2 → Test independently → Deploy/Demo
4.  Add User Story 3 → Test independently → Deploy/Demo
5.  Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1.  Team completes Setup + Foundational together
2.  Once Foundational is done:
    -   Developer A: User Story 1
    -   Developer B: User Story 2
    -   Developer C: User Story 3
3.  Stories complete and integrate independently

## Notes

-   [P] tasks = different files, no dependencies
-   [Story] label maps task to specific user story for traceability
-   Each user story should be independently completable and testable
-   Verify tests fail before implementing
-   Commit after each task or logical group
-   Stop at any checkpoint to validate story independently
-   Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
