# Active Context - DashFRC

## Current Work Focus
Project auditing and Memory Bank synchronization.

## Recent Changes
- ✅ **Games System Added**:
  - Implemented `Games/` directory with `FRCTrivia.jsx` and `ReactionTime.jsx`
  - Added Games navigation in `App.jsx`
- ⏸️ **Password Reset Disabled**:
  - Feature implemented but temporarily removed from UI per user request
  - Code exists (`api.js`) and table (`password_reset_codes`) ready for future re-activation
- ✅ Memory Bank Updates:
  - Synced documentation with actual code state
  - Added Games and Password Reset details to progress tracking

## Next Steps
1. Use Memory Bank for all future sessions
2. Update activeContext.md during work
3. Maintain progress.md with feature updates

## Active Decisions
- Using Memory Bank system for project continuity
- Maintaining comprehensive documentation
- Consolidated SQL schemas (supabase_schema_*.sql only)
- Removed duplicate SQL files in favor of numbered schema files

## Important Patterns
- All memory bank files in `memory-bank/` directory
- Markdown format for all documentation
- Clear hierarchy: projectbrief → context files → activeContext → progress
- SQL schemas: Use `supabase_schema_XX_*.sql` files only

## Current Challenges
None at this time - system ready for use.

## Team Preferences
- Turkish language documentation exists
- English for code and technical docs
- Comprehensive inline documentation
- Clean, organized file structure

## Recent Learnings
- Project is well-documented in Turkish
- Consolidated SQL schema files (8 numbered files)
- Supabase backend with React frontend
- Netlify deployment configured
- Memory Bank provides complete project context
