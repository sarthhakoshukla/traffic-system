// Intersection View - Renders intersection schematic and camera view

class IntersectionView {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.currentView = 'schematic';
    }

    renderSchematic(intersection) {
        if (!this.container) {
            console.error('Intersection schematic container not found');
            return;
        }

        const phase = intersection.currentPhase;
        const nsGreen = phase === 'ns';
        const ewGreen = phase === 'ew';
        const emergency = intersection.isEmergencyMode;

        const northVehicles = Math.round(intersection.vehicles.north);
        const southVehicles = Math.round(intersection.vehicles.south);
        const eastVehicles = Math.round(intersection.vehicles.east);
        const westVehicles = Math.round(intersection.vehicles.west);

        const nsVehicles = northVehicles + southVehicles;
        const ewVehicles = eastVehicles + westVehicles;

        // Generate vehicle indicators for each direction
        const generateVehicles = (count, direction) => {
            if (count === 0) {
                return '<div class="no-vehicles">No vehicles</div>';
            }
            const maxVisible = 6;
            const visibleCount = Math.min(count, maxVisible);
            let vehicles = '';
            for (let i = 0; i < visibleCount; i++) {
                vehicles += `<div class="vehicle-icon vehicle-${direction}" style="animation-delay: ${i * 0.15}s"></div>`;
            }
            if (count > maxVisible) {
                vehicles += `<div class="vehicle-count-overlay">+${count - maxVisible}</div>`;
            }
            return vehicles;
        };

        this.container.innerHTML = `
            <div class="schematic-container">
                <div class="intersection-layout">
                    <!-- North Approach -->
                    <div class="approach approach-north">
                        <div class="approach-header">
                            <div class="direction-label">NORTH</div>
                            <div class="traffic-signal ${nsGreen ? 'signal-green' : 'signal-red'}">
                                <div class="signal-light"></div>
                            </div>
                        </div>
                        <div class="road-lane road-north">
                            <div class="lane-markings"></div>
                            <div class="traffic-queue traffic-north">
                                ${generateVehicles(northVehicles, 'north')}
                            </div>
                            <div class="vehicle-count-badge">${northVehicles} vehicles</div>
                        </div>
                    </div>

                    <!-- West Approach -->
                    <div class="approach approach-west">
                        <div class="approach-header">
                            <div class="direction-label">WEST</div>
                            <div class="traffic-signal ${ewGreen ? 'signal-green' : 'signal-red'}">
                                <div class="signal-light"></div>
                            </div>
                        </div>
                        <div class="road-lane road-west">
                            <div class="lane-markings"></div>
                            <div class="traffic-queue traffic-west">
                                ${generateVehicles(westVehicles, 'west')}
                            </div>
                            <div class="vehicle-count-badge">${westVehicles} vehicles</div>
                        </div>
                    </div>

                    <!-- Intersection Center -->
                    <div class="intersection-center-box">
                        ${emergency ? '<div class="emergency-overlay">🚨 EMERGENCY MODE</div>' : ''}
                        <div class="center-info">
                            <div class="phase-display">
                                <div class="phase-label">Current Phase</div>
                                <div class="phase-value">${phase.toUpperCase()}</div>
                            </div>
                            <div class="timer-display">
                                <div class="timer-value">${intersection.phaseTimeRemaining}</div>
                                <div class="timer-unit">seconds</div>
                            </div>
                            ${nsGreen ? '<div class="active-direction">N-S: MOVING</div>' : '<div class="waiting-direction">N-S: WAITING</div>'}
                            ${ewGreen ? '<div class="active-direction">E-W: MOVING</div>' : '<div class="waiting-direction">E-W: WAITING</div>'}
                        </div>
                    </div>

                    <!-- East Approach -->
                    <div class="approach approach-east">
                        <div class="approach-header">
                            <div class="traffic-signal ${ewGreen ? 'signal-green' : 'signal-red'}">
                                <div class="signal-light"></div>
                            </div>
                            <div class="direction-label">EAST</div>
                        </div>
                        <div class="road-lane road-east">
                            <div class="lane-markings"></div>
                            <div class="traffic-queue traffic-east">
                                ${generateVehicles(eastVehicles, 'east')}
                            </div>
                            <div class="vehicle-count-badge">${eastVehicles} vehicles</div>
                        </div>
                    </div>

                    <!-- South Approach -->
                    <div class="approach approach-south">
                        <div class="approach-header">
                            <div class="traffic-signal ${nsGreen ? 'signal-green' : 'signal-red'}">
                                <div class="signal-light"></div>
                            </div>
                            <div class="direction-label">SOUTH</div>
                        </div>
                        <div class="road-lane road-south">
                            <div class="lane-markings"></div>
                            <div class="traffic-queue traffic-south">
                                ${generateVehicles(southVehicles, 'south')}
                            </div>
                            <div class="vehicle-count-badge">${southVehicles} vehicles</div>
                        </div>
                    </div>
                </div>

                <!-- Summary Stats -->
                <div class="schematic-summary">
                    <div class="summary-item">
                        <span class="summary-label">N-S Queue:</span>
                        <span class="summary-value">${intersection.queueLengths.ns}m</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">E-W Queue:</span>
                        <span class="summary-value">${intersection.queueLengths.ew}m</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Avg Wait N-S:</span>
                        <span class="summary-value">${intersection.waitTimes.ns}s</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Avg Wait E-W:</span>
                        <span class="summary-value">${intersection.waitTimes.ew}s</span>
                    </div>
                </div>
            </div>
        `;

        // Add CSS for schematic if not already added
        this.addSchematicStyles();
    }

    renderCameraView(intersection) {
        // Update camera annotations with current vehicle counts
        const camN = document.getElementById('cam-n-count');
        const camS = document.getElementById('cam-s-count');
        const camE = document.getElementById('cam-e-count');
        const camW = document.getElementById('cam-w-count');

        if (camN) camN.textContent = Math.round(intersection.vehicles.north);
        if (camS) camS.textContent = Math.round(intersection.vehicles.south);
        if (camE) camE.textContent = Math.round(intersection.vehicles.east);
        if (camW) camW.textContent = Math.round(intersection.vehicles.west);
    }

    addSchematicStyles() {
        // Check if styles already added
        if (document.getElementById('schematic-styles')) return;

        const style = document.createElement('style');
        style.id = 'schematic-styles';
        style.textContent = `
            .schematic-container {
                width: 100%;
                height: 100%;
                position: relative;
                display: flex;
                flex-direction: column;
                background: var(--gov-bg);
                padding: 1rem;
                box-sizing: border-box;
                overflow: visible;
            }

            .intersection-layout {
                position: relative;
                width: 100%;
                height: 100%;
                min-height: 500px;
                display: grid;
                grid-template-columns: 1fr 200px 1fr;
                grid-template-rows: 1fr 200px 1fr;
                gap: 0.5rem;
            }

            .approach {
                position: relative;
                display: flex;
                flex-direction: column;
                background: var(--gov-surface);
                border: 2px solid var(--gov-border);
                border-radius: 4px;
                padding: 0.75rem;
                box-shadow: var(--shadow-sm);
            }

            .approach-north {
                grid-column: 2;
                grid-row: 1;
            }

            .approach-south {
                grid-column: 2;
                grid-row: 3;
            }

            .approach-east {
                grid-column: 3;
                grid-row: 2;
            }

            .approach-west {
                grid-column: 1;
                grid-row: 2;
            }

            .approach-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 0.5rem;
                padding-bottom: 0.5rem;
                border-bottom: 1px solid var(--gov-border);
            }

            .direction-label {
                font-weight: 700;
                font-size: 0.875rem;
                color: var(--gov-text-primary);
                text-transform: uppercase;
                letter-spacing: 1px;
            }

            .traffic-signal {
                width: 24px;
                height: 24px;
                border-radius: 50%;
                border: 2px solid #475569;
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .signal-light {
                width: 16px;
                height: 16px;
                border-radius: 50%;
                transition: all 0.3s;
            }

            .signal-green .signal-light {
                background: #10b981;
                box-shadow: 0 0 8px rgba(16, 185, 129, 0.6);
                animation: pulse-green 2s infinite;
            }

            .signal-red .signal-light {
                background: #ef4444;
                box-shadow: 0 0 8px rgba(239, 68, 68, 0.6);
            }

            @keyframes pulse-green {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.7; }
            }

            .road-lane {
                flex: 1;
                position: relative;
                background: var(--gov-grid-bg);
                border: 1px solid var(--gov-border);
                border-radius: 3px;
                min-height: 100px;
                overflow: visible;
            }

            .lane-markings {
                position: absolute;
                width: 100%;
                height: 100%;
                background-image: repeating-linear-gradient(
                    to right,
                    transparent,
                    transparent 20px,
                    #cbd5e1 20px,
                    #cbd5e1 22px
                );
                opacity: 0.3;
            }

            .traffic-queue {
                position: absolute;
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                padding: 0.5rem;
                gap: 0.4rem;
                flex-wrap: wrap;
                overflow: visible;
            }

            .traffic-north {
                justify-content: center;
                flex-direction: column-reverse;
                align-items: center;
                padding-top: 0.75rem;
            }

            .traffic-south {
                justify-content: center;
                flex-direction: column;
                align-items: center;
                padding-bottom: 0.75rem;
            }

            .traffic-east {
                justify-content: flex-start;
                flex-direction: row;
                align-items: center;
                padding-left: 0.75rem;
            }

            .traffic-west {
                justify-content: flex-end;
                flex-direction: row-reverse;
                align-items: center;
                padding-right: 0.75rem;
            }

            .no-vehicles {
                font-size: 0.6875rem;
                color: #94a3b8;
                font-style: italic;
                text-align: center;
                width: 100%;
            }

            .vehicle-icon {
                width: 22px;
                height: 13px;
                background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
                border-radius: 2px;
                position: relative;
                box-shadow: 0 1px 3px rgba(0,0,0,0.25);
                flex-shrink: 0;
                border: 1px solid rgba(255, 255, 255, 0.4);
                display: block;
            }

            .vehicle-icon::before {
                content: '';
                position: absolute;
                width: 7px;
                height: 7px;
                background: #1e40af;
                border-radius: 50%;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                box-shadow: inset 0 1px 2px rgba(0,0,0,0.2);
            }

            .vehicle-north {
                transform: rotate(180deg);
            }

            .vehicle-south {
                transform: rotate(0deg);
            }

            .vehicle-east {
                transform: rotate(90deg);
            }

            .vehicle-west {
                transform: rotate(-90deg);
            }

            .vehicle-count-overlay {
                position: relative;
                background: rgba(30, 58, 138, 0.95);
                color: white;
                padding: 0.25rem 0.5rem;
                border-radius: 4px;
                font-size: 0.6875rem;
                font-weight: 700;
                z-index: 10;
                box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                border: 1px solid rgba(255, 255, 255, 0.2);
                white-space: nowrap;
                margin-left: 0.25rem;
                flex-shrink: 0;
            }

            .vehicle-count-badge {
                position: absolute;
                bottom: 0.25rem;
                right: 0.25rem;
                background: rgba(30, 58, 138, 0.95);
                color: white;
                padding: 0.25rem 0.5rem;
                border-radius: 3px;
                font-size: 0.75rem;
                font-weight: 600;
                z-index: 5;
                box-shadow: 0 2px 4px rgba(0,0,0,0.2);
            }

            .intersection-center-box {
                grid-column: 2;
                grid-row: 2;
                background: var(--gov-header-bg);
                border: 3px solid var(--gov-primary-light);
                border-radius: 8px;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                box-shadow: var(--shadow-md);
                z-index: 10;
            }

            .emergency-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(220, 38, 38, 0.9);
                border-radius: 8px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: 700;
                font-size: 0.875rem;
                text-transform: uppercase;
                letter-spacing: 1px;
                z-index: 20;
                animation: pulse-emergency 1s infinite;
            }

            @keyframes pulse-emergency {
                0%, 100% { opacity: 0.9; }
                50% { opacity: 1; }
            }

            .center-info {
                text-align: center;
                color: white;
                padding: 0.5rem;
            }

            .phase-display {
                margin-bottom: 0.75rem;
            }

            .phase-label {
                font-size: 0.6875rem;
                opacity: 0.9;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                margin-bottom: 0.25rem;
            }

            .phase-value {
                font-size: 1.125rem;
                font-weight: 700;
                text-transform: uppercase;
            }

            .timer-display {
                margin-bottom: 0.75rem;
                padding: 0.5rem;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 4px;
            }

            .timer-value {
                font-size: 1.75rem;
                font-weight: 700;
                line-height: 1;
            }

            .timer-unit {
                font-size: 0.6875rem;
                opacity: 0.8;
                margin-top: 0.25rem;
            }

            .active-direction {
                font-size: 0.75rem;
                color: #10b981;
                font-weight: 600;
                margin-top: 0.25rem;
                text-transform: uppercase;
            }

            .waiting-direction {
                font-size: 0.75rem;
                color: #fbbf24;
                font-weight: 500;
                margin-top: 0.25rem;
                text-transform: uppercase;
                opacity: 0.8;
            }

            .schematic-summary {
                display: flex;
                gap: 1rem;
                margin-top: 1rem;
                padding-top: 1rem;
                border-top: 2px solid var(--gov-border);
                flex-wrap: wrap;
                justify-content: center;
            }

            .summary-item {
                background: var(--gov-surface);
                padding: 0.625rem 1rem;
                border-radius: 3px;
                border: 2px solid var(--gov-border);
                display: flex;
                gap: 0.5rem;
                font-size: 0.8125rem;
            }

            .summary-label {
                color: var(--gov-text-secondary);
                font-weight: 500;
            }

            .summary-value {
                font-weight: 600;
                color: var(--gov-text-primary);
            }
        `;
        document.head.appendChild(style);
    }

    update(intersection) {
        if (this.currentView === 'schematic') {
            this.renderSchematic(intersection);
        } else {
            this.renderCameraView(intersection);
        }
    }

    setView(view) {
        this.currentView = view;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = IntersectionView;
}

