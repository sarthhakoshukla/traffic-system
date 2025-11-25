// Main Application Logic

// Initialize components
const trafficSimulator = new TrafficSimulator();
const aiEngine = new AIEngine(trafficSimulator);
let intersectionView = null; // Will be initialized after DOM loads

// Application state
let currentView = 'overview';
let currentIntersectionId = null;
let updateInterval = null;
let emergencyCountdown = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Initialize dark mode
    initializeDarkMode();
    
    // Initialize intersection view after DOM is ready
    intersectionView = new IntersectionView('intersection-schematic');
    
    // Start traffic simulator
    trafficSimulator.start();
    
    // Set up navigation
    setupNavigation();
    
    // Set up intersection grid
    renderOverview();
    
    // Set up intersection detail view
    setupIntersectionView();
    
    // Set up manual controls
    setupManualControls();
    
    // Start update loop
    startUpdateLoop();
    
    // Set up view toggles
    setupViewToggles();
    
    // Set up settings
    setupSettings();
}

function initializeDarkMode() {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle?.querySelector('.theme-icon');
    
    // Apply saved theme
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (themeIcon) themeIcon.textContent = '☀️';
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        if (themeIcon) themeIcon.textContent = '🌙';
    }
    
    // Set up toggle button
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            if (themeIcon) {
                themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
            }
        });
    }
}

function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.getAttribute('data-view');
            switchView(view);
            
            // Update active state
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Back button
    const backBtn = document.getElementById('back-to-overview');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            switchView('overview');
        });
    }
}

function switchView(view) {
    // Hide all views
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    
    // Show selected view
    const viewElement = document.getElementById(`${view}-view`);
    if (viewElement) {
        viewElement.classList.add('active');
        currentView = view;
        
        if (view === 'overview') {
            renderOverview();
        } else if (view === 'intersection' && currentIntersectionId) {
            renderIntersectionDetail(currentIntersectionId);
        } else if (view === 'analytics') {
            renderAnalytics();
        }
    }
}

