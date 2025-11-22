# ADR-XXX: [Title of Decision]

**Status:** [Proposed | Accepted | Deprecated | Superseded]  
**Date:** YYYY-MM-DD  
**Deciders:** [List of people involved]  
**Tags:** [architecture, security, performance, etc.]

## Context

What is the issue that we're seeing that is motivating this decision or change?

## Decision

What is the change that we're proposing and/or doing?

## Rationale

Why did we choose this option? What were the key factors?

## Alternatives Considered

### Option 1: [Name]
- **Pros:**
  - Advantage 1
  - Advantage 2
- **Cons:**
  - Disadvantage 1
  - Disadvantage 2
- **Why not chosen:** Explanation

### Option 2: [Name]
- **Pros:**
  - Advantage 1
  - Advantage 2
- **Cons:**
  - Disadvantage 1
  - Disadvantage 2
- **Why not chosen:** Explanation

## Consequences

### Positive
- What becomes easier or better?
- What new capabilities do we gain?

### Negative
- What becomes harder or worse?
- What do we lose?

### Neutral
- What stays the same?
- What are the trade-offs?

## Implementation

### Required Changes
- [ ] Change 1
- [ ] Change 2
- [ ] Change 3

### Migration Path
How do we get from current state to desired state?

### Rollback Plan
How do we revert if this doesn't work out?

## Validation

How will we know if this decision was successful?
- Metric 1
- Metric 2
- Success criteria

## References

- [Link to related discussion]
- [Link to documentation]
- [Link to similar decisions]

## Notes

Any additional context, concerns, or follow-up items.

---

## Example ADR

# ADR-001: Use Supabase as Backend

**Status:** Accepted  
**Date:** 2024-10-15  
**Deciders:** Development Team  
**Tags:** architecture, backend, database

## Context

DashFRC needs a backend solution for data persistence, user management, and API access. The initial prototype used SQLite with a custom Node.js backend, but this approach has scalability and maintenance challenges.

## Decision

We will use Supabase as our backend-as-a-service platform, replacing the custom Node.js + SQLite backend.

## Rationale

- **Managed PostgreSQL:** Production-ready database without ops overhead
- **Auto-generated API:** RESTful API generated from database schema
- **Real-time capabilities:** Built-in WebSocket support for live updates
- **Authentication ready:** Supabase Auth available when needed
- **Storage ready:** File storage available when needed
- **Free tier:** Sufficient for development and small deployments
- **Developer experience:** Excellent documentation and tooling

## Alternatives Considered

### Option 1: Custom Node.js + SQLite
- **Pros:**
  - Full control over backend
  - No vendor lock-in
  - Already partially implemented
- **Cons:**
  - More code to maintain
  - Need to implement auth, storage, etc.
  - Scaling challenges
  - Deployment complexity
- **Why not chosen:** Too much maintenance overhead for the value provided

### Option 2: Firebase
- **Pros:**
  - Similar BaaS offering
  - Good documentation
  - Real-time database
- **Cons:**
  - NoSQL database (less familiar)
  - More expensive at scale
  - Less SQL-like querying
- **Why not chosen:** Team prefers SQL, Supabase has better PostgreSQL support

### Option 3: AWS Amplify
- **Pros:**
  - Full AWS ecosystem
  - Highly scalable
- **Cons:**
  - More complex setup
  - Steeper learning curve
  - Higher costs
- **Why not chosen:** Overkill for current needs, too complex

## Consequences

### Positive
- Faster development (no backend code to write)
- Better scalability out of the box
- Professional database management
- Real-time features available
- Authentication ready when needed
- File storage ready when needed

### Negative
- Vendor lock-in to Supabase
- Less control over backend logic
- Must work within Supabase constraints
- Migration effort if we need to move later

### Neutral
- Learning curve for Supabase API
- Need to understand PostgreSQL better
- Different deployment model

## Implementation

### Required Changes
- [x] Create Supabase project
- [x] Design database schema
- [x] Create SQL migration scripts
- [x] Update frontend to use Supabase client
- [x] Remove old SQLite backend
- [x] Update environment variables
- [x] Update deployment configuration

### Migration Path
1. Set up Supabase project
2. Create database schema in Supabase
3. Migrate existing data (if any)
4. Update frontend API calls
5. Test thoroughly
6. Remove old backend code
7. Update documentation

### Rollback Plan
- Keep old SQLite backend code in git history
- Can revert frontend changes if needed
- Supabase data can be exported to PostgreSQL dump

## Validation

Success criteria:
- ✅ All features work with Supabase backend
- ✅ Performance is acceptable (< 2s API calls)
- ✅ Development velocity increases
- ✅ No data loss during migration
- ✅ Team comfortable with Supabase

## References

- [Supabase Documentation](https://supabase.com/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Original backend code](../server/)

## Notes

- Consider enabling Row Level Security (RLS) in future
- Plan to migrate to Supabase Auth from custom auth
- Monitor free tier limits as project grows
