# Workflows - DashFRC Memory Bank

## Memory Bank Usage Workflows

### 🆕 New Session Workflow

```
┌─────────────────────────────────────────────────┐
│          START NEW SESSION                      │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Read projectbrief.md                           │
│  ├─ What are we building?                       │
│  ├─ Core requirements                           │
│  └─ Project boundaries                          │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Read productContext.md                         │
│  ├─ Why does this exist?                        │
│  ├─ Who are the users?                          │
│  └─ How should it work?                         │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Read systemPatterns.md                         │
│  ├─ Architecture overview                       │
│  ├─ Design patterns                             │
│  └─ Component relationships                     │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Read techContext.md                            │
│  ├─ Technologies used                           │
│  ├─ Development setup                           │
│  └─ Dependencies                                │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Read activeContext.md                          │
│  ├─ Current work focus                          │
│  ├─ Recent changes                              │
│  └─ Next steps                                  │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Read progress.md                               │
│  ├─ What's completed                            │
│  ├─ What's remaining                            │
│  └─ Known issues                                │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│          READY TO WORK                          │
└─────────────────────────────────────────────────┘
```

### 🔨 Feature Development Workflow

```
┌─────────────────────────────────────────────────┐
│       FEATURE REQUEST RECEIVED                  │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Check activeContext.md                         │
│  └─ Is this aligned with current focus?         │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Review systemPatterns.md                       │
│  └─ What patterns should I use?                 │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Check techContext.md                           │
│  └─ What tools/dependencies needed?             │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  IMPLEMENT FEATURE                              │
│  ├─ Write code                                  │
│  ├─ Follow existing patterns                    │
│  └─ Test functionality                          │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update activeContext.md                        │
│  ├─ Document what changed                       │
│  ├─ Note any decisions made                     │
│  └─ Update current focus                        │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update progress.md                             │
│  ├─ Mark feature as complete                    │
│  ├─ Update "What Works" section                 │
│  └─ Note any new issues                         │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update systemPatterns.md (if needed)           │
│  └─ Document new patterns introduced            │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│       FEATURE COMPLETE                          │
└─────────────────────────────────────────────────┘
```

### 🐛 Bug Fix Workflow

```
┌─────────────────────────────────────────────────┐
│          BUG REPORTED                           │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Check progress.md                              │
│  └─ Is this a known issue?                      │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Review systemPatterns.md                       │
│  └─ Understand affected component               │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  INVESTIGATE & FIX                              │
│  ├─ Identify root cause                         │
│  ├─ Implement fix                               │
│  └─ Test thoroughly                             │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update activeContext.md                        │
│  └─ Document fix and learnings                  │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update progress.md                             │
│  └─ Remove from known issues                    │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│          BUG FIXED                              │
└─────────────────────────────────────────────────┘
```

### 📚 Memory Bank Update Workflow

```
┌─────────────────────────────────────────────────┐
│    USER REQUESTS "UPDATE MEMORY BANK"           │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Read ALL Memory Bank Files                     │
│  ├─ projectbrief.md                             │
│  ├─ productContext.md                           │
│  ├─ systemPatterns.md                           │
│  ├─ techContext.md                              │
│  ├─ activeContext.md                            │
│  └─ progress.md                                 │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Analyze Current Project State                  │
│  ├─ Check git history                           │
│  ├─ Review recent changes                       │
│  └─ Identify gaps in documentation              │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update activeContext.md                        │
│  ├─ Current work focus                          │
│  ├─ Recent changes                              │
│  ├─ Active decisions                            │
│  └─ Recent learnings                            │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update progress.md                             │
│  ├─ Completed features                          │
│  ├─ Remaining work                              │
│  ├─ Known issues                                │
│  └─ Recent milestones                           │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update systemPatterns.md (if needed)           │
│  └─ New patterns or architecture changes        │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update techContext.md (if needed)              │
│  └─ New dependencies or tools                   │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update productContext.md (if needed)           │
│  └─ Changed requirements or UX goals            │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update projectbrief.md (rarely)                │
│  └─ Only if core scope changed                  │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Verify Consistency                             │
│  └─ Ensure all files align                      │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│     MEMORY BANK UPDATED                         │
└─────────────────────────────────────────────────┘
```

### 🏗️ Architecture Change Workflow