function renderOverview() {
    const grid = document.getElementById('intersection-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    const intersections = trafficSimulator.getAllIntersections();
    
    intersections.forEach(intersection => {
        const status = trafficSimulator.getIntersectionStatus(intersection);
        const avgWaitTime = Math.floor((intersection.waitTimes.ns + intersection.waitTimes.ew) / 2);
        const totalVehicles = Math.round(intersection.vehicles.north + intersection.vehicles.south + 
                             intersection.vehicles.east + intersection.vehicles.west);
        
        const statusConfig = {
            'normal': { class: 'status-badge-normal', icon: '🟢', text: 'Normal' },
            'moderate': { class: 'status-badge-moderate', icon: '🟡', text: 'Moderate' },
            'high': { class: 'status-badge-high', icon: '🔴', text: 'High' }
        };
        
        const config = statusConfig[status];
        
        const card = document.createElement('div');
        card.className = 'intersection-card';
        card.innerHTML = `
            <div class="intersection-card-header">
                <div class="intersection-card-name">${intersection.name}</div>
                <div class="intersection-card-status ${config.class}">
                    ${config.icon} ${config.text}
                </div>
            </div>
            <div class="intersection-card-metrics">
                <div class="metric-line">
                    <span class="metric-label">Avg Wait Time:</span>
                    <span class="metric-value">${avgWaitTime}s</span>
                </div>
                <div class="metric-line">
                    <span class="metric-label">Total Vehicles:</span>
                    <span class="metric-value">${totalVehicles}</span>
                </div>
            </div>
            <div class="intersection-card-action">
                <button class="btn-view" data-intersection-id="${intersection.id}">View Details</button>
            </div>
        `;
        
        card.querySelector('.btn-view').addEventListener('click', () => {
            currentIntersectionId = intersection.id;
            renderIntersectionDetail(intersection.id);
            switchView('intersection');
        });
        
        grid.appendChild(card);
    });
    
    // Update system status
    updateSystemStatus();
    
    // Update settings intersection count
    const settingsCount = document.getElementById('settings-intersection-count');
    if (settingsCount) {
        settingsCount.textContent = intersections.length;
    }
}

function updateSystemStatus() {
    // Count AI suggestions
    const suggestions = aiEngine.getSuggestions();
    const suggestionsCount = suggestions.length;
    const suggestionsElement = document.getElementById('ai-suggestions-count');
    if (suggestionsElement) {
        suggestionsElement.innerHTML = `
            <span class="status-icon">💡</span>
            <span>${suggestionsCount} AI suggestion${suggestionsCount !== 1 ? 's' : ''} pending review</span>
        `;
    }
    
    // Check for emergencies
    const emergencySuggestion = suggestions.find(s => s.type === 'emergency');
    const emergencyElement = document.getElementById('emergency-status');
    if (emergencyElement) {
        if (emergencySuggestion) {
            emergencyElement.className = 'status-item danger';
            emergencyElement.innerHTML = `
                <span class="status-icon">🚨</span>
                <span>Emergency vehicle detected!</span>
            `;
        } else {
            emergencyElement.className = 'status-item';
            emergencyElement.innerHTML = `
                <span class="status-icon">🚨</span>
                <span>No emergency alerts</span>
            `;
        }
    }
}

function renderIntersectionDetail(intersectionId) {
    const intersection = trafficSimulator.getIntersection(intersectionId);
    if (!intersection) {
        console.error('Intersection not found:', intersectionId);
        return;
    }
    
    currentIntersectionId = intersectionId;
    
    // Switch to intersection view first
    if (currentView !== 'intersection') {
        switchView('intersection');
    }
    
    // Update intersection name
    const nameElement = document.getElementById('intersection-name');
    if (nameElement) {
        nameElement.textContent = intersection.name;
    }
    
    // Update metrics
    updateMetrics(intersection);
    
    // Update schematic/camera view
    if (intersectionView) {
        intersectionView.update(intersection);
    } else {
        console.error('IntersectionView not initialized');
    }
    
    // Update AI suggestions
    renderAISuggestions(intersectionId);
    
    // Ensure panel is visible
    const aiPanel = document.querySelector('.ai-suggestions-panel');
    if (aiPanel) {
        aiPanel.style.display = 'block';
    }
}

function updateMetrics(intersection) {
    const phase = intersection.currentPhase;
    const phaseName = phase === 'ns' ? 'N-S Green' : 'E-W Green';
    
    document.getElementById('current-phase').textContent = phaseName;
    document.getElementById('time-remaining').textContent = `${intersection.phaseTimeRemaining}s`;
    
    document.getElementById('vehicles-north').textContent = Math.round(intersection.vehicles.north);
    document.getElementById('vehicles-south').textContent = Math.round(intersection.vehicles.south);
    document.getElementById('vehicles-east').textContent = Math.round(intersection.vehicles.east);
    document.getElementById('vehicles-west').textContent = Math.round(intersection.vehicles.west);
    
    document.getElementById('queue-ns').textContent = `${intersection.queueLengths.ns}m`;
    document.getElementById('queue-ew').textContent = `${intersection.queueLengths.ew}m`;
    
    document.getElementById('wait-ns').textContent = `${intersection.waitTimes.ns}s`;
    document.getElementById('wait-ew').textContent = `${intersection.waitTimes.ew}s`;
}

function renderAISuggestions(intersectionId) {
    const suggestionsList = document.getElementById('ai-suggestions-list');
    if (!suggestionsList) {
        console.error('AI suggestions list element not found');
        return;
    }
    
    // Force generate suggestions
    const suggestions = aiEngine.generateSuggestions(intersectionId);
    
    console.log('AI Suggestions generated:', suggestions.length, 'for intersection:', intersectionId);
    
    if (suggestions.length === 0) {
        // Show a default informational suggestion if none generated
        suggestionsList.innerHTML = `
            <div class="ai-suggestion low-priority">
                <div class="suggestion-header">
                    <span class="suggestion-priority">ℹ️ LOW Priority</span>
                    <span class="ai-badge-small">AI</span>
                </div>
                <div class="suggestion-title">System Monitoring Active</div>
                <div class="suggestion-reason">AI is continuously analyzing traffic patterns. Recommendations will appear when optimization opportunities are detected based on real-time conditions.</div>
                <div class="suggestion-impact">Current traffic flow is within normal parameters</div>
                <div class="suggestion-confidence">
                    <span>Confidence:</span>
                    <div class="confidence-bar">
                        <div class="confidence-fill" style="width: 65%"></div>
                    </div>
                    <span class="confidence-text">65%</span>
                </div>
                <div class="suggestion-actions">
                    <button class="btn-suggestion btn-dismiss" onclick="this.closest('.ai-suggestion').remove()">Dismiss</button>
                </div>
            </div>
        `;
        return;
    }
    
    suggestionsList.innerHTML = '';
    
    suggestions.forEach(suggestion => {
        const suggestionDiv = document.createElement('div');
        suggestionDiv.className = `ai-suggestion ${suggestion.priority}-priority ${suggestion.type === 'emergency' ? 'emergency' : ''}`;
        
        const priorityIcons = {
            'emergency': '🚨',
            'high': '🎯',
            'medium': '📊',
            'low': 'ℹ️'
        };
        
        suggestionDiv.innerHTML = `
            <div class="suggestion-header">
                <span class="suggestion-priority">${priorityIcons[suggestion.priority] || '💡'} ${suggestion.priority.toUpperCase()} Priority</span>
                <span class="ai-badge-small">AI</span>
            </div>
            <div class="suggestion-title">${suggestion.title}</div>
            <div class="suggestion-reason">Reason: ${suggestion.reason}</div>
            <div class="suggestion-impact">Impact: ${suggestion.impact}</div>
            <div class="suggestion-confidence">
                <span>Confidence:</span>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width: ${suggestion.confidence}%"></div>
                </div>
                <span class="confidence-text">${suggestion.confidence}%</span>
            </div>
            ${suggestion.type === 'emergency' ? `
                <div style="margin: 0.5rem 0; padding: 0.5rem; background: rgba(255,255,255,0.5); border-radius: 4px;">
                    <strong>Vehicle Type:</strong> ${suggestion.vehicleType}<br>
                    <strong>Distance:</strong> ${suggestion.distance}m<br>
                    <strong>Route:</strong> ${suggestion.routeName}<br>
                    <strong>ETA:</strong> ${suggestion.eta} seconds
                </div>
            ` : ''}
            <div class="suggestion-actions">
                <button class="btn-suggestion btn-apply" data-suggestion-id="${suggestion.id}">Apply</button>
                <button class="btn-suggestion btn-dismiss" data-suggestion-id="${suggestion.id}">Dismiss</button>
            </div>
        `;
        
        suggestionDiv.querySelector('.btn-apply').addEventListener('click', () => {
            applySuggestion(suggestion, intersectionId);
        });
        
        suggestionDiv.querySelector('.btn-dismiss').addEventListener('click', () => {
            suggestionDiv.remove();
        });
        
        suggestionsList.appendChild(suggestionDiv);
        
        // Show emergency modal if emergency suggestion
        if (suggestion.type === 'emergency') {
            showEmergencyModal(suggestion, intersectionId);
        }
    });
}

function applySuggestion(suggestion, intersectionId) {
    const success = aiEngine.applySuggestion(suggestion, intersectionId);
    
    if (success) {
        // Show feedback
        alert(`Suggestion applied: ${suggestion.title}`);
        
        // Remove suggestion from UI
        const suggestionElement = document.querySelector(`[data-suggestion-id="${suggestion.id}"]`)?.closest('.ai-suggestion');
        if (suggestionElement) {
            suggestionElement.remove();
        }
        
        // Refresh view
        if (currentIntersectionId === intersectionId) {
            renderIntersectionDetail(intersectionId);
        }
    } else {
        alert('Failed to apply suggestion. Please try again.');
    }
}

function showEmergencyModal(suggestion, intersectionId) {
    const modal = document.getElementById('emergency-modal');
    const details = document.getElementById('emergency-details');
    const routeViz = document.getElementById('emergency-route-viz');
    
    if (!modal || !details) return;
    
    const etaMinutes = Math.floor(suggestion.eta / 60);
    const etaSeconds = suggestion.eta % 60;
    const etaText = etaMinutes > 0 ? `${etaMinutes}m ${etaSeconds}s` : `${etaSeconds}s`;
    
    // Format details with better structure
    details.innerHTML = `
        <div class="emergency-details-grid">
            <div class="emergency-detail-item">
                <span class="emergency-detail-label">Vehicle Type</span>
                <span class="emergency-detail-value">${suggestion.vehicleType}</span>
            </div>
            <div class="emergency-detail-item">
                <span class="emergency-detail-label">Distance</span>
                <span class="emergency-detail-value">${suggestion.distance}m</span>
            </div>
            <div class="emergency-detail-item">
                <span class="emergency-detail-label">Estimated Arrival</span>
                <span class="emergency-detail-value">${etaText}</span>
            </div>
            <div class="emergency-detail-item">
                <span class="emergency-detail-label">Route Direction</span>
                <span class="emergency-detail-value">${suggestion.routeName}</span>
            </div>
        </div>
        <div class="emergency-route-info">
            <strong>Emergency Route Actions:</strong>
            <ul>
                <li>Extend ${suggestion.routeName} green lights by 90 seconds</li>
                <li>Shorten cross-traffic red lights to minimum safe duration (5s)</li>
                <li>Clear intersection 30 seconds before vehicle arrival</li>
                <li>Auto-return to normal operation after vehicle passes</li>
            </ul>
        </div>
    `;
    
    // Create route visualization
    if (routeViz) {
        const route = suggestion.route.toLowerCase();
        routeViz.innerHTML = `
            <div style="text-align: center; margin-bottom: 1rem; font-weight: 600; color: var(--gov-text-primary); font-size: 0.875rem;">
                Emergency Route Visualization
            </div>
            <div class="route-diagram">
                <div class="route-cell">N</div>
                <div class="route-cell ${route === 'ns' ? 'active' : 'waiting'}">↑</div>
                <div class="route-cell">N</div>
                <div class="route-cell ${route === 'ew' ? 'waiting' : ''}">←</div>
                <div class="route-cell active">C</div>
                <div class="route-cell ${route === 'ew' ? 'waiting' : ''}">→</div>
                <div class="route-cell">S</div>
                <div class="route-cell ${route === 'ns' ? 'active' : 'waiting'}">↓</div>
                <div class="route-cell">S</div>
            </div>
            <div style="text-align: center; margin-top: 1rem; font-size: 0.75rem; color: var(--gov-text-secondary);">
                Green = Active Route | Red = Waiting
            </div>
        `;
    }
    
    modal.style.display = 'flex';
    
    // Set up buttons
    const activateBtn = document.getElementById('activate-emergency');
    const dismissBtn = document.getElementById('dismiss-emergency');
    
    if (activateBtn) {
        activateBtn.onclick = () => {
            applySuggestion(suggestion, intersectionId);
            modal.style.display = 'none';
            if (emergencyCountdown) clearInterval(emergencyCountdown);
        };
    }
    
    if (dismissBtn) {
        dismissBtn.onclick = () => {
            modal.style.display = 'none';
            if (emergencyCountdown) clearInterval(emergencyCountdown);
        };
    }
    
    // Auto-activation countdown
    let countdown = 10;
    const countdownElement = document.getElementById('countdown-time');
    if (countdownElement) {
        emergencyCountdown = setInterval(() => {
            countdown--;
            countdownElement.textContent = countdown;
            
            if (countdown <= 0) {
                clearInterval(emergencyCountdown);
                applySuggestion(suggestion, intersectionId);
                modal.style.display = 'none';
            }
        }, 1000);
    }
}

function setupIntersectionView() {
    // This will be called when intersection detail view is shown
}

function setupManualControls() {
    const enableManual = document.getElementById('enable-manual');
    const manualControls = document.getElementById('manual-controls');
    const phaseButtons = document.querySelectorAll('.phase-btn');
    const nsSlider = document.getElementById('ns-duration');
    const ewSlider = document.getElementById('ew-duration');
    const applyBtn = document.getElementById('apply-override');
    const cancelBtn = document.getElementById('cancel-override');
    const emergencyBtn = document.getElementById('emergency-mode');
    
    if (enableManual) {
        enableManual.addEventListener('change', (e) => {
            if (manualControls) {
                manualControls.style.display = e.target.checked ? 'block' : 'none';
            }
        });
    }
    
    phaseButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            phaseButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            updateAIFeedback();
        });
    });
    
    if (nsSlider) {
        nsSlider.addEventListener('input', (e) => {
            const valueElement = document.getElementById('ns-duration-value');
            if (valueElement) valueElement.textContent = e.target.value;
            updateAIFeedback();
        });
    }
    
    if (ewSlider) {
        ewSlider.addEventListener('input', (e) => {
            const valueElement = document.getElementById('ew-duration-value');
            if (valueElement) valueElement.textContent = e.target.value;
            updateAIFeedback();
        });
    }
    
    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            if (!currentIntersectionId) return;
            
            const nsTime = parseInt(document.getElementById('ns-duration').value);
            const ewTime = parseInt(document.getElementById('ew-duration').value);
            const activePhase = document.querySelector('.phase-btn.active')?.getAttribute('data-phase');
            
            if (activePhase && activePhase !== 'auto') {
                trafficSimulator.setPhase(currentIntersectionId, activePhase);
            }
            
            trafficSimulator.setTiming(currentIntersectionId, nsTime, ewTime);
            
            alert('Manual override applied successfully!');
            renderIntersectionDetail(currentIntersectionId);
        });
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            if (enableManual) enableManual.checked = false;
            if (manualControls) manualControls.style.display = 'none';
        });
    }
    
    if (emergencyBtn) {
        emergencyBtn.addEventListener('click', () => {
            if (!currentIntersectionId) return;
            const route = prompt('Enter emergency route (ns or ew):', 'ew');
            if (route === 'ns' || route === 'ew') {
                trafficSimulator.activateEmergencyMode(currentIntersectionId, route, 90);
                alert('Emergency mode activated!');
                renderIntersectionDetail(currentIntersectionId);
            }
        });
    }
}

