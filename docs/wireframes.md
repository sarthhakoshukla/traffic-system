# Wireframes: AI-Powered Traffic Light Controller Board

## 1. Dashboard Overview (City-Wide View)

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────────────┐
│  AI Traffic Controller                    [Operator: Rajesh] [Logout]   │
├─────────────────────────────────────────────────────────────────────────┤
│  [Overview] [Intersections] [Analytics] [Settings]                     │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐ │
│  │  City Overview - 12 Active Intersections                         │ │
│  ├───────────────────────────────────────────────────────────────────┤ │
│  │                                                                   │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │ │
│  │  │ Inters. A│  │ Inters. B│  │ Inters. C│  │ Inters. D│        │ │
│  │  │ 🟢 Normal │  │ 🟡 Moderate│  │ 🔴 High   │  │ 🟢 Normal │        │ │
│  │  │ Wait: 45s │  │ Wait: 78s │  │ Wait: 120s│  │ Wait: 42s │        │ │
│  │  │ [View]    │  │ [View]    │  │ [View]    │  │ [View]    │        │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘        │ │
│  │                                                                   │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │ │
│  │  │ Inters. E│  │ Inters. F│  │ Inters. G│  │ Inters. H│        │ │
│  │  │ 🟢 Normal │  │ 🟢 Normal │  │ 🟡 Moderate│  │ 🟢 Normal │        │ │
│  │  │ Wait: 38s │  │ Wait: 50s │  │ Wait: 65s │  │ Wait: 48s │        │ │
│  │  │ [View]    │  │ [View]    │  │ [View]    │  │ [View]    │        │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘        │ │
│  │                                                                   │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │ │
│  │  │ Inters. I│  │ Inters. J│  │ Inters. K│  │ Inters. L│        │ │
│  │  │ 🟢 Normal │  │ 🟢 Normal │  │ 🟢 Normal │  │ 🟡 Moderate│        │ │
│  │  │ Wait: 40s │  │ Wait: 52s │  │ Wait: 45s │  │ Wait: 70s │        │ │
│  │  │ [View]    │  │ [View]    │  │ [View]    │  │ [View]    │        │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘        │ │
│  │                                                                   │ │
│  └───────────────────────────────────────────────────────────────────┘ │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐ │
│  │  System Status                                                    │ │
│  │  • All systems operational                                        │ │
│  │  • 2 AI suggestions pending review                                │ │
│  │  • No emergency alerts                                            │ │
│  └───────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### Key Elements
- **Grid layout**: 3-4 columns of intersection cards
- **Color coding**: Green (normal), Yellow (moderate), Red (high congestion)
- **Quick metrics**: Average wait time per intersection
- **One-click access**: "View" button to drill down
- **System status bar**: Alerts and notifications

