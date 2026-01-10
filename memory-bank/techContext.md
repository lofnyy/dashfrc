# Technical Context - DashFRC

## Technologies Used

### Frontend Stack

#### React 18.2.0
- **Purpose:** UI framework
- **Why:** Component-based, large ecosystem, excellent documentation
- **Key Features Used:**
  - Hooks (useState, useEffect)
  - Functional components
  - Conditional rendering
  - Event handling

#### Vite 5.0.8
- **Purpose:** Build tool and dev server
- **Why:** Fast HMR, modern ESM support, simple configuration
- **Configuration:** `vite.config.js`
- **Commands:**
  - `npm run dev` - Development server (port 5173)
  - `npm run build` - Production build
  - `npm run preview` - Preview production build

#### TailwindCSS 3.3.6
- **Purpose:** Styling framework
- **Why:** Utility-first, rapid development, consistent design
- **Configuration:** `tailwind.config.js`, `postcss.config.js`
- **Key Classes Used:**
  - Layout: `flex`, `grid`, `container`
  - Spacing: `p-4`, `m-2`, `gap-4`
  - Colors: `bg-blue-500`, `text-gray-700`
  - Responsive: `md:`, `lg:` prefixes

#### Lucide React 0.294.0
- **Purpose:** Icon library
- **Why:** Modern, lightweight, tree-shakeable
- **Common Icons:**
  - `Users`, `Calendar`, `BookOpen`, `MessageSquare`
  - `Plus`, `Trash2`, `Edit`, `Check`
  - `Heart`, `ThumbsUp`, `Send`

### Backend Stack

#### Supabase
- **Purpose:** Backend-as-a-Service
- **Components:**
  - PostgreSQL database
  - REST API (auto-generated)
  - Real-time subscriptions
  - Authentication (not yet used)
  - Storage (not yet used)

#### @supabase/supabase-js 2.39.0
- **Purpose:** JavaScript client for Supabase
- **Configuration:** `src/supabase.js`
- **Environment Variables:**
  - `VITE_SUPABASE_URL` - Project URL
  - `VITE_SUPABASE_ANON_KEY` - Anonymous key

### Optional Integrations

#### Ollama (AI Assistant)
- **Purpose:** Local AI model server
- **Models Supported:**
  - Llama 3.1, 3.2
  - Mistral
  - Code Llama
  - Gemma 2
- **API:** REST API at `http://localhost:11434`
- **Status:** Optional feature, gracefully degrades if unavailable

## Development Setup

### Prerequisites
```bash
Node.js >= 18.0.0
npm >= 9.0.0
Git
```

### Installation Steps
```bash
# Clone repository
git clone <repository-url>
cd dashfrc

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with Supabase credentials

# Start development server
npm run dev
```

### Environment Variables
```env
# Required
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_RESEND_API_KEY=re_123... (for emails)

# Optional (for AI features)
# Ollama runs on localhost:11434 by default
```

### Database Setup
```bash
# 1. Create Supabase project at https://supabase.com
# 2. Run SQL scripts in order:
#    - supabase_schema_01_core.sql
#    - supabase_schema_02_profiles.sql
#    - supabase_schema_03_team_features.sql
#    - supabase_schema_04_tasks.sql
#    - supabase_schema_05_tutorials.sql
#    - supabase_schema_06_functions.sql
#    - supabase_schema_07_rls.sql
# 3. Create first admin user:
#    INSERT INTO admin_users (user_id) VALUES (1);
```

## Technical Constraints

### Browser Support
- **Target:** Modern browsers (Chrome, Firefox, Safari, Edge)
- **Minimum:** ES6+ support required
- **No IE11 support**

### Performance Requirements
- **Initial Load:** < 3 seconds
- **Page Navigation:** < 500ms
- **API Calls:** < 2 seconds
- **Bundle Size:** < 500KB (current: ~200KB)

### Database Constraints
- **Team Numbers:** 1-20000 (unique)
- **Usernames:** Unique, no special characters
- **Emails:** Valid format, unique
- **Passwords:** Minimum 4 characters (demo only)

### API Rate Limits
- **Supabase Free Tier:**
  - 500MB database
  - 2GB bandwidth/month
  - 50,000 monthly active users
  - Unlimited API requests

## Dependencies

