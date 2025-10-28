# AURA - Emotional Wellness Tracker

A privacy-first emotional wellness companion that helps users understand their stress triggers, build resilience, and access personalized coping strategies.

## Architecture Overview

This project consists of two main components:

### 1. Mobile App (React Native + Expo)
- **Location**: `/mobile`
- **Tech Stack**: React Native, Expo, TypeScript, Zustand (state management), SQLite
- **Features**:
  - Manual mood check-ins
  - Timeline view of emotional episodes
  - 5 micro-coach intervention modules
  - Local-first data storage with optional cloud sync
  - Privacy-preserving design

### 2. Backend API (FastAPI)
- **Location**: `/backend`
- **Tech Stack**: FastAPI, PostgreSQL, Redis, SQLAlchemy, Python 3.11+
- **Features**:
  - RESTful API for episode and check-in management
  - User authentication and authorization
  - Weekly insights and correlations
  - Optional cloud sync for cross-device support

## Quick Start

### Prerequisites

- **Node.js 18+** (for mobile app)
- **Docker & Docker Compose** (for backend)
- **iOS Simulator** or **Android Emulator** (for mobile app testing)
- Alternatively: **Expo Go app** on your physical device

### Running the Backend

The backend runs in Docker containers, so you don't need to install Python locally:

```bash
# From the project root
docker-compose up -d

# Check if services are running
docker-compose ps

# View logs
docker-compose logs -f backend
```

This will start:
- PostgreSQL database on `localhost:5432`
- Redis on `localhost:6379`
- FastAPI backend on `http://localhost:8000`

**API Documentation**: Once running, visit `http://localhost:8000/docs` for interactive API documentation.

### Running the Mobile App

**IMPORTANT: You do NOT need Xcode to run this app!**

The app uses React Native with Expo, which means:
- ✅ You can develop on macOS, Linux, or Windows
- ✅ You can test on iOS Simulator (macOS only) or Android Emulator
- ✅ You can test on your physical device using Expo Go app
- ✅ No Xcode required for development (only for final iOS builds)

```bash
# Navigate to mobile directory
cd mobile

# Install dependencies (if not already done)
npm install

# Start the Expo development server
npm start

# This will show you options to:
# - Press 'i' to open iOS Simulator (macOS only)
# - Press 'a' to open Android Emulator
# - Scan QR code with Expo Go app on your phone
```

#### Testing on Your Phone (Easiest Option)

1. Install **Expo Go** app:
   - iOS: https://apps.apple.com/app/expo-go/id982107779
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent

2. Run `npm start` in the `mobile` directory
3. Scan the QR code shown in terminal with your phone camera (iOS) or Expo Go app (Android)
4. The app will load on your phone!

#### Testing on iOS Simulator (macOS Only)

```bash
cd mobile
npm run ios
```

This will:
- Open iOS Simulator automatically
- Install and run the app
- No Xcode project needed!

#### Testing on Android Emulator

```bash
cd mobile
npm run android
```

Requirements:
- Android Studio installed with an emulator configured
- Or use Expo Go on a physical Android device

### Stopping Services

```bash
# Stop backend services
docker-compose down

# Stop and remove volumes (resets database)
docker-compose down -v
```

## Project Structure

```
AURA/
├── mobile/                    # React Native + Expo mobile app
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── screens/           # Screen-level components
│   │   ├── stores/            # State management (Zustand)
│   │   ├── types/             # TypeScript type definitions
│   │   └── utils/             # Helper functions, theme
│   ├── App.tsx               # Main app entry point
│   └── package.json
│
├── backend/                   # FastAPI backend
│   ├── app/
│   │   ├── api/              # API route handlers
│   │   ├── models/           # SQLAlchemy models
│   │   ├── schemas/          # Pydantic schemas
│   │   ├── services/         # Business logic
│   │   └── main.py           # FastAPI app entry point
│   ├── Dockerfile
│   └── requirements.txt
│
├── docker-compose.yml        # Multi-service Docker setup
└── README.md                 # This file
```

## Development Workflow

### Making Changes to the Mobile App

1. Edit files in `mobile/src/`
2. Changes will hot-reload automatically in Expo
3. No need to restart the app!

### Making Changes to the Backend