## 2. Detailed Intersection View (Live Monitoring)

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────────────┐
│  [← Back to Overview]  Intersection C - MG Road & Brigade Road        │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌──────────────────────────────┐  ┌─────────────────────────────────┐ │
│  │                              │  │  Live Metrics                   │ │
│  │   INTERSECTION SCHEMATIC     │  │  ────────────────────────────   │ │
│  │                              │  │  Current Phase: N-S Green       │ │
│  │         [NORTH]              │  │  Time Remaining: 12s            │ │
│  │            │                 │  │                                 │ │
│  │            │                 │  │  Vehicle Counts:                │ │
│  │    [WEST]──┼──[EAST]         │  │  • North: 45 vehicles           │ │
│  │            │                 │  │  • South: 38 vehicles           │ │
│  │            │                 │  │  • East: 12 vehicles            │ │
│  │         [SOUTH]              │  │  • West: 8 vehicles             │ │
│  │                              │  │                                 │ │
│  │  Signal States:              │  │  Queue Lengths:                 │ │
│  │  🟢 N-S: GREEN (12s)         │  │  • N-S: 120m                    │ │
│  │  🔴 E-W: RED (45s)            │  │  • E-W: 45m                     │ │
│  │                              │  │                                 │ │
│  │  [Toggle Camera View]        │  │  Average Wait Times:            │ │
│  │                              │  │  • N-S: 35s                     │ │
│  │                              │  │  • E-W: 78s                     │ │
│  └──────────────────────────────┘  └─────────────────────────────────┘ │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐ │
│  │  AI Suggestions Panel                                            │ │
│  ├───────────────────────────────────────────────────────────────────┤ │
│  │  🎯 High Priority                                                │ │
│  │  ┌─────────────────────────────────────────────────────────────┐ │ │
│  │  │ 💡 Extend N-S green time by 20 seconds                      │ │ │
│  │  │    Reason: High vehicle count (45) vs E-W (12)              │ │ │
│  │  │    Impact: Reduces wait time by ~25%                        │ │ │
│  │  │    Confidence: 92%                                           │ │ │
│  │  │    [Apply] [Dismiss]                                         │ │ │
│  │  └─────────────────────────────────────────────────────────────┘ │ │
│  │                                                                   │ │
│  │  📊 Medium Priority                                              │ │
│  │  ┌─────────────────────────────────────────────────────────────┐ │ │
│  │  │ 💡 Peak hour pattern detected - adjust cycle time            │ │ │
│  │  │    Reason: Traffic volume 40% above average                 │ │ │
│  │  │    Impact: Better flow distribution                          │ │ │
│  │  │    Confidence: 78%                                           │ │ │
│  │  │    [Apply] [Dismiss]                                         │ │ │
│  │  └─────────────────────────────────────────────────────────────┘ │ │
│  │                                                                   │ │
│  │  ⚠️  Alerts                                                       │ │
│  │  ┌─────────────────────────────────────────────────────────────┐ │ │
│  │  │ 🚨 Emergency vehicle approaching (500m)                      │ │ │
│  │  │    Route: East to West                                       │ │ │
│  │  │    ETA: 2 minutes                                             │ │ │
│  │  │    [Activate Emergency Route]                                │ │ │
│  │  └─────────────────────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────────────────┘ │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐ │
│  │  Manual Override Controls                                         │ │
│  ├───────────────────────────────────────────────────────────────────┤ │
│  │  [Enable Manual Control]                                         │ │
│  │                                                                   │ │
│  │  Signal Phase: [N-S Green] [E-W Green] [All Red] [Auto]         │ │
│  │                                                                   │ │
│  │  Timing Adjustment:                                              │ │
│  │  N-S Duration: [━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━] 45s│ │
│  │  E-W Duration: [━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━] 30s│ │
│  │                                                                   │ │
│  │  AI Feedback: "Recommended: 50s for N-S (high traffic)"          │ │
│  │                                                                   │ │
│  │  [Apply Override] [Cancel] [Emergency Mode]                      │ │
│  └───────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### Key Elements
- **Schematic view**: Top-down 4-way intersection diagram
- **Live metrics panel**: Real-time vehicle counts, queues, wait times
- **AI suggestions**: Prioritized recommendations with confidence scores
- **Manual controls**: Override buttons and timing sliders
- **Camera toggle**: Switch between schematic and camera view

## 3. Camera View (Alternative Visualization)

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────────────┐
│  [← Back]  Intersection C - Camera View  [Switch to Schematic]        │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐ │
│  │                                                                   │ │
│  │                    [LIVE CAMERA FEED SIMULATION]                  │ │
│  │                                                                   │ │
│  │              (Simulated traffic camera view showing                │ │
│  │               intersection with vehicles, signals,                 │ │
│  │               and real-time annotations)                           │ │
│  │                                                                   │ │
│  │                                                                   │ │
│  └───────────────────────────────────────────────────────────────────┘ │
│                                                                         │
│  Overlay Annotations:                                                   │
│  • Vehicle count boxes on each lane                                    │
│  • Signal state indicators (🟢🔴)                                      │
│  • Queue length markers                                                │
│  • AI-detected anomalies (if any)                                      │
└─────────────────────────────────────────────────────────────────────────┘
```

## 4. AI Suggestions Panel (Detailed View)

### Component Breakdown

```
┌───────────────────────────────────────────────────────────────────┐
│  AI Suggestions                                                    │
│  ────────────────────────────────────────────────────────────────  │
│                                                                    │
│  Priority Levels:                                                  │
│  🎯 High (Immediate action recommended)                            │
│  📊 Medium (Consider for optimization)                             │
│  ℹ️  Low (Informational)                                           │
│                                                                    │
│  Suggestion Card Structure:                                        │
│  ┌──────────────────────────────────────────────────────────────┐ │
│  │ [Icon] Suggestion Title                                       │ │
│  │ ───────────────────────────────────────────────────────────── │ │
│  │ Reason: [Explanation of why this suggestion was generated]   │ │
│  │                                                               │ │
│  │ Impact: [Expected outcome - e.g., "Reduces wait by 25%"]     │ │
│  │                                                               │ │
│  │ Confidence: [Progress bar] 92%                                │ │
│  │                                                               │ │
│  │ Historical: "Similar adjustment worked 8/10 times"           │ │
│  │                                                               │ │
│  │ [Apply Now] [Schedule] [Dismiss] [More Info]                 │ │
│  └──────────────────────────────────────────────────────────────┘ │
│                                                                    │
│  Filter Options:                                                   │
│  [All] [High Priority] [Timing] [Emergency] [Congestion]          │
└───────────────────────────────────────────────────────────────────┘
```

## 5. Manual Override Interaction Flow

### Step-by-Step Wireframe

```
Step 1: Enable Manual Control
┌─────────────────────────────────────────────────────────────┐
│  [Enable Manual Control] button clicked                      │
│  → System confirms: "Manual control enabled"                 │
│  → Auto mode paused                                          │
└─────────────────────────────────────────────────────────────┘
                          ↓
