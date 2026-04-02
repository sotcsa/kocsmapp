## Plan Generated: MCP Planning - Exploration & Infra

## TL;DR
- Summary: A planning blueprint to transform the vanilla, non-modular repo into a plan-driven MCP orchestration workflow. Focuses on discovering repo patterns, assessing test infrastructure, and producing a decision-complete plan that enables deterministic agent execution.
- Deliverables: a) final Plan MD under .sisyphus/plans, b) guardrails and acceptance criteria doc (embedded in plan), c) stakeholder alignment prompts. 
- Effort: Large
- Parallel: YES - multi-wave execution
- Critical Path: Task 1 → Task 2 → Task 3 → Task 4 → Task 5 → Task 6

## Context
### Original Request
- Plan MCP-driven orchestration for repo patterns and test infra, producing a decision-complete plan for downstream agents. Exclude code edits in this planning phase.

### Interview Summary
- Background explorations completed: repo patterns (no src/; core files app.js, pubs.js) and test infra status uncertain; README/AGENTS.md provide architectural context.
- Decision: Use Metis for gap analysis and produce a Plan MD skeleton with Wave-based execution plan.

### Metis Review (gaps addressed)
- Key gaps: no explicit src layout; test infra absence or external; need guardrails and explicit acceptance criteria.
- Guardrails identified: scope boundaries, data-volume considerations, and clear ABCs for agent QA.
- Outcomes: A structured, evidence-backed plan with explicit tasks and QA criteria.

## Work Objectives
### Core Objective
- Produce a decision-complete MCP plan that enables deterministic agent execution without further human judgments.

### Deliverables
- A single Plan MD file at .sisyphus/plans/mcp-planning-exploration-infra.md
- An embedded guardrails/acceptance criteria section and a stakeholder alignment prompt set

### Definition of Done (DoD)
- All Plan sections populated with explicit acceptance criteria and QA scenarios
- Wave-based execution model clearly defined with dependencies
- All references to repo artifacts are concrete (absolute paths) and verifiable

### Must Have
- Plan MD with sections: Context, Graphs, Tasks, Commit Strategy, Success Criteria, TODOs
- Wave-based execution map for parallelization
- Stakeholder prompts for alignment

### Must NOT Have
- No actual code changes performed in planning phase
- No ambiguous acceptance criteria

## Verification Strategy
- Verification performed entirely by agents (no human intervention required)
- QA Scenarios included for all tasks (happy path and edge cases)
- Evidence artifacts referenced under .sisyphus/evidence/...

## Execution Strategy
### Parallel Execution Waves
- Wave 1: Discovery + Gap Analysis
- Wave 2: Orchestration Blueprint + Guardrails
- Wave 3: Final Plan Skeleton + Stakeholder Prompts

### Dependency Matrix (full plan)
- See Wave diagram below for basic dependencies

### Agent Dispatch Summary
- Wave 1: 2 tasks (Discovery, Gap Analysis)
- Wave 2: 2 tasks (Orchestration Blueprint, Guardrails)
- Wave 3: 2 tasks (Plan Skeleton, Stakeholder Prompts)

## TODOs (Caller-Added)
- See .sisyphus/todos in the next section

## Final Verification Wave
- F1. Plan Compliance Audit — oracle
- F2. Code Quality Review — unspecified-high
- F3. Real Manual QA — unspecified-high
- F4. Scope Fidelity Check — deep

## Commit Strategy
- Do not modify existing code; commit plan artifacts only
- Each Wave/task outputs a single, atomic MD plan piece with a clear rationale
- Commit messages should focus on why the plan exists and how it enables execution

## Success Criteria
- A single, coherent Plan MD that enables deterministic MCP-based execution with explicit QA criteria and stakeholder prompts

### Next Steps (What happens next)
- Print or export the Plan MD content; start the TodoWrite workflow to populate Wave 1 tasks
- After Wave 1 completion, proceed with Wave 2, then Wave 3, and finally the stakeholder alignment prompts

### References
- Repo observations: app.js, pubs.js, AGENTS.md, README.md
- Background results: bg_1d4e7f0c, bg_6bbf9639