function updateAIFeedback() {
    if (!currentIntersectionId) return;
    
    const nsTime = parseInt(document.getElementById('ns-duration')?.value || 45);
    const ewTime = parseInt(document.getElementById('ew-duration')?.value || 30);
    const feedback = aiEngine.getFeedbackForManualControl(currentIntersectionId, nsTime, ewTime);
    
    const feedbackElement = document.getElementById('ai-feedback');
    if (feedbackElement && feedback) {
        feedbackElement.className = `ai-feedback ${feedback.type}`;
        feedbackElement.textContent = feedback.message;
    }
}

function setupViewToggles() {
    const toggles = document.querySelectorAll('.view-toggle');
    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const view = toggle.getAttribute('data-view');
            
            toggles.forEach(t => t.classList.remove('active'));
            toggle.classList.add('active');
            
            document.querySelectorAll('.visualization-content').forEach(v => v.classList.remove('active'));
            
            if (view === 'schematic') {
                document.getElementById('schematic-view').classList.add('active');
                intersectionView.setView('schematic');
            } else {
                document.getElementById('camera-view').classList.add('active');
                intersectionView.setView('camera');
            }
            
            if (currentIntersectionId && intersectionView) {
                const intersection = trafficSimulator.getIntersection(currentIntersectionId);
                if (intersection) {
                    intersectionView.update(intersection);
                }
            }
        });
    });
}