Step 2: Select Signal Phase
┌─────────────────────────────────────────────────────────────┐
│  Signal Phase Selection:                                     │
│  ○ N-S Green (North-South traffic)                          │
│  ● E-W Green (East-West traffic)  ← Selected                │
│  ○ All Red (Clear intersection)                             │
│  ○ Auto (Return to automatic)                               │
└─────────────────────────────────────────────────────────────┘
                          ↓
Step 3: Adjust Timing
┌─────────────────────────────────────────────────────────────┐
│  E-W Green Duration:                                         │
│  [━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━] │
│  15s                   30s                   60s            │
│  Current: 45s                                              │
│                                                             │
│  AI Feedback:                                               │
│  "⚠️ Recommended: 30s (current traffic volume)"            │
│  "✅ Your setting: 45s (acceptable range)"                 │
└─────────────────────────────────────────────────────────────┘
                          ↓
Step 4: Apply or Cancel
┌─────────────────────────────────────────────────────────────┐
│  [Apply Override]  [Cancel]  [Emergency Mode]                │
│                                                             │
│  Confirmation dialog (if Apply clicked):                     │
│  "Apply manual override for 45 seconds?"                    │
│  [Confirm] [Cancel]                                         │
└─────────────────────────────────────────────────────────────┘
                          ↓
Step 5: Active Override State
┌─────────────────────────────────────────────────────────────┐
│  🔴 MANUAL CONTROL ACTIVE                                    │
│  E-W Green: 45s remaining                                    │
│  [Extend] [End Early] [Return to Auto]                       │
└─────────────────────────────────────────────────────────────┘
```

## 6. Emergency Mode Interface

### Emergency Activation Wireframe

```
┌───────────────────────────────────────────────────────────────────┐
│  🚨 EMERGENCY VEHICLE DETECTED                                    │
│  ──────────────────────────────────────────────────────────────── │
│                                                                    │
│  Vehicle Type: Ambulance                                          │
│  Current Location: 500m East of intersection                      │
│  ETA: 2 minutes                                                    │
│  Route: East → West (straight through)                            │
│                                                                    │
│  Suggested Green Corridor:                                         │
│  ┌──────────────────────────────────────────────────────────────┐ │
│  │  [E] ──────🟢──────→ [W]                                     │ │
│  │   │         │         │                                       │ │
│  │   │    🔴   │    🔴   │                                       │ │
│  │   │         │         │                                       │ │
│  │  [S] ──────🔴──────→ [N]                                     │ │
│  └──────────────────────────────────────────────────────────────┘ │
│                                                                    │
│  Actions:                                                          │
│  • Extend E-W green lights by 90 seconds                          │
│  • Shorten N-S red lights to minimum safe duration               │
│  • Clear intersection before vehicle arrival                       │
│                                                                    │
│  [Activate Emergency Route] [View Details] [Dismiss]               │
│                                                                    │
│  Auto-activation in: 10 seconds (if no action)                    │
└───────────────────────────────────────────────────────────────────┘
```

## Visual Design Notes

### Color Scheme
- **Green (#4CAF50)**: Normal traffic, safe conditions, go signals
- **Yellow/Orange (#FF9800)**: Moderate congestion, warnings, caution
- **Red (#F44336)**: High congestion, alerts, stop signals, emergencies
- **Blue (#2196F3)**: Information, AI suggestions, system status
- **Gray (#757575)**: Inactive, disabled states

### Typography
- **Headers**: Bold, 18-24px
- **Body text**: Regular, 14-16px
- **Metrics**: Monospace font for numbers
- **Labels**: Medium weight, 12-14px

### Interactive Elements
- **Buttons**: Rounded corners, clear hover states
- **Cards**: Subtle shadows, hover elevation
- **Sliders**: Large, easy to grab
- **Status indicators**: Pulsing animations for active states

### Responsive Considerations
- **Desktop**: Full multi-panel layout
- **Tablet**: Stacked panels, touch-optimized controls
- **Mobile**: Single panel view with navigation

