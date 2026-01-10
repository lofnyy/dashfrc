# System Patterns - DashFRC

## Architecture Overview

### High-Level Architecture
```
┌─────────────────────────────────────────────────┐
│                   Frontend                       │
│              (React + Vite)                      │
│  ┌──────────┬──────────┬──────────┬──────────┐ │
│  │   App    │  Pages   │Components│ Services │ │
│  └──────────┴──────────┴──────────┴──────────┘ │
└─────────────────┬───────────────────────────────┘
                  │
                  │ REST API + Realtime
                  │
┌─────────────────▼───────────────────────────────┐
│              Supabase Backend                    │
│  ┌──────────────────────────────────────────┐  │
│  │         PostgreSQL Database              │  │
│  │  (users, teams, tasks, posts, tutorials) │  │
│  └──────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

### Technology Stack
- **Frontend Framework:** React 18.2.0
- **Build Tool:** Vite 5.0.8
- **Styling:** TailwindCSS 3.3.6
- **Icons:** Lucide React 0.294.0
- **Backend:** Supabase (PostgreSQL + REST API)
- **Deployment:** Netlify
- **AI Integration:** Ollama (optional)

## Key Technical Decisions

### 1. Single Page Application (SPA)
**Decision:** Use React SPA with client-side routing  
**Rationale:** 
- Faster navigation between pages
- Better user experience
- Simpler deployment
- No server-side rendering needed

**Implementation:**
- View mode state management (`home`, `team-detail`, `tutorials`, etc.)
- Conditional rendering based on view mode
- Browser history management

### 2. Supabase as Backend
**Decision:** Use Supabase instead of custom backend  
**Rationale:**
- Managed PostgreSQL database
- Built-in REST API
- Real-time subscriptions
- Authentication ready
- Reduced development time

**Trade-offs:**
- Vendor lock-in
- Less control over backend logic
- Must work within Supabase constraints

### 3. LocalStorage for Session Management
**Decision:** Store current user in localStorage  
**Rationale:**
- Simple implementation
- Persistent sessions across page refreshes
- No token management needed

**Security Note:** This is a demo approach. Production should use Supabase Auth.

### 4. Component-Based Architecture
**Decision:** Separate concerns into focused components  
**Structure:**
```
App.jsx (Main container)
├── TeamDetailPage.jsx (Team view)
├── TutorialsPage.jsx (Tutorial list)
├── TutorialDetailPage.jsx (Tutorial detail)
├── UserProfilePage.jsx (User profile)
├── AIAssistantPage.jsx (AI chat)
├── TaskManagementBoard.jsx (Kanban board)
├── TeamLandingPageEditor.jsx (Landing page)
├── TeamSettingsPage.jsx       (Team settings)
├── RichTextEditor.jsx         (Reusable editor)
└── Games/                     (Mini-games)
    ├── FRCTrivia.jsx          (Trivia game)
    └── ReactionTime.jsx       (Reflex game)
```

## Design Patterns in Use

### 1. API Module Pattern
**File:** `src/api.js`

**Pattern:**
```javascript
export const userAPI = {
  register: async (username, email, password) => { ... },
  login: async (username, password) => { ... },
  getAll: async () => { ... }
}

export const teamAPI = { ... }
export const taskAPI = { ... }
// etc.
```

**Benefits:**
- Centralized data access
- Easy to mock for testing
- Clear separation of concerns
- Reusable across components

### 2. Controlled Components
**Pattern:** All form inputs are controlled by React state

**Example:**
```javascript
const [title, setTitle] = useState('')
<input 
  value={title} 
  onChange={(e) => setTitle(e.target.value)} 
