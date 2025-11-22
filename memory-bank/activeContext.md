# Active Context - DashFRC

## Current Work Focus
Feature addition - "Şifremi Unuttum" (Forgot Password) functionality added.

## Recent Changes
- ✅ Memory Bank structure created (12 files)
- ✅ Core documentation files established
- ✅ Removed duplicate/obsolete SQL files (8 files)
- ✅ Cleaned up temporary documentation
- ✅ Fixed landing page editor button not working from settings page
- ✅ Fixed landing page editor navigation flow:
  - Ayarlar → Karşılama Sayfası Düzenle → Direkt editor açılır
  - Editor'deki geri butonu → Ayarlar sayfasına döner
  - Added cameFromSettings state to track navigation context
- ✅ Added "Şifremi Unuttum" (Forgot Password) feature with email verification:
  - Three-step process: email → 6-digit code verification → new password
  - Created password_reset_codes table in database
  - Added userAPI.sendResetCode(), verifyResetCode(), and resetPassword()
  - 6-digit code expires in 10 minutes
  - Progress indicator showing steps 1-2-3
  - Link positioned under password field in login modal
  - Integrated Resend API for email delivery
  - Professional HTML email template with gradient design
  - VITE_RESEND_API_KEY configured in .env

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
