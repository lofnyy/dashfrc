# Memory Bank - DashFRC

## Overview
This Memory Bank serves as the complete knowledge base for the DashFRC project. It's designed to enable seamless continuity across development sessions, especially when memory resets occur.

## Purpose
After each session reset, the Memory Bank provides:
- Complete project understanding
- Current state and progress
- Technical decisions and patterns
- Next steps and priorities

## File Structure

### Core Files (Always Read First)

#### 1. `projectbrief.md` - Foundation
**Read this FIRST**
- Project identity and purpose
- Core requirements and goals
- Success criteria
- Project boundaries

#### 2. `productContext.md` - The Why
**Read this SECOND**
- Why this project exists
- User problems and solutions
- User journeys and personas
- Design principles

#### 3. `systemPatterns.md` - The How
**Read this THIRD**
- Architecture overview
- Design patterns in use
- Component relationships
- Critical implementation paths

#### 4. `techContext.md` - The What
**Read this FOURTH**
- Technologies and tools
- Development setup
- Dependencies
- Deployment process

#### 5. `activeContext.md` - The Now
**Read this FIFTH**
- Current work focus
- Recent changes
- Next immediate steps
- Active decisions

#### 6. `progress.md` - The Status
**Read this LAST**
- What's completed
- What's remaining
- Known issues
- Recent milestones

## Reading Order

```
START HERE
    ↓
projectbrief.md (What are we building?)
    ↓
productContext.md (Why and for whom?)
    ↓
systemPatterns.md (How is it built?)
    ↓
techContext.md (What tools do we use?)
    ↓
activeContext.md (What's happening now?)
    ↓
progress.md (Where are we?)
    ↓
READY TO WORK
```

## When to Update

### Update `activeContext.md` when:
- Starting new feature work
- Making important decisions
- Discovering new patterns
- Changing direction
- Learning something important

### Update `progress.md` when:
- Completing features
- Discovering bugs
- Reaching milestones
- Updating status

### Update `systemPatterns.md` when:
- Adding new architectural patterns
- Changing component structure
- Implementing new design patterns
- Refactoring major systems

### Update `techContext.md` when:
- Adding dependencies
- Changing build process
- Updating deployment
- Modifying configuration

### Update `productContext.md` when:
- User requirements change
- Adding new user personas
- Changing UX goals
- Modifying workflows

### Update `projectbrief.md` when:
- Project scope changes
- Core requirements shift
- Success criteria evolve
- (Rarely changes)

## Quick Start Guide

### For New Session
1. Read ALL core files in order
2. Check `activeContext.md` for current focus
3. Review `progress.md` for status
4. Begin work with full context

### For Continuing Work
1. Skim `activeContext.md` for recent changes
2. Check `progress.md` for what's done
3. Update files as you work
4. Document decisions and learnings

### For Major Updates
1. Review ALL files
2. Update relevant sections
3. Ensure consistency across files
4. Document in `activeContext.md`

## File Relationships

```
projectbrief.md (Foundation)
    ├── Defines → productContext.md (User focus)
    ├── Guides → systemPatterns.md (Technical approach)
    └── Constrains → techContext.md (Tool choices)
            ↓
    activeContext.md (Current state)
            ↓
    progress.md (Status tracking)
```

## Best Practices

### DO
✅ Read all files at session start  
✅ Update immediately after changes  
✅ Be specific and detailed  
✅ Include code examples  
✅ Document decisions and reasoning  
✅ Keep files synchronized  
✅ Use clear, concise language  

### DON'T
❌ Skip reading files  
❌ Make assumptions  
❌ Leave files outdated  
❌ Be vague or generic  
❌ Forget to document learnings  
❌ Create conflicting information  
❌ Use jargon without explanation  

## Memory Bank Workflow

### Starting Work
```
1. Read projectbrief.md
2. Read productContext.md
3. Read systemPatterns.md
4. Read techContext.md
5. Read activeContext.md
6. Read progress.md
7. Understand current state
8. Begin work
```

### During Work
```
1. Make changes
2. Document decisions in activeContext.md
3. Update progress.md when completing tasks
4. Note any new patterns in systemPatterns.md
5. Keep files current
```

### Ending Session
```
1. Update activeContext.md with current state
2. Update progress.md with completed work
3. Document any blockers or next steps
4. Ensure all changes are documented
```

## Maintenance

### Weekly
- Review all files for accuracy
- Update outdated information
- Consolidate learnings
- Clean up redundant content

### Monthly
- Major review of all files
- Reorganize if needed
- Archive old decisions
- Update project status

### On Demand
- When user requests "update memory bank"
- After major features
- Before important milestones
- When onboarding new contributors

## Additional Files

Create additional files in `memory-bank/` for:
- Complex feature documentation
- API specifications
- Testing strategies
- Deployment procedures
- Architecture decision records (ADRs)

Name them descriptively:
- `feature-tutorial-system.md`
- `api-reference.md`
- `testing-strategy.md`
- `deployment-guide.md`
- `adr-001-backend-choice.md`

## Success Indicators

The Memory Bank is working well when:
- ✅ You can start work immediately after reading
- ✅ No confusion about project state
- ✅ All decisions are documented
- ✅ Technical patterns are clear
- ✅ Progress is trackable
- ✅ Context is never lost

## Version
**Memory Bank Version:** 1.0.0  
**Created:** November 22, 2024  
**Last Updated:** November 22, 2024  
**Project Version:** 0.28.1
