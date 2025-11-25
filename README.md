# AI-Powered Traffic Light Controller Board

A comprehensive solution for intelligent traffic management in Indian urban contexts, featuring real-time monitoring, AI-driven suggestions, and emergency vehicle priority routing.

## Project Structure

```
├── index.html              # Main application entry point
├── css/
│   ├── styles.css         # Global styles
│   └── dashboard.css      # Dashboard-specific styles
├── js/
│   ├── app.js             # Main application logic
│   ├── trafficSimulator.js # Traffic data simulation
│   ├── aiEngine.js        # AI suggestion engine (mock)
│   └── intersectionView.js # Intersection visualization
├── docs/
│   ├── research-insights.md    # Research summary
│   ├── problem-statement.md    # Problem statement
│   ├── user-flow.md            # User interaction flow
│   ├── wireframes.md           # Design wireframes
│   ├── ai-integration.md       # AI integration explanation
│   └── scenario.md             # Storytelling scenario
└── README.md              # This file
```

## Deployment

### Deploy to Vercel (Recommended)

The easiest way to deploy this application is using Vercel:

#### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy the project**:
   ```bash
   vercel
   ```

4. **For production deployment**:
   ```bash
   vercel --prod
   ```

#### Option 2: Deploy via GitHub

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect the settings
   - Click "Deploy"

3. **Your app will be live** at `https://your-project-name.vercel.app`

#### Option 3: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Drag and drop your project folder or connect a Git repository
4. Vercel will automatically detect it's a static site
5. Click "Deploy"

## How to Run Locally

### Option 1: Direct Browser Opening (Simplest)

1. **Navigate to the project folder** in your file explorer
2. **Double-click `index.html`** to open it in your default browser
3. The application will load and start running automatically

### Option 2: Using a Local Server (Recommended)

For better performance and to avoid CORS issues (if any), use a local web server:

#### Using Python (if installed):

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open your browser and go to: `http://localhost:8000`

#### Using Node.js (if installed):

```bash
# Install http-server globally (one-time)
npm install -g http-server

# Run the server
http-server -p 8000
```

Then open your browser and go to: `http://localhost:8000`

#### Using VS Code Live Server:

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option 3: Using Any Web Server

You can use any web server software (Apache, Nginx, etc.) to serve the files. Simply point the server to the project root directory.

## Features

### Overview Dashboard
- View all 12 intersections at a glance
- Color-coded status indicators (Green/Yellow/Red)
- Real-time metrics (wait times, vehicle counts)
- Quick navigation to detailed views

### Detailed Intersection View
- **Schematic View**: Top-down intersection diagram with real-time data
- **Camera View**: Simulated camera feed with annotations
- Live metrics panel (vehicle counts, queue lengths, wait times)
- AI suggestions panel with prioritized recommendations
- Manual override controls with AI feedback

### AI-Powered Features
- **Traffic Flow Prediction**: Predicts congestion 15-30 minutes ahead
- **Signal Timing Optimization**: Suggests optimal green/red durations
- **Emergency Vehicle Detection**: Automatic priority routing
- **Congestion Alerts**: Real-time anomaly detection
- **Peak Hour Management**: Adaptive timing for rush hours

### Manual Controls
- Phase selection (N-S Green, E-W Green, All Red, Auto)
- Timing adjustment sliders with AI feedback
- Emergency mode activation
- One-click AI suggestion application

## Usage Guide

### Viewing the Overview

1. The application opens to the **Overview** view by default
2. You'll see 12 intersection cards showing:
   - Status (Normal/Moderate/High congestion)
   - Average wait times
   - Total vehicle counts
3. Click **"View Details"** on any card to see detailed information

### Viewing Intersection Details

1. Click on any intersection card from the overview
2. You'll see:
   - **Left Panel**: Schematic or camera view of the intersection
   - **Right Panel**: Live metrics, AI suggestions, and manual controls
3. Toggle between **Schematic View** and **Camera View** using the buttons

### Using AI Suggestions

1. The AI Suggestions panel shows prioritized recommendations
2. Each suggestion includes:
   - Priority level (High/Medium/Low/Emergency)
   - Reason for the suggestion
   - Expected impact
   - Confidence score
3. Click **"Apply"** to accept a suggestion
4. Click **"Dismiss"** to ignore it

### Manual Override

1. Check **"Enable Manual Control"** checkbox
2. Select a signal phase (N-S Green, E-W Green, All Red, or Auto)
3. Adjust timing sliders for N-S and E-W directions
4. Review AI feedback on your settings
5. Click **"Apply Override"** to activate

### Emergency Mode

1. When an emergency vehicle is detected, a modal will appear
2. Review the emergency details (vehicle type, route, ETA)
3. Click **"Activate Emergency Route"** to create a green corridor
4. The system will automatically return to normal operation after the vehicle passes

## Simulated Data

The application uses simulated traffic data that:
- Updates every second
- Reflects peak hour patterns (7:30-10 AM, 5-8 PM on weekdays)
- Shows realistic vehicle accumulation and flow
- Includes random emergency vehicle events (5% chance per check)
- Simulates traffic patterns based on time of day and day of week

## Documentation

Comprehensive documentation is available in the `docs/` folder:

- **research-insights.md**: Research findings on Indian traffic management
- **problem-statement.md**: Detailed problem analysis and user personas
- **user-flow.md**: Complete user interaction workflows
- **wireframes.md**: Visual design specifications
- **ai-integration.md**: AI system architecture and decision-making process
- **scenario.md**: Real-world usage scenario

## Browser Compatibility

The application works best in modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Technical Details

- **Frontend**: Vanilla HTML, CSS, and JavaScript (no frameworks required)
- **AI Engine**: Mock/simulated AI using rule-based logic and statistical models
- **Traffic Simulation**: Real-time data generation with realistic patterns
- **Update Frequency**: Dashboard updates every 2 seconds
- **No Backend Required**: Fully client-side application

## Troubleshooting

### Application not loading?
- Ensure all files are in the correct directory structure
- Check browser console for errors (F12)
- Try using a local server instead of opening directly

### Data not updating?
- Refresh the page
- Check browser console for JavaScript errors
- Ensure JavaScript is enabled in your browser

### Styles not appearing?
- Clear browser cache
- Check that CSS files are in the `css/` folder
- Verify file paths in `index.html`

## Future Enhancements

Potential improvements for a production system:
- Real sensor/camera integration
- Machine learning models for predictions
- Database for historical data storage
- Multi-user support with authentication
- Real-time communication with traffic signal hardware
- Mobile app for field operators

## License

This is a design challenge project for educational purposes.

## Contact

For questions or feedback about this implementation, please refer to the documentation in the `docs/` folder.