### Production Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "lucide-react": "^0.294.0",
  "@supabase/supabase-js": "^2.39.0"
}
```

### Development Dependencies
```json
{
  "@types/react": "^18.2.43",
  "@types/react-dom": "^18.2.17",
  "@vitejs/plugin-react": "^4.2.1",
  "autoprefixer": "^10.4.16",
  "postcss": "^8.4.32",
  "tailwindcss": "^3.3.6",
  "vite": "^5.0.8"
}
```

### Dependency Management
- **Lock File:** `package-lock.json` (committed to repo)
- **Updates:** Manual, test before updating major versions
- **Security:** Run `npm audit` regularly

## Tool Usage Patterns

### Git Workflow
```bash
# Feature development
git checkout -b feature/feature-name
# Make changes
git add .
git commit -m "feat: description"
git push origin feature/feature-name

# Deployment (main branch)
git checkout main
git merge feature/feature-name
git push origin main
# Netlify auto-deploys
```

### Commit Message Convention
```
feat: New feature
fix: Bug fix
docs: Documentation changes
style: Code style changes
refactor: Code refactoring
test: Test additions
chore: Maintenance tasks
```

### Code Formatting
- **Style:** No enforced formatter (yet)
- **Convention:** 2-space indentation, semicolons optional
- **Future:** Consider Prettier + ESLint

### Development Workflow
```bash
# 1. Start dev server
npm run dev

# 2. Make changes (auto-reload)

# 3. Test in browser
# http://localhost:5173

# 4. Build for production
npm run build

# 5. Test production build
npm run preview
```

## Deployment

### Netlify Configuration
**File:** `netlify.toml`
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

### Deployment Process
1. Push to GitHub main branch
2. Netlify detects change
3. Runs `npm install`
4. Runs `npm run build`
5. Deploys `dist` folder
6. Site live at `https://your-site.netlify.app`

### Environment Variables (Netlify)
Set in: Site Settings > Environment variables
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Build Output
```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
└── vite.svg
```

## File Structure

### Source Files
```
src/
├── App.jsx                    # Main app component
├── TeamDetailPage.jsx         # Team detail view
├── TutorialsPage.jsx          # Tutorial list
├── TutorialDetailPage.jsx     # Tutorial detail
├── UserProfilePage.jsx        # User profile
├── AIAssistantPage.jsx        # AI chat interface
├── TaskManagementBoard.jsx    # Kanban board
├── TeamLandingPageEditor.jsx  # Landing page editor
├── TeamSettingsPage.jsx       # Team settings
├── RichTextEditor.jsx         # Markdown editor
├── Games/                     # Mini-games components
│   ├── FRCTrivia.jsx          # Trivia game
│   └── ReactionTime.jsx       # Reflex game
├── api.js                     # API functions
├── supabase.js                # Supabase client
├── aiService.js               # AI integration
├── main.jsx                   # React entry point
├── index.css                  # Global styles
└── i18n/                      # Internationalization
    ├── tr.js                  # Turkish translations
    └── en.js                  # English translations
```

### Configuration Files
```
Root/
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # TailwindCSS config
├── postcss.config.js    # PostCSS config
├── netlify.toml         # Netlify deploy config
├── package.json         # NPM dependencies
├── .env                 # Environment variables (local)
├── .env.example         # Environment template
└── .gitignore           # Git ignore rules
```

### Database Scripts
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

## Development Tools

### Recommended VS Code Extensions
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- ESLint
- Prettier
- GitLens

### Browser DevTools
- React Developer Tools
- Network tab for API debugging
- Console for error tracking
- Application tab for localStorage inspection

### Debugging Patterns
```javascript
// Console logging
console.log('Debug:', variable)

// Error boundaries (future)
// Currently: try-catch blocks

// Network debugging
// Check Supabase requests in Network tab
```

## Known Technical Debt

### Security
- [ ] Plain text passwords (use Supabase Auth)
- [ ] No RLS enabled (enable Row Level Security)
- [ ] No rate limiting
- [ ] No input sanitization beyond basic validation

### Performance
- [ ] No code splitting
- [ ] No image optimization
- [ ] No caching strategy
- [ ] All data fetched on mount (no pagination)

### Code Quality
- [ ] No TypeScript
- [ ] No unit tests
- [ ] No E2E tests
- [ ] No linting rules
- [ ] No code formatter

### Features
- [ ] No real-time updates (Supabase realtime not used)
- [ ] No file upload (use Supabase Storage)
- [ ] No notifications
- [ ] No email verification

## Future Technical Improvements

### Short Term
1. Enable Supabase Auth
2. Implement RLS policies
3. Add ESLint + Prettier
4. Add basic unit tests

### Medium Term
1. Migrate to TypeScript
2. Implement code splitting
3. Add Supabase realtime
4. Implement file upload

### Long Term
1. Mobile app (React Native)
2. Offline support (PWA)
3. Advanced analytics
4. Microservices architecture (if needed)