/>
```

**Benefits:**
- Single source of truth
- Easy validation
- Predictable behavior

### 3. Optimistic UI Updates
**Pattern:** Update UI immediately, sync with backend asynchronously

**Example:**
```javascript
// Add post to local state immediately
setPosts([newPost, ...posts])
// Then save to backend
await postAPI.create(...)
```

**Benefits:**
- Feels faster to users
- Better perceived performance

### 4. Modal Pattern
**Pattern:** Centralized modal state management

**Implementation:**
```javascript
const [showLoginModal, setShowLoginModal] = useState(false)
const [showRegisterModal, setShowRegisterModal] = useState(false)
// etc.
```

**Benefits:**
- Consistent modal behavior
- Easy to manage multiple modals
- Clear open/close logic

## Component Relationships

### Data Flow
```
App.jsx (Root State)
  ├── currentUser (global)
  ├── users (global)
  ├── teams (global)
  │
  ├─> TeamDetailPage
  │     ├── tasks (local)
  │     ├── posts (local)
  │     └── members (local)
  │
  ├─> TutorialsPage
  │     ├── tutorials (local)
  │     ├── categories (local)
  │     └── pendingTutorials (local)
  │
  └─> TutorialDetailPage
        ├── comments (local)
        └── likes (local)
```

### State Management Strategy
- **Global State:** User, teams, users (in App.jsx)
- **Local State:** Page-specific data (tasks, posts, tutorials)
- **No Redux:** React state is sufficient for current complexity

## Critical Implementation Paths

### 1. Authentication Flow
```
User enters credentials
  ↓
API call to Supabase
  ↓
Validate response
  ↓
Store user in localStorage
  ↓
Update currentUser state
  ↓
Close modal, show main UI
```

### 2. Team Join Flow
```
User clicks "Join Team"
  ↓
Create join request in DB
  ↓
Notify team founder (future)
  ↓
Founder approves request
  ↓
Create team_members record
  ↓
Delete join request
  ↓
User sees team content
```

### 3. Tutorial Approval Flow
```
User creates tutorial
  ↓
Status = 'pending'
  ↓
Admin/Owner sees in pending list
  ↓
Admin/Owner approves
  ↓
Status = 'approved'
  ↓
Tutorial appears in public list
```

### 4. Task Management Flow
```
User selects date on calendar
  ↓
Show tasks for that date
  ↓
User adds new task
  ↓
Save to DB with date
  ↓
Update local state
  ↓
Show in task list
```

## Database Schema Patterns

### Naming Conventions
- Tables: plural, lowercase (users, teams, tasks)
- Foreign keys: `table_id` (team_id, user_id)
- Timestamps: `created_at`, `updated_at`, `joined_at`
- Boolean flags: `completed`, `approved`

### Relationship Patterns
```
users (1) ─── creates ──> (N) teams
users (N) ─── joins ───> (N) teams (via team_members)
teams (1) ─── has ─────> (N) tasks
teams (1) ─── has ─────> (N) posts
users (N) ─── likes ───> (N) posts (via post_likes)
```

### Soft Delete Pattern
Currently: Hard deletes (actual DELETE queries)  
Future consideration: Add `deleted_at` column for soft deletes

## Error Handling Patterns

### API Error Handling
```javascript
try {
  const result = await api.someFunction()
  if (result.error) {
    alert('Error: ' + result.error.message)
    return
  }
  // Success handling
} catch (error) {
  console.error('Error:', error)
  alert('An error occurred')
}
```

### Validation Pattern
```javascript
// Client-side validation before API call
if (!username || !email || !password) {
  alert('All fields are required')
  return
}

if (password !== confirmPassword) {
  alert('Passwords do not match')
  return
}

// Then proceed with API call
```

## Performance Patterns

### Lazy Loading
- Currently: All components loaded upfront
- Future: Code splitting for larger pages

### Data Fetching
- Fetch on mount (useEffect)
- Refresh on user action
- No automatic polling (could add with realtime subscriptions)

### Rendering Optimization
- Minimal use of inline functions in JSX
- Key props on list items
- Conditional rendering to avoid unnecessary DOM

## Security Patterns

### Input Sanitization
- Supabase handles SQL injection prevention
- React handles XSS prevention (automatic escaping)
- User input validation on client side

### Authorization Checks
```javascript
// Check if user is team founder
const isFounder = team.created_by === currentUser.id

// Check if user is admin
const isAdmin = await adminAPI.isAdmin(currentUser.id)

// Conditional rendering based on permissions
{isFounder && <button>Delete Team</button>}
```

### Current Limitations
⚠️ Passwords stored in plain text (demo only)  
⚠️ No RLS (Row Level Security) enabled  
⚠️ No rate limiting  
⚠️ No CSRF protection  

**Production TODO:** Implement Supabase Auth, enable RLS, add proper security measures
