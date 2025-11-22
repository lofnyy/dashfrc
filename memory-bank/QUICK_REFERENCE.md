# Quick Reference - DashFRC Memory Bank

## 🚀 Quick Start (New Session)

### 1-Minute Orientation
```
Project: DashFRC - FRC Team Management Platform
Tech: React + Vite + TailwindCSS + Supabase
Status: v0.28.1 - Active Development
Focus: Memory Bank setup complete
```

### 5-Minute Context
1. **What:** Team management platform for FRC robotics teams
2. **Why:** Centralize team operations, preserve knowledge, streamline collaboration
3. **How:** React SPA with Supabase backend, deployed on Netlify
4. **Now:** All core features working, security improvements needed
5. **Next:** Implement Supabase Auth, enable RLS

### Full Context (15 minutes)
Read all Memory Bank files in order:
1. `projectbrief.md` (3 min)
2. `productContext.md` (3 min)
3. `systemPatterns.md` (3 min)
4. `techContext.md` (3 min)
5. `activeContext.md` (1 min)
6. `progress.md` (2 min)

## 📁 File Quick Reference

| File | Purpose | When to Read | When to Update |
|------|---------|--------------|----------------|
| `projectbrief.md` | Project foundation | Every session start | Rarely (scope changes) |
| `productContext.md` | User focus & UX | Every session start | Requirements change |
| `systemPatterns.md` | Architecture | Every session start | New patterns added |
| `techContext.md` | Tech stack | Every session start | Dependencies change |
| `activeContext.md` | Current state | Every session start | Every work session |
| `progress.md` | Status tracking | Every session start | Features completed |

## 🎯 Common Tasks

### Starting New Feature
```
1. Read activeContext.md
2. Check progress.md for status
3. Review systemPatterns.md for patterns
4. Implement feature
5. Update activeContext.md
6. Update progress.md when done
```

### Fixing Bug
```
1. Read activeContext.md for context
2. Check systemPatterns.md for architecture
3. Review techContext.md for tools
4. Fix bug
5. Document in activeContext.md
6. Update progress.md (known issues)
```

### Adding Dependency
```
1. Install: npm install package-name
2. Update techContext.md (dependencies section)
3. Document usage in systemPatterns.md if needed
4. Update activeContext.md with decision
```

### Major Refactor
```
1. Read ALL Memory Bank files
2. Plan changes
3. Update systemPatterns.md with new patterns
4. Update techContext.md if tools change
5. Document in activeContext.md
6. Update progress.md
```

## 🔍 Key Information Locations

### Project Info
- **Name & Version:** `projectbrief.md` → Project Identity
- **Purpose:** `projectbrief.md` → Core Purpose
- **Status:** `progress.md` → Current Status

### Technical Info
- **Tech Stack:** `techContext.md` → Technologies Used
- **Setup:** `techContext.md` → Development Setup
- **Architecture:** `systemPatterns.md` → Architecture Overview
- **Patterns:** `systemPatterns.md` → Design Patterns

### User Info
- **User Personas:** `productContext.md` → User Personas
- **User Journeys:** `productContext.md` → How It Should Work
- **UX Goals:** `productContext.md` → User Experience Goals

### Status Info
- **Completed:** `progress.md` → What Works
- **Remaining:** `progress.md` → What's Left to Build
- **Issues:** `progress.md` → Known Issues
- **Current Focus:** `activeContext.md` → Current Work Focus

## 💡 Decision Making

### Where to Find Decisions
- **Architecture:** `systemPatterns.md` → Key Technical Decisions
- **Product:** `productContext.md` → Design Principles
- **Active:** `activeContext.md` → Active Decisions
- **History:** `progress.md` → Evolution of Decisions

### Making New Decisions
1. Consider project brief constraints
2. Check existing patterns
3. Document in `activeContext.md`
4. Update relevant context files
5. Track in `progress.md` if milestone

## 📊 Project Status at a Glance

### ✅ Working
- User auth & profiles
- Team management
- Task management (calendar + Kanban)
- Social feed
- Tutorial system
- AI assistant
- Responsive UI