function renderAnalytics() {
    // Render top performing intersections
    const topIntersectionsList = document.getElementById('top-intersections');
    if (topIntersectionsList) {
        const intersections = trafficSimulator.getAllIntersections();
        
        // Calculate performance scores (lower wait time = better)
        const scored = intersections.map(int => {
            const avgWait = (int.waitTimes.ns + int.waitTimes.ew) / 2;
            const totalVehicles = Math.round(int.vehicles.north + int.vehicles.south + 
                                 int.vehicles.east + int.vehicles.west);
            return {
                ...int,
                score: avgWait + (totalVehicles * 0.5) // Lower is better
            };
        }).sort((a, b) => a.score - b.score).slice(0, 5);
        
        topIntersectionsList.innerHTML = '';
        if (scored.length === 0) {
            topIntersectionsList.innerHTML = '<p style="color: var(--gov-text-secondary); text-align: center; padding: 1rem;">No data available</p>';
        } else {
            scored.forEach((int, index) => {
                const avgWait = Math.floor((int.waitTimes.ns + int.waitTimes.ew) / 2);
                const status = trafficSimulator.getIntersectionStatus(int);
                const statusIcon = status === 'normal' ? '🟢' : status === 'moderate' ? '🟡' : '🔴';
                const totalVehicles = Math.round(int.vehicles.north + int.vehicles.south + int.vehicles.east + int.vehicles.west);
                
                const item = document.createElement('div');
                item.className = 'performance-item';
                item.innerHTML = `
                    <div class="performance-rank">#${index + 1}</div>
                    <div class="performance-info">
                        <div class="performance-name">${statusIcon} ${int.name.split(' - ')[1] || int.name}</div>
                        <div class="performance-metrics">
                            <span>Wait: ${avgWait}s</span>
                            <span>•</span>
                            <span>Vehicles: ${totalVehicles}</span>
                        </div>
                    </div>
                `;
                topIntersectionsList.appendChild(item);
            });
        }
    }
    
    // Update other analytics metrics
    const intersections = trafficSimulator.getAllIntersections();
    const totalWaitTimes = intersections.reduce((sum, int) => 
        sum + (int.waitTimes.ns + int.waitTimes.ew) / 2, 0);
    const avgWaitTime = Math.floor(totalWaitTimes / intersections.length);
    
    const avgWaitElement = document.getElementById('avg-wait-time');
    if (avgWaitElement) {
        avgWaitElement.textContent = `${avgWaitTime}s`;
    }
    
    // Calculate total interventions (simulated)
    const totalInterventions = document.getElementById('total-interventions');
    if (totalInterventions) {
        // Simulate intervention count based on time
        const hour = new Date().getHours();
        const baseInterventions = hour >= 7 && hour < 10 ? 25 : hour >= 17 && hour < 20 ? 28 : 15;
        totalInterventions.textContent = baseInterventions + Math.floor(Math.random() * 5);
    }
}

