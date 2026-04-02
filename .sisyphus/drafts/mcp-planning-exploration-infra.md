# Draft: MCP Planning - Exploration & Infra

## Requirements (confirmed)
- [requirement]: Planning the use of MCP to orchestrate tasks in this session.
- [requirement]: Create a decision-complete work plan with zero ambiguity for downstream agents.
- [requirement]: Leverage background MCP exploration results for pattern discovery and test infra assessment.
- [requirement]: Include Metis review and plan generation steps in the eventual plan.

## Technical Decisions
- [decision]: Use MCP as the authoritative task orchestration mechanism, with background explorers for repo patterns and test infra.
- [decision]: Drafts and plans live under .sisyphus/drafts and .sisyphus/plans respectively; no code changes will be performed in this phase.
- [decision]: Metis consultation will be invoked after exploratory results are consumed to resolve gaps before final plan generation.
- [decision]: All results from background explorations are treated as inputs; assume they will be completed before the next planning turn.

## Research Findings (to be filled after results)
- [source]: background task bg_1d4e7f0c (Assess test infra) – Awaiting concrete findings.
- [source]: background task bg_6bbf9639 (Explore repo patterns) – Awaiting concrete findings.

## Open Questions
- [unanswered]: Should we proceed with the Metis review immediately after both background tasks complete, or wait for a deterministic signal?
- [unanswered]: What is the final slug/name for the plan in .sisyphus/plans/?
- [unanswered]: Is there a preferred default for plan verbosity and QA scope in this project?

## Scope Boundaries
- IN: MCP-based planning workflow; background exploration; Metis consultation; plan drafting under .sisyphus directory.
- OUT: Any code changes or deployments during planning phase.

## Next Steps (proposed)
- Wait for the remaining MCP exploration task to complete (bg_6bbf9639) and retrieve both results.
- On completion, perform Metis consultation and draft the final plan in .sisyphus/plans/mcp-planning-exploration-infra.md.
- Present plan summary and options for proceeding with work execution.