1. Edit files in `backend/app/`
2. The backend will auto-reload (thanks to `--reload` flag)
3. Check logs with `docker-compose logs -f backend`

## API Endpoints

Once the backend is running, you can test these endpoints:

- **Health Check**: `GET http://localhost:8000/health`
- **API Docs**: `http://localhost:8000/docs` (Swagger UI)
- **Alternative Docs**: `http://localhost:8000/redoc` (ReDoc)

### Planned Endpoints (v0 API):

- `POST /v0/episodes` - Create episode
- `GET /v0/episodes` - List episodes
- `POST /v0/checkins` - Create check-in
- `GET /v0/checkins` - List check-ins
- `GET /v0/insights/weekly` - Get weekly insights
- `POST /v0/auth/register` - Register user
- `POST /v0/auth/login` - Login user

## Current Status

### ✅ Completed

- [x] Project structure setup
- [x] React Native + Expo mobile app initialized
- [x] FastAPI backend with Docker setup
- [x] Database models (SQLAlchemy)
- [x] Pydantic schemas for API validation
- [x] Design system with WCAG 2.2 AA compliant colors
- [x] Basic UI components (HomeScreen, MoodSlider)
- [x] State management (Zustand stores)
- [x] TypeScript type definitions

### 🚧 In Progress / Next Steps

- [ ] Implement authentication (JWT-based)
- [ ] Create API endpoints for episodes and check-ins
- [ ] Implement local SQLite database in mobile app
- [ ] Build complete check-in flow in mobile app
- [ ] Create timeline view for episodes
- [ ] Implement 5 micro-coach intervention modules
- [ ] Add wearable integrations (HealthKit/Google Fit)
- [ ] Implement on-device ML for stress detection (v1)

## Key Features

### MVP (Current Phase)
- ✅ Manual check-ins with mood slider
- 🚧 Local episode storage
- 🚧 Timeline view
- 🚧 5 micro-coach interventions (breathing, grounding, reframe, walking, journaling)
- 🚧 Simple correlations (time of day, tags)
- 🚧 Weekly report

### v1 (Future)
- On-device stress/cry detection via audio analysis
- Wearable integration (Apple Health, Google Fit)
- Resilience score calculation
- PDF export for therapists
- Care Circle (optional status sharing)

## Privacy & Security

This app is designed with privacy as a core principle:

- **Local-first**: All data stored locally by default
- **No audio storage**: Audio processing happens on-device only (v1+)
- **Optional cloud sync**: Users can choose to sync data
- **End-to-end encryption**: All synced data is encrypted
- **GDPR/CCPA compliant**: Full data export and deletion support

## Testing

### Mobile App Testing

```bash
cd mobile
npm test
```

### Backend Testing

```bash
docker-compose exec backend pytest
```

## Troubleshooting

### Mobile App Issues

**Problem**: Can't connect to backend
- **Solution**: Make sure Docker containers are running (`docker-compose ps`)
- **Solution**: Check that backend is on `http://localhost:8000/health`

**Problem**: Expo app won't start
- **Solution**: Clear cache with `npx expo start --clear`
- **Solution**: Delete `node_modules` and run `npm install` again

### Backend Issues

**Problem**: Database connection errors
- **Solution**: Check if PostgreSQL container is healthy: `docker-compose ps`
- **Solution**: Restart containers: `docker-compose restart`

**Problem**: Port 8000 already in use
- **Solution**: Stop other services using port 8000
- **Solution**: Or change port in `docker-compose.yml`

## Contributing

This is a health-tech application with strict privacy and regulatory requirements. When contributing:

1. **Privacy First**: Never store raw audio or sensitive data
2. **Accessibility**: Ensure WCAG 2.2 AA compliance
3. **Security**: Follow OWASP security best practices
4. **Testing**: Write tests for all new features
5. **Documentation**: Update docs for API changes

## License

[To be determined]

## Support

For questions or issues:
1. Check this README first
2. Review API documentation at `http://localhost:8000/docs`
3. Check Docker logs: `docker-compose logs`

---

**Built with**:
- React Native + Expo
- FastAPI + PostgreSQL
- TypeScript + Python
- ❤️ and a commitment to mental health

**Note**: This app is not a medical device and does not provide medical diagnosis. It's a wellness tool to help users understand their emotional patterns
