# Expo Local Video Player with ASS Subtitle Support

A React Native + Expo video player application that scans and plays local videos with full ASS subtitle support, including styling, timing, and positioning capabilities. Built with modern React Native patterns and optimized for cross-platform compatibility.

## Features

- 🎥 **Local Video Scanning**: Automatically detects videos from device media library
- 📝 **ASS Subtitle Support**: Full .ass subtitle format support with styling
- 🎨 **Rich Subtitle Rendering**: Font styles, colors, positioning, and effects
- 📁 **Subtitle Management**: Add/remove external subtitle files (.ass, .srt, .vtt)
- 🔍 **Subtitle Selection**: Choose from available subtitle files or embedded subtitles
- 📱 **Cross-Platform**: Works on iOS, Android, Web, and Desktop
- 🎮 **Custom Controls**: Intuitive video controls with seek functionality
- 🔄 **Subtitle Sync**: Subtitles stay synchronized during seeking and playback
- 🎯 **Professional UI**: Clean, modern interface with smooth animations
- 🌙 **Dark Theme**: Consistent dark theme throughout the application
- 🎯 **Working Slider**: Functional progress bar with accurate seeking
- ⏭️ **Seek Buttons**: Working forward/backward seek functionality

## Screenshots

[Add screenshots here when available]

## Demo Video

[Add demo video link here]

## Live Project

[Add live project link here]

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Expo-Player
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your preferred platform**
   ```bash
   # Web
   npm run web
   
   # iOS
   npm run ios
   
   # Android
   npm run android
   ```

## Project Structure

```
Expo-Player/
├── app/                    # Expo Router app directory
│   ├── index.tsx          # Main home page (local video list)
│   ├── video.tsx          # Video player page
│   ├── _layout.tsx        # Root layout with Stack navigation
│   └── +not-found.tsx     # 404 error page
├── components/             # Reusable components
│   ├── VideoPlayer.tsx    # Main video player with subtitle selection
│   ├── VideoControls.tsx  # Video control interface with resize modes
│   ├── SubtitleRenderer.tsx # ASS subtitle renderer
│   └── LocalVideoList.tsx # Local video scanning and management
├── types/                  # TypeScript type definitions
│   └── video.ts           # Video and subtitle types
├── utils/                  # Utility functions
│   └── assParser.ts       # ASS subtitle parser
├── services/               # Business logic services
│   ├── subtitleService.ts # Subtitle management service
│   └── localVideoService.ts # Local video scanning and subtitle management
└── assets/                 # Static assets
```

## Key Components

### LocalVideoList
Scans and displays local videos from the device's media library with subtitle management capabilities:
- Automatic video detection
- Subtitle file addition/removal (local files and internet URLs)
- Support for .ass, .srt, and .vtt formats
- Embedded subtitle detection
- Search functionality for quick video finding

### VideoPlayer
The main video player component that integrates video playback, subtitle rendering, and controls. Built with the latest `expo-video` package for optimal performance and features:
- **Full-Page Design**: Renders as a complete page rather than a modal for better performance
- **Black Background**: Pure black background prevents white flashes during status bar transitions
- Subtitle selection modal
- Support for external and embedded subtitles
- Format validation and error handling
- **Smart Back Button**: Only visible when video controls are shown
- **Dynamic Status Bar**: Automatically hides/shows based on video controls visibility with smooth transitions
- **Immersive Experience**: Full-screen video playback without distracting white backgrounds
- **Auto-play**: Videos automatically start playing when selected
- **Orientation Support**: Automatically adapts to device orientation changes
- **Resize Modes**: Toggle between contain, cover, and fill modes
- **Responsive Design**: Video adapts to different screen sizes and orientations

### SubtitleRenderer
Renders ASS subtitles with full styling support including:
- Font properties (size, weight, style)
- Colors (primary, secondary, outline, background)
- Positioning and alignment
- Text effects and transformations

### ASSParser
Parses .ass subtitle files and extracts:
- Script information
- Style definitions
- Event timing and text

### VideoControls
Provides intuitive video controls:
- Play/pause
- Seek forward/backward
- **Smart Progress Bar**: Shows current play time with visual thumb indicator
- **Accurate Seeking**: Click anywhere on progress bar to seek to that position
- **Real-time Updates**: Progress bar updates in real-time during playback
- **Working Slider**: Fully functional progress bar with accurate seeking
- **Seek Buttons**: Forward/backward buttons work correctly for quick navigation
- **Smart Controls**: Controls automatically hide after 3 seconds of inactivity
- **Control Reset**: All control interactions reset the auto-hide timeout
- Subtitle toggle
- Resize mode toggle (contain/cover/fill)
- Fullscreen toggle
- **Auto-hide**: Controls automatically hide after 3 seconds of inactivity
- **Control Reset**: Any button press or slider interaction resets the timeout
- **Status Bar Sync**: Status bar visibility automatically syncs with controls
- **Smart Timeout**: 3-second countdown starts after any control interaction

