---
name: Audit Module
order: 1
featured: true
where: PT. LEN Industri · internal
status: In production
summary: Runs the full audit process for two audit units, from planning to approval.
stack: [C#, .NET, Blazor, MariaDB]
period: Mar 2025 – now
role: Backend, then fullstack
team: 1 front-end developer, 1 back-end developer and 1 business analyst
part: Backend from the start, then fullstack on its improvement. Restructured the code so new rules are safer to add, and added its first tests.
did:
  - Proposed a new back-end architecture (dependency injection, Domain-Driven Design, Clean Architecture) and pitched it to the tech lead; piloted here, planned for new modules from 2027.
  - Its dependency-injection pattern became the reference for fixing recurring peak-hour crashes during morning check-in.
  - Moved the audit rules into the entities themselves, so invalid records can't be created.
  - Added the module's first unit tests (about 100 so far).
  - Redesigned the screens on our own component library.
stages:
  - { label: First version, state: done }
  - { label: Improvement in UAT, state: now }
  - { label: Improvement in production, state: next }
---
