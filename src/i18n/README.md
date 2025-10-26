# 🌍 Internationalization (i18n)

DashFRC AI Assistant automatically detects user's location and displays content in their language.

## Supported Languages

- 🇹🇷 **Turkish (tr)** - For users in Turkey
- 🇺🇸 **English (en)** - For users in other countries

## How It Works

### 1. Auto-Detection

The app automatically detects user's country using IP geolocation:

```javascript
import { detectLanguage } from './i18n/translations'

const lang = await detectLanguage()
// Returns 'tr' for Turkey, 'en' for others
```

### 2. Fallback

If geolocation fails, it falls back to browser language:

```javascript
const browserLang = navigator.language // e.g., 'tr-TR', 'en-US'
```

### 3. Usage in Components

```javascript
import { t } from './i18n/translations'

// In your component
const welcomeMessage = t(lang, 'aiAssistant.welcome')
const placeholder = t(lang, 'aiAssistant.placeholder')
```

## Translation Keys

### AI Assistant
- `aiAssistant.title` - Page title
- `aiAssistant.subtitle` - Subtitle
- `aiAssistant.placeholder` - Input placeholder
- `aiAssistant.welcome` - Welcome message
- `aiAssistant.online` - Online status
- `aiAssistant.offline` - Offline status
- `aiAssistant.typing` - Typing indicator
- `aiAssistant.error` - Error message

### Common
- `common.loading` - Loading text
- `common.save` - Save button
- `common.cancel` - Cancel button
- `common.back` - Back button
- etc.

## Adding New Languages

To add a new language (e.g., Spanish):

1. Open `translations.js`
2. Add new language object:

```javascript
export const translations = {
  tr: { ... },
  en: { ... },
  es: {  // Spanish
    aiAssistant: {
      title: 'Asistente de IA',
      subtitle: 'Tu experto en robótica FRC',
      placeholder: 'Escribe tu pregunta...',
      // ... more translations
    }
  }
}
```

3. Update `detectLanguage()` function:

```javascript
if (data.country_code === 'TR') {
  return 'tr'
} else if (data.country_code === 'ES') {
  return 'es'
}
```

## Testing

### Test Turkish
```javascript
localStorage.setItem('lang', 'tr')
window.location.reload()
```

### Test English
```javascript
localStorage.setItem('lang', 'en')
window.location.reload()
```

## API Used

- **IP Geolocation:** https://ipapi.co/json/
- Free tier: 1,000 requests/day
- No API key required

## Performance

- Language detection: ~100-200ms
- Cached after first load
- No impact on app performance

---

**Made with ❤️ by DashFRC Team**
