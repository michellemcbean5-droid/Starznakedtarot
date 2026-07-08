# API Reference

## Starz Naked Tarot - Integrated APIs

---

## 1. HuggingFace Inference API (Primary AI)

**Provider**: HuggingFace
**Tier**: Free (10,000 requests/month)
**Documentation**: https://huggingface.co/docs/api-inference

### Base URL
```
https://api-inference.huggingface.co/models/{model_id}
```

### Authentication
```
Authorization: Bearer {HUGGINGFACE_API_KEY}
```

### Models Used

#### 1.1 Mistral-7B-Instruct-v0.2
- **Purpose**: Tarot interpretation generation
- **Endpoint**: `POST /models/mistralai/Mistral-7B-Instruct-v0.2`
- **Parameters**:
  - `max_new_tokens`: 512
  - `temperature`: 0.7
  - `top_p`: 0.9
  - `return_full_text`: false

**Example Request**:
```json
{
  "inputs": "You are a wise tarot reader. Interpret these cards: The Fool, The Magician...",
  "parameters": {
    "max_new_tokens": 512,
    "temperature": 0.7
  }
}
```

#### 1.2 cardiffnlp/twitter-roberta-base-sentiment-latest
- **Purpose**: Mood sentiment analysis
- **Endpoint**: `POST /models/cardiffnlp/twitter-roberta-base-sentiment-latest`
- **Returns**: Label (positive/negative/neutral) + confidence score

#### 1.3 facebook/bart-large-mnli
- **Purpose**: Text classification / intent detection
- **Endpoint**: `POST /models/facebook/bart-large-mnli`

#### 1.4 facebook/bart-large-cnn
- **Purpose**: Summarization of long interpretations
- **Endpoint**: `POST /models/facebook/bart-large-cnn`

#### 1.5 deepset/roberta-base-squad2
- **Purpose**: Question answering for tarot knowledge
- **Endpoint**: `POST /models/deepset/roberta-base-squad2`

#### 1.6 sentence-transformers/all-MiniLM-L6-v2
- **Purpose**: Feature extraction / semantic search
- **Endpoint**: `POST /models/sentence-transformers/all-MiniLM-L6-v2`

### Error Handling
- HTTP 503: Model loading → Retry with exponential backoff
- HTTP 429: Rate limit → Queue request
- Network error → Use local fallback
- Timeout (>10s) → Use local fallback

### Rate Limits
- Free tier: 10,000 requests/month
- No per-minute limit on free tier
- Paid tiers available for higher volume

---

## 2. Local AI Fallback (No API Required)

When HuggingFace API is unavailable, the app uses rule-based local generation:

### Tarot Interpretation
- Combines card meanings based on position
- Connects cards sequentially
- Adds question context if provided
- Includes mood prefix if selected
- Appends affirmation

### Horoscope
- Template-based by sign and focus area
- 12 signs × 4 focus areas = 48 templates
- Date-seeded for daily variation

### Dream Interpretation
- Keyword matching for common symbols
- Symbol database: 15+ common dream symbols
- Generic fallback for unknown symbols

### Compatibility
- Element-based analysis (fire/earth/air/water)
- Same element = deep understanding
- Complementary elements = balance
- Different elements = growth opportunities

---

## 3. Expo Services

### 3.1 expo-notifications
- **Purpose**: Push notifications
- **Features**:
  - Daily tarot card reminders
  - Weekly horoscope alerts
  - Streak reminders
  - Moon phase notifications
- **API**: Local scheduling, no external server needed

### 3.2 expo-secure-store
- **Purpose**: Secure local storage
- **Features**: API key storage, sensitive user data
- **Encryption**: Hardware-backed when available

### 3.3 expo-updates
- **Purpose**: Over-the-air updates
- **Features**: Bug fixes without app store submission
- **Config**: `runtimeVersion: { policy: "sdkVersion" }`

---

## 4. React Native APIs

### 4.1 AsyncStorage
- **Purpose**: Persistent data storage
- **Data**: User profile, readings, preferences, streaks
- **Limit**: ~6MB on iOS, unlimited on Android

### 4.2 NetInfo
- **Purpose**: Network connectivity detection
- **Usage**: Offline mode detection, AI availability check

### 4.3 Share API
- **Purpose**: Share readings externally
- **Platforms**: iOS Share Sheet, Android Intent

---

## 5. Analytics (Future Integration)

### 5.1 PostHog (Open Source)
- **Purpose**: Product analytics
- **Self-hosted**: Free, privacy-focused
- **Events**: Screen views, reading completion, subscription conversion

### 5.2 Sentry (Error Tracking)
- **Purpose**: Crash reporting
- **Integration**: `@sentry/react-native`
- **Features**: Error boundaries, performance monitoring

---

## API Usage Summary

| API | Cost | Required | Fallback | Data Privacy |
|-----|------|----------|----------|-------------|
| HuggingFace | Free (10k/mo) | Optional | Local AI | Request data sent |
| Expo Notifications | Free | No | None | Local only |
| Expo Secure Store | Free | No | AsyncStorage | Device encrypted |
| AsyncStorage | Free | Yes | None | Local only |
| NetInfo | Free | Yes | Assume online | None |
| PostHog | Self-hosted | Optional | None | Configurable |
| Sentry | Free tier | Optional | Console logs | Error data only |

---

## Configuration

### Environment Variables (.env)
```
HUGGINGFACE_API_KEY=hf_xxxxxxxxxxxxxxxxxxxx
POSTHOG_API_KEY=phc_xxxxxxxxxxxxxxxxxxxx
SENTRY_DSN=https://xxxxxxxxxxxxxxxxxxxx@sentry.io/xxxxxx
```

### expoConfig.extra (app.json)
```json
{
  "extra": {
    "HUGGINGFACE_API_KEY": "@HUGGINGFACE_API_KEY"
  }
}
```

---

## Testing APIs

All APIs are mocked in tests:
- HuggingFace: Returns predictable test responses
- Notifications: No-op implementations
- AsyncStorage: In-memory mock
- NetInfo: Always returns `isConnected: true`

See `mobile/tests/setup.ts` for mock implementations.