function startUpdateLoop() {
    updateInterval = setInterval(() => {
        if (currentView === 'overview') {
            renderOverview();
        } else if (currentView === 'intersection' && currentIntersectionId) {
            renderIntersectionDetail(currentIntersectionId);
        } else if (currentView === 'analytics') {
            renderAnalytics();
        }
    }, 2000); // Update every 2 seconds
}

function setupSettings() {
    const saveBtn = document.getElementById('save-settings');
    const resetBtn = document.getElementById('reset-settings');
    
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            // Save settings (in real app, would persist to backend)
            alert('Settings saved successfully!');
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (confirm('Reset all settings to defaults?')) {
                document.getElementById('ai-auto-mode').checked = true;
                document.getElementById('ai-emergency-auto').checked = true;
                document.getElementById('ai-confidence').value = '50';
                document.getElementById('update-frequency').value = '2';
                document.getElementById('threshold-moderate').value = '60';
                document.getElementById('threshold-high').value = '90';
                document.getElementById('show-camera-view').checked = true;
                document.getElementById('show-ai-badges').checked = true;
                document.getElementById('default-view').value = 'schematic';
                alert('Settings reset to defaults.');
            }
        });
    }
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (updateInterval) clearInterval(updateInterval);
    if (emergencyCountdown) clearInterval(emergencyCountdown);
    trafficSimulator.stop();
});

