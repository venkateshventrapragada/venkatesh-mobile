# React Native Portfolio App

A modern, responsive portfolio application built with React Native and TypeScript, designed for both mobile and web platforms.

## Features

- **Cross-platform**: Works on iOS, Android, and Web
- **Modern UI**: Beautiful, responsive design with smooth animations
- **TypeScript**: Full type safety and better development experience
- **Navigation**: Tab-based navigation with React Navigation
- **Portfolio Sections**:
  - Home: Welcome screen with introduction and stats
  - About: Personal story, experience, and education
  - Projects: Showcase of work with filtering by category
  - Skills: Technical skills with proficiency levels
  - Contact: Contact form and information

## Tech Stack

- React Native 0.72.6
- TypeScript 4.8.4
- React Navigation 6.x
- React Native Vector Icons
- React Native Linear Gradient
- React Native Animatable
- React Native Responsive Dimensions

## Getting Started

### Prerequisites

- Node.js >= 16
- React Native CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd venkatesh-mobile
```

2. Install dependencies:
```bash
npm install
```

3. For iOS (macOS only):
```bash
cd ios && pod install && cd ..
```

### Running the App

#### iOS
```bash
npm run ios
```

#### Android
```bash
npm run android
```

#### Web
```bash
npm run web
```

### Development

- Start Metro bundler: `npm start`
- Run tests: `npm test`
- Lint code: `npm run lint`

## Project Structure

```
src/
├── components/          # Reusable UI components
├── screens/            # Screen components
│   ├── HomeScreen.tsx
│   ├── AboutScreen.tsx
│   ├── ProjectsScreen.tsx
│   ├── SkillsScreen.tsx
│   └── ContactScreen.tsx
├── navigation/         # Navigation configuration
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── assets/             # Images, icons, and other assets
```

## Customization

### Personal Information
Update the following files with your information:
- `src/screens/HomeScreen.tsx` - Name, title, and bio
- `src/screens/AboutScreen.tsx` - Experience and education
- `src/screens/ProjectsScreen.tsx` - Your projects
- `src/screens/SkillsScreen.tsx` - Your skills
- `src/screens/ContactScreen.tsx` - Contact information

### Styling
- Colors and themes can be customized in each screen's StyleSheet
- The app uses a blue color scheme (#007AFF) that can be easily changed
- Responsive design is handled with `react-native-responsive-dimensions`

### Adding New Features
- New screens can be added to `src/screens/`
- Update navigation in `App.tsx`
- Add corresponding types in `src/types/index.ts`

## Building for Production

### Android
```bash
npm run build:android
```

### iOS
```bash
npm run build:ios
```

### Web
```bash
npm run build:web
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please contact:
- Email: venkatesh@example.com
- LinkedIn: linkedin.com/in/venkatesh
- GitHub: github.com/venkatesh
