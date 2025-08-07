# Work Hours Calculator PWA

A Progressive Web App (PWA) designed for Android mobile devices to calculate weekly work hours and PTO requirements.

## Features

- **Weekly Schedule**: Input start and end times for Monday through Friday
- **Lunch Deduction**: Optional 30-minute lunch break deduction per day
- **Automatic Calculations**: Real-time calculation of daily and weekly hours
- **PTO Calculation**: Automatically calculates PTO required based on hours under 40 (rounded to nearest whole hour)
- **Offline Support**: Works without internet connection
- **Mobile Optimized**: Touch-friendly interface designed for mobile devices
- **Installable**: Can be installed as a native app on Android devices

## How to Use

1. **Set Work Times**: Enter your start and end times for each workday
2. **Lunch Breaks**: Check the "Deduct 30 min lunch" box if you take a lunch break
3. **View Results**: See your total hours, rounded hours, and PTO requirements
4. **Save Data**: Your schedule is automatically saved to your device

## Installation on Android

### Method 1: Chrome Browser
1. Open the app in Chrome browser
2. Tap the three-dot menu (⋮)
3. Select "Add to Home screen" or "Install app"
4. Follow the prompts to install

### Method 2: Samsung Internet
1. Open the app in Samsung Internet
2. Tap the menu button
3. Select "Add page to" → "Home screen"
4. Follow the prompts to install

### Method 3: Other Browsers
Most modern browsers support PWA installation. Look for:
- "Add to Home screen"
- "Install app"
- "Add to Home"
- Or similar options in the browser menu

## Technical Details

- **Framework**: Vanilla JavaScript (no dependencies)
- **Storage**: LocalStorage for data persistence
- **Service Worker**: For offline functionality and caching
- **Responsive Design**: Mobile-first approach
- **PWA Features**: Manifest, service worker, offline support

## File Structure

```
work-hours/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── app.js             # Main application logic
├── manifest.json      # PWA manifest
├── sw.js             # Service worker
├── icons/            # App icons directory
└── README.md         # This file
```

## Browser Support

- Chrome (Android) - Full PWA support
- Samsung Internet - Full PWA support
- Firefox (Android) - Basic PWA support
- Safari (iOS) - Limited PWA support

## Development

To run locally:
1. Serve the files using a local web server
2. Access via HTTPS (required for PWA features)
3. Open in a mobile browser or use device emulation

Example using Python:
```bash
python -m http.server 8081
```

Then visit `http://localhost:8081` in your browser.

## License

This project is open source and available under the MIT License. 