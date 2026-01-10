# Product Context - DashFRC

## Why This Project Exists

### Problem Statement
FRC teams struggle with:
- **Fragmented Tools** - Using multiple platforms for different needs (Discord, Trello, Google Docs, etc.)
- **Knowledge Loss** - Experienced members graduate, taking knowledge with them
- **Onboarding Difficulty** - New members face steep learning curves
- **Task Chaos** - Difficulty tracking who's doing what and when
- **Communication Gaps** - Important information gets lost in chat history

### Solution
DashFRC provides a unified platform that:
- Centralizes all team operations in one place
- Preserves institutional knowledge through tutorials
- Streamlines onboarding with structured learning
- Makes task management visual and intuitive
- Keeps communication organized and accessible

## How It Should Work

### User Journey - New Member
1. **Discovery** - Find DashFRC through team invitation or search
2. **Registration** - Create account with username, email, password
3. **Join Team** - Request to join their FRC team
4. **Onboarding** - Access general tutorials to learn basics
5. **Engagement** - View tasks, participate in feed, access team tutorials
6. **Contribution** - Create tutorials, complete tasks, engage with team

### User Journey - Team Founder
1. **Setup** - Create team with unique FRC number
2. **Configuration** - Set up team description and landing page
3. **Member Management** - Approve join requests
4. **Content Creation** - Create team-specific tutorials
5. **Task Planning** - Add tasks to calendar
6. **Monitoring** - Track team activity and engagement

### User Journey - Admin
1. **Oversight** - Monitor pending general tutorials
2. **Curation** - Approve/reject tutorial submissions
3. **Quality Control** - Ensure content meets standards
4. **Community Building** - Foster knowledge sharing

## Core User Experience Goals

### Simplicity
- Clean, uncluttered interface
- Intuitive navigation
- Minimal clicks to accomplish tasks
- Clear visual hierarchy

### Accessibility
- Works on all devices (desktop, tablet, mobile)
- Fast load times
- Keyboard navigation support
- Clear error messages

### Engagement
- Visual feedback for actions (likes, completions)
- Real-time updates
- Encouraging UI elements
- Social features that build community

### Reliability
- Data persistence (Supabase PostgreSQL)
- Error handling and recovery
- Consistent behavior
- No data loss

## Feature Priorities

### P0 (Critical)
- User authentication
- Team creation and management
- Basic task management
- Social feed
- Tutorial viewing

### P1 (Important)
- Rich text editor
- Tutorial creation
- Admin approval system
- Team-specific tutorials
- Calendar view for tasks

### P2 (Nice to Have)
- AI assistant
- User profiles
- Landing pages
- Advanced search
- Analytics
- **Games Section** (Trivia, Reaction Time) - For engagement and fun

## User Personas

### "Alex" - Team Captain
- **Age:** 17
- **Role:** Student leader
- **Goals:** Organize team, track progress, ensure everyone contributes
- **Pain Points:** Keeping track of multiple projects, ensuring deadlines are met
- **Needs:** Clear task overview, member activity tracking, communication tools

### "Jordan" - New Member
- **Age:** 14
- **Role:** First-year student
- **Goals:** Learn robotics, contribute to team, make friends
- **Pain Points:** Overwhelming information, not knowing where to start
- **Needs:** Structured learning path, clear tutorials, supportive community

### "Sam" - Mentor
- **Age:** 35
- **Role:** Adult volunteer
- **Goals:** Guide students, share expertise, ensure safety
- **Pain Points:** Limited time, need to track student progress
- **Needs:** Quick overview of team status, ability to create educational content

## Design Principles

### 1. User-Centric
Every feature should serve a clear user need. If it doesn't help users accomplish their goals, it shouldn't exist.

### 2. Progressive Disclosure
Show basic features first, reveal advanced features as needed. Don't overwhelm new users.

### 3. Feedback & Confirmation
Always confirm user actions. Provide clear feedback for success and errors.

### 4. Consistency
Use consistent patterns, terminology, and visual design throughout the platform.

### 5. Performance
Fast is better than slow. Optimize for quick load times and responsive interactions.

## Expected Workflows

### Creating a Tutorial
1. Click "Create Tutorial" button
2. Choose type (General or Team-specific)
3. Enter title
4. Use rich text editor to write content
5. Select categories
6. Submit for approval
7. Wait for admin/owner approval
8. Tutorial goes live

### Managing Tasks
1. Navigate to team detail page
2. Click calendar date
3. Add task with title
4. View tasks for selected date
5. Mark tasks as complete
6. Delete completed tasks

### Joining a Team
1. Browse team list
2. Search for specific team
3. Click "Join Team" button
4. Wait for founder approval
5. Access team content once approved

## Success Metrics
- Number of active teams
- Tutorial creation rate
- Task completion rate
- User retention
- Time to onboard new members
- User satisfaction scores
