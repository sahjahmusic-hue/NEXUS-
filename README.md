# AI App Builder

An open source Android application that allows users to build AI-powered chatbots using a visual, no-code interface with on-device AI models.

## Features

- **Visual Flow Builder**: Drag-and-drop interface for designing conversation flows
- **On-Device AI**: Run AI models locally without internet connection
- **No Code Required**: Build chatbots without writing any code
- **Real-time Testing**: Test your chatbot in a live chat interface
- **Project Management**: Save, load, and manage multiple chatbot projects
- **Customizable**: Configure AI parameters, chatbot appearance, and behavior
- **Offline-First**: Works completely offline once models are downloaded

## Screenshots

(Screenshots would go here in a production release)

## Getting Started

### Prerequisites

- Node.js (v20 or higher)
- npm or yarn
- React Native development environment
- Android SDK (API 21+)
- Java Development Kit (JDK 17)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/ai-app-builder.git
cd ai-app-builder
```

2. Install dependencies:
```bash
npm install
```

3. Start the Metro bundler:
```bash
npm start
```

4. Run on Android:
```bash
npm run android
```

### Building the APK

To build a release APK:

```bash
cd android
./gradlew assembleRelease
```

The APK will be available at:
`android/app/build/outputs/apk/release/app-release.apk`

## Usage

### Creating a Chatbot

1. **Launch the app** and tap "New Chatbot" on the home screen
2. **Add nodes** from the toolbar:
   - **Message**: Send a fixed message to users
   - **AI Response**: Generate dynamic responses using AI
   - **User Input**: Capture user input
   - **Branch**: Create conditional logic
   - **End**: Terminate the conversation

3. **Connect nodes** by selecting them in sequence
4. **Configure properties** by tapping on any node
5. **Test your chatbot** using the play button
6. **Save** when you're satisfied with the design

### Node Types

- **Start**: Entry point for your chatbot (automatically created)
- **Message**: Display a static message to the user
- **AI Response**: Generate contextual responses using AI
- **User Input**: Wait for and capture user input
- **Branch**: Make decisions based on user input or conditions
- **End**: End the conversation

### AI Models

The app includes a built-in demo model for testing. To use more advanced AI:

1. Go to Settings
2. Browse available models
3. Download a model (requires internet)
4. Models run entirely on-device after download

## Architecture

```
AIAppBuilder/
├── src/
│   ├── screens/         # Main app screens
│   │   ├── HomeScreen.js
│   │   ├── BuilderScreen.js
│   │   ├── ChatScreen.js
│   │   └── SettingsScreen.js
│   ├── components/      # Reusable components
│   │   ├── FlowNode.js
│   │   ├── FlowCanvas.js
│   │   ├── PropertyPanel.js
│   │   ├── NodeToolbar.js
│   │   └── ChatBubble.js
│   ├── models/          # AI model management
│   │   ├── ModelManager.js
│   │   └── InferenceEngine.js
│   ├── utils/           # Utility functions
│   │   ├── storage.js
│   │   ├── flowParser.js
│   │   └── chatEngine.js
│   └── context/         # React context for state
│       └── AppContext.js
├── android/             # Android native code
└── assets/              # Static assets
```

## Technology Stack

- **React Native**: Cross-platform mobile framework
- **React Navigation**: Navigation library
- **React Native Paper**: Material Design components
- **AsyncStorage**: Local data persistence
- **React Native SVG**: Vector graphics for flow connections
- **React Native FS**: File system access
- **TensorFlow Lite**: On-device ML inference (planned)

## Roadmap

- [ ] Implement TensorFlow Lite integration for real AI models
- [ ] Add more node types (API calls, database queries)
- [ ] Visual themes and customization
- [ ] Export chatbots as standalone apps
- [ ] Cloud sync and backup
- [ ] Chatbot analytics and insights
- [ ] Multi-language support
- [ ] Voice input/output support

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- React Native community
- TensorFlow team
- Hugging Face for model hosting
- All contributors and testers

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing issues before creating new ones
- Provide detailed information for bug reports

## Authors

- Initial work - AI App Builder Team

## Version History

- 1.0.0 (2026-01-09)
  - Initial release
  - Visual flow builder
  - Demo AI model
  - Project management
  - Offline support

---

Made with ❤️ for the open source community
