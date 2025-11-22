# Project Brief - DashFRC

## Project Identity
**Name:** DashFRC  
**Version:** 0.28.1  
**Type:** FRC Team Management & Collaboration Platform  
**Status:** Active Development

## Core Purpose
DashFRC is a modern, user-friendly team management and collaboration platform specifically designed for FRC (FIRST Robotics Competition) teams. It provides a centralized hub for team operations, communication, task management, and knowledge sharing.

## Primary Goals
1. **Team Organization** - Enable teams to create, manage, and organize their FRC teams digitally
2. **Task Management** - Provide calendar-based task tracking and Kanban board for project management
3. **Knowledge Sharing** - Facilitate learning through a tutorial system with rich content support
4. **Team Communication** - Enable social feed for team-wide announcements and updates
5. **User Management** - Secure authentication and profile management for team members

## Target Users
- FRC team members (students, mentors, coaches)
- Team administrators and founders
- New members learning about robotics
- Experienced members sharing knowledge

## Key Requirements

### Must Have
- User registration and authentication
- Team creation with unique team numbers (1-20000)
- Team membership management with join requests
- Calendar-based task management
- Social feed with likes
- Tutorial system (general + team-specific)
- Rich text editor with Markdown support
- Admin approval system for general tutorials
- Responsive design for all devices

### Should Have
- AI assistant integration (Ollama)
- User profiles with statistics
- Custom team landing pages
- Multi-language support (Turkish/English)
- Real-time updates via Supabase

### Nice to Have
- File upload system
- Advanced analytics
- Mobile app
- Notification system

## Technical Constraints
- Must use Supabase as backend (PostgreSQL)
- Must be deployable on Netlify
- Must support modern browsers
- Must be lightweight and fast
- No server-side rendering required

## Success Criteria
1. Teams can successfully create and manage their organizations
2. Members can collaborate on tasks effectively
3. Knowledge sharing through tutorials is active
4. Platform is stable and performant
5. User experience is intuitive and modern

## Out of Scope
- Video conferencing
- Direct messaging between users
- Payment/subscription system
- Advanced CAD integration
- Competition scheduling integration

## Project Boundaries
- Focus on team management, not competition logistics
- Educational content, not official FRC documentation
- Collaboration tool, not a replacement for official FRC systems
- Web-based only (no native mobile apps in initial scope)