```
┌─────────────────────────────────────────────────┐
│    ARCHITECTURE CHANGE NEEDED                   │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Review projectbrief.md                         │
│  └─ Does this align with project goals?         │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Review systemPatterns.md                       │
│  └─ Understand current architecture             │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Plan Architecture Change                       │
│  ├─ Document reasoning                          │
│  ├─ Identify affected components                │
│  └─ Plan migration path                         │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Document in activeContext.md                   │
│  └─ Active decision with rationale              │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  IMPLEMENT CHANGE                               │
│  ├─ Refactor code                               │
│  ├─ Update tests                                │
│  └─ Verify functionality                        │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update systemPatterns.md                       │
│  ├─ Document new architecture                   │
│  ├─ Update design patterns                      │
│  └─ Update component relationships              │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update progress.md                             │
│  └─ Note in "Evolution of Decisions"            │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│    ARCHITECTURE CHANGE COMPLETE                 │
└─────────────────────────────────────────────────┘
```

### 📦 Dependency Addition Workflow

```
┌─────────────────────────────────────────────────┐
│      NEW DEPENDENCY NEEDED                      │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Check techContext.md                           │
│  └─ Review existing dependencies                │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Evaluate Dependency                            │
│  ├─ Check compatibility                         │
│  ├─ Review bundle size impact                   │
│  └─ Consider alternatives                       │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Install Dependency                             │
│  └─ npm install package-name                    │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update techContext.md                          │
│  ├─ Add to dependencies list                    │
│  ├─ Document purpose                            │
│  └─ Note version                                │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update activeContext.md                        │
│  └─ Document decision to add dependency         │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│     DEPENDENCY ADDED                            │
└─────────────────────────────────────────────────┘
```

## Decision Making Workflow

```
┌─────────────────────────────────────────────────┐
│       DECISION POINT REACHED                    │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Consult projectbrief.md                        │
│  └─ Does this align with project goals?         │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Consult productContext.md                      │
│  └─ Does this serve user needs?                 │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Consult systemPatterns.md                      │
│  └─ Is there an existing pattern?               │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Consult techContext.md                         │
│  └─ What are the technical constraints?         │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Make Decision                                  │
│  ├─ Consider all context                        │
│  ├─ Evaluate trade-offs                         │
│  └─ Choose best option                          │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Document in activeContext.md                   │
│  ├─ What was decided                            │
│  ├─ Why it was decided                          │
│  └─ What alternatives were considered           │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update Relevant Context Files                  │
│  └─ Ensure consistency across files             │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│       DECISION DOCUMENTED                       │
└─────────────────────────────────────────────────┘
```

## File Hierarchy Flow

```
                projectbrief.md
                (Foundation)
                      │
        ┌─────────────┼─────────────┐
        │             │             │
        ▼             ▼             ▼
productContext.md  systemPatterns.md  techContext.md
(Why & Who)        (How)              (What)
        │             │             │
        └─────────────┼─────────────┘
                      │
                      ▼
              activeContext.md
              (Current State)
                      │
                      ▼
                progress.md
              (Status Tracking)
```

## Update Frequency Guide

```
┌──────────────────────┬─────────────────────────────┐
│ File                 │ Update Frequency            │
├──────────────────────┼─────────────────────────────┤
│ projectbrief.md      │ Rarely (scope changes)      │
│ productContext.md    │ Occasionally (UX changes)   │
│ systemPatterns.md    │ When patterns change        │
│ techContext.md       │ When dependencies change    │
│ activeContext.md     │ Every work session          │
│ progress.md          │ When features complete      │
└──────────────────────┴─────────────────────────────┘
```

## Session End Workflow

```
┌─────────────────────────────────────────────────┐
│         ENDING WORK SESSION                     │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update activeContext.md                        │
│  ├─ Current state of work                       │
│  ├─ What was accomplished                       │
│  ├─ Any blockers encountered                    │
│  └─ Next steps for next session                 │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Update progress.md                             │
│  ├─ Mark completed items                        │
│  ├─ Add new known issues                        │
│  └─ Update status                               │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│  Commit Changes                                 │
│  └─ git commit with descriptive message         │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────┐
│       SESSION COMPLETE                          │
└─────────────────────────────────────────────────┘
```

---

**Last Updated:** November 22, 2024  
**Memory Bank Version:** 1.0.0