### 🚧 In Progress
- Memory Bank system (just completed)

### ⚠️ Known Issues
- Plain text passwords
- No RLS enabled
- No automated tests
- Limited error handling

### 🎯 Next Priorities
1. Implement Supabase Auth
2. Enable RLS policies
3. Add automated tests
4. Improve error handling

## 🛠️ Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install dependencies
npm install

# Add new dependency
npm install package-name
```

## 📂 Key File Locations

### Source Code
```
src/
├── App.jsx                    # Main app
├── TeamDetailPage.jsx         # Team view
├── TutorialsPage.jsx          # Tutorials
├── api.js                     # API layer
└── supabase.js                # DB client
```

### Configuration
```
Root/
├── vite.config.js             # Build config
├── tailwind.config.js         # Styles
├── netlify.toml               # Deploy
└── .env                       # Environment
```

### Database
```
Root/
├── supabase_schema_01_core.sql
├── supabase_schema_02_profiles.sql
├── supabase_schema_03_team_features.sql
├── supabase_schema_04_tasks.sql
├── supabase_schema_05_tutorials.sql
├── supabase_schema_06_functions.sql
└── supabase_schema_07_rls.sql
```

## 🔗 External Resources

- **Supabase Dashboard:** https://supabase.com/dashboard
- **Netlify Dashboard:** https://app.netlify.com
- **React Docs:** https://react.dev
- **TailwindCSS Docs:** https://tailwindcss.com
- **Lucide Icons:** https://lucide.dev

## 📝 Update Checklist

### After Completing Feature
- [ ] Update `activeContext.md` (what changed)
- [ ] Update `progress.md` (mark as complete)
- [ ] Update `systemPatterns.md` (if new patterns)
- [ ] Update `techContext.md` (if new dependencies)

### After Major Decision
- [ ] Document in `activeContext.md`
- [ ] Update relevant context file
- [ ] Note in `progress.md` evolution section

### End of Session
- [ ] Update `activeContext.md` (current state)
- [ ] Update `progress.md` (status)
- [ ] Document any blockers
- [ ] Note next steps

## 🎓 Learning Resources

### For Understanding Project
1. Read `projectbrief.md` - Understand the "what"
2. Read `productContext.md` - Understand the "why"
3. Read existing code with context

### For Understanding Architecture
1. Read `systemPatterns.md` - Patterns
2. Read `techContext.md` - Tools
3. Trace code execution paths

### For Understanding Status
1. Read `activeContext.md` - Now
2. Read `progress.md` - Overall
3. Check git history for recent changes

## 🚨 Important Notes

### Security
⚠️ **CRITICAL:** Passwords are plain text (demo only)  
⚠️ **CRITICAL:** No RLS enabled  
🎯 **TODO:** Implement Supabase Auth ASAP

### Development
✅ Use `npm run dev` for local development  
✅ Port 5173 for dev server  
✅ Auto-reload enabled  

### Deployment
✅ Push to main → Auto-deploy on Netlify  
✅ Set environment variables in Netlify  
✅ Build command: `npm run build`  

## 📞 Quick Answers

**Q: What is this project?**  
A: FRC team management platform with tasks, tutorials, and social features.

**Q: What tech stack?**  
A: React + Vite + TailwindCSS + Supabase + Netlify

**Q: What's the current version?**  
A: v0.28.1

**Q: What's the priority?**  
A: Security improvements (Supabase Auth, RLS)

**Q: Where's the database?**  
A: Supabase PostgreSQL (see techContext.md for setup)

**Q: How to deploy?**  
A: Push to main branch, Netlify auto-deploys

**Q: Where's the documentation?**  
A: Memory Bank files + Turkish docs in root

**Q: What's working?**  
A: All core features (see progress.md)

**Q: What's broken?**  
A: Security needs improvement (see progress.md → Known Issues)

**Q: What's next?**  
A: Check activeContext.md → Next Steps

---

**Last Updated:** November 22, 2024  
**Memory Bank Version:** 1.0.0  
**Project Version:** 0.28.1