## Navigation & Structure

### Page-Based Navigation
- **Clean Architecture**: Separate pages for video list and video player
- **Expo Router Navigation**: Uses modern page-based routing for smooth transitions
- **Stack Navigation**: Professional navigation with back button support
- **Full-Screen Video**: Video player opens as a dedicated full-screen page
- **Home Page**: `index.tsx` shows video list, `video.tsx` handles playback

## Video Player Features

### Auto-Play & Orientation
- **Auto-Play**: Videos automatically start playing when selected from the list
- **Orientation Detection**: Automatically detects and adapts to device orientation changes
- **Responsive Layout**: Video player adjusts dimensions based on current orientation
- **Landscape Support**: Full landscape mode support for immersive viewing
- **Dynamic Status Bar**: Status bar automatically hides when controls are hidden for immersive viewing
- **Page-Based Design**: Full-page implementation eliminates white background flashes
- **Seamless Transitions**: Smooth navigation between video list and player
- **Dark Theme**: Consistent dark theme throughout the application for better viewing experience
- **Working Controls**: All video controls (play/pause, seek, slider) function properly

### Resize Modes
- **Contain**: Fits entire video within screen bounds (default)
- **Cover**: Fills screen while maintaining aspect ratio (may crop)
- **Fill**: Stretches video to fill entire screen
- **Easy Toggle**: Use the resize button in video controls to cycle through modes

## Local Video Functionality

The application automatically scans your device's media library for video files and provides comprehensive subtitle management:

### Video Scanning
- Automatically detects videos from device media library
- Requests necessary permissions for media access
- Displays video metadata (duration, creation date)
- Supports refresh functionality

### Subtitle Management
- Add external subtitle files (.ass, .srt, .vtt)
- Download subtitles from internet URLs
- Remove subtitle files
- Automatic subtitle file organization
- Language detection from filenames

### Subtitle Selection
- Choose from available subtitle files
- Support for embedded subtitles (when available)
- Format validation and error handling
- Easy subtitle toggle in video player

## ASS Subtitle Support

This application fully supports the Advanced SubStation Alpha (.ass) subtitle format:

- **Script Info**: Title, script type, and global settings
- **V4+ Styles**: Font definitions with comprehensive styling options
- **Events**: Timed subtitle entries with positioning and effects
- **Real-time Rendering**: Subtitles render in real-time with video playback
- **Seek Synchronization**: Subtitles stay synchronized during video seeking

## Customization

### Local Video Management
The application automatically scans your device's media library. To add videos:
1. Place video files in your device's media library
2. The app will automatically detect them
3. Add subtitle files using the + button in the video list

### Subtitle File Naming
For automatic subtitle detection, use this naming convention:
```
videoname.en.ass    # English ASS subtitle
videoname.es.srt    # Spanish SRT subtitle
videoname.fr.vtt    # French VTT subtitle
```

### Adding Subtitles
- **Local Files**: Use the + button to select subtitle files from your device
- **Internet URLs**: Use the globe button to download subtitles from URLs
- **Supported Formats**: .ass (full support), .srt, .vtt (basic support)
- **Language Support**: Specify language codes for proper organization

### Custom Subtitle Styling
Modify `components/SubtitleRenderer.tsx` to customize subtitle appearance and positioning.

### Video Player Controls
Customize controls in `components/VideoControls.tsx` to add new functionality or modify existing controls.

## Performance Optimizations

- **Subtitle Caching**: Parsed subtitles are cached for improved performance
- **Efficient Rendering**: Only visible subtitles are rendered
- **Memory Management**: Proper cleanup of video resources and timers
- **Cross-Platform Optimization**: Platform-specific optimizations where applicable

## Browser Compatibility

- **Desktop Web**: Full support with React Native Web
- **Mobile Web**: Optimized for mobile browsers
- **iOS Safari**: Full compatibility
- **Android Chrome**: Full compatibility

## Troubleshooting

### Common Issues

1. **Video not playing**
   - Check video URL accessibility
   - Verify video format compatibility
   - Check network permissions

2. **Subtitles not displaying**
   - Verify .ass file format
   - Check subtitle file accessibility
   - Review console for parsing errors

3. **Performance issues**
   - Reduce video quality for testing
   - Check device capabilities
   - Monitor memory usage

### Debug Mode

Enable debug logging by setting environment variables:

```bash
export EXPO_DEBUG=true
export EXPO_VERBOSE=true
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Expo](https://expo.dev/) for the amazing React Native platform
- [React Native](https://reactnative.dev/) for cross-platform development
- [ASS Subtitle Format](https://en.wikipedia.org/wiki/SubStation_Alpha) specification
- Open source video samples from [Google Test Videos](https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/)

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the troubleshooting section

---

**Built with ❤️ using React Native + Expo**
