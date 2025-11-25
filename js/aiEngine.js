// AI Engine - Mock AI suggestion system

class AIEngine {
    constructor(trafficSimulator) {
        this.trafficSimulator = trafficSimulator;
        this.suggestions = [];
        this.emergencyDetected = false;
        this.lastEmergencyCheck = Date.now();
    }

    analyzeIntersection(intersection) {
        const suggestions = [];
        
        // Calculate traffic imbalance
        const nsVehicles = Math.round(intersection.vehicles.north + intersection.vehicles.south);
        const ewVehicles = Math.round(intersection.vehicles.east + intersection.vehicles.west);
        const totalVehicles = nsVehicles + ewVehicles;
        
        // Always generate at least one suggestion for demonstration
        let hasSuggestions = false;
        
        // Suggestion 1: Traffic imbalance (more lenient threshold)
        if (totalVehicles > 10) {
            const ratio = Math.max(nsVehicles, ewVehicles) / Math.max(Math.min(nsVehicles, ewVehicles), 1);
            
            if (ratio > 1.8) {
                const direction = nsVehicles > ewVehicles ? 'N-S' : 'E-W';
                const currentTime = direction === 'N-S' ? intersection.nsGreenTime : intersection.ewGreenTime;
                const suggestedTime = Math.min(90, Math.max(30, Math.floor(currentTime * 1.3)));
                const timeIncrease = suggestedTime - currentTime;
                const confidence = Math.min(95, 65 + Math.min((ratio - 1.8) * 15, 30));
                
                if (timeIncrease > 5) {
                    suggestions.push({
                        id: `timing-${intersection.id}-${Date.now()}`,
                        type: 'timing',
                        priority: ratio > 2.5 ? 'high' : 'medium',
                        title: `Extend ${direction} green time by ${timeIncrease} seconds`,
                        reason: `Traffic imbalance detected: ${direction} has ${Math.max(nsVehicles, ewVehicles)} vehicles vs ${Math.min(nsVehicles, ewVehicles)} in opposite direction (${ratio.toFixed(1)}x difference)`,
                        impact: `Expected to reduce ${direction} average wait time by approximately ${Math.floor(timeIncrease * 0.6)}%`,
                        confidence: Math.round(confidence),
                        action: {
                            type: 'adjust_timing',
                            direction: direction.toLowerCase().replace('-', ''),
                            duration: suggestedTime
                        }
                    });
                    hasSuggestions = true;
                }
            }
        }

        // Suggestion 2: Peak hour pattern (more lenient)
        const hour = new Date().getHours();
        const isWeekday = new Date().getDay() >= 1 && new Date().getDay() <= 5;
        const isPeakHour = isWeekday && ((hour >= 7 && hour < 10) || (hour >= 17 && hour < 20));
        
        if (isPeakHour && totalVehicles > 40) {
            const suggestedCycle = 90;
            const currentCycle = intersection.cycleTime;
            
            if (suggestedCycle > currentCycle) {
                suggestions.push({
                    id: `peak-${intersection.id}-${Date.now()}`,
                    type: 'peak_hour',
                    priority: 'medium',
                    title: 'Peak hour pattern detected - adjust cycle time',
                    reason: `Traffic volume ${Math.floor((totalVehicles / 30) * 100)}% above average for this time period. Peak hour traffic requires longer cycle times.`,
                    impact: 'Better flow distribution during peak hours, reduces overall congestion',
                    confidence: 75,
                    action: {
                        type: 'adjust_cycle',
                        cycleTime: suggestedCycle
                    }
                });
                hasSuggestions = true;
            }
        }

        // Suggestion 3: High congestion alert (more lenient)
        const avgWaitTime = (intersection.waitTimes.ns + intersection.waitTimes.ew) / 2;
        if (avgWaitTime > 70) {
            suggestions.push({
                id: `congestion-${intersection.id}-${Date.now()}`,
                type: 'congestion',
                priority: avgWaitTime > 100 ? 'high' : 'medium',
                title: avgWaitTime > 100 ? 'High congestion detected' : 'Moderate congestion alert',
                reason: `Average wait time is ${Math.floor(avgWaitTime)}s (normal: 45s). Queue lengths: N-S ${intersection.queueLengths.ns}m, E-W ${intersection.queueLengths.ew}m. Traffic is building up faster than it's clearing.`,
                impact: avgWaitTime > 100 ? 'Immediate action needed to prevent gridlock' : 'Proactive adjustment recommended to prevent further congestion',
                confidence: Math.min(90, 70 + Math.floor((avgWaitTime - 70) / 2)),
                action: {
                    type: 'congestion_response',
                    intersectionId: intersection.id
                }
            });
            hasSuggestions = true;
        }

        // Suggestion 4: Optimization opportunity (more lenient)
        if (totalVehicles > 15 && totalVehicles < 100) {
            const optimalNs = Math.floor((nsVehicles / Math.max(totalVehicles, 1)) * 60);
            const optimalEw = 60 - optimalNs;
            
            if (Math.abs(intersection.nsGreenTime - optimalNs) > 8) {
                suggestions.push({
                    id: `optimize-${intersection.id}-${Date.now()}`,
                    type: 'optimization',
                    priority: 'low',
                    title: 'Timing optimization opportunity',
                    reason: `Current timing (N-S: ${intersection.nsGreenTime}s, E-W: ${intersection.ewGreenTime}s) can be better balanced. Optimal distribution: N-S ${optimalNs}s, E-W ${optimalEw}s based on current vehicle counts.`,
                    impact: 'Minor improvement in overall flow efficiency and reduced average wait times',
                    confidence: 68,
                    action: {
                        type: 'optimize_timing',
                        nsTime: optimalNs,
                        ewTime: optimalEw
                    }
                });
                hasSuggestions = true;
            }
        }

        // Suggestion 5: Always show at least one general recommendation if no others
        if (!hasSuggestions && totalVehicles > 5) {
            const direction = nsVehicles > ewVehicles ? 'N-S' : 'E-W';
            const currentPhase = intersection.currentPhase;
            const isOptimal = (currentPhase === 'ns' && nsVehicles > ewVehicles) || (currentPhase === 'ew' && ewVehicles > nsVehicles);
            
            if (!isOptimal) {
                suggestions.push({
                    id: `general-${intersection.id}-${Date.now()}`,
                    type: 'general',
                    priority: 'low',
                    title: `Monitor ${direction} traffic flow`,
                    reason: `${direction} direction has ${Math.max(nsVehicles, ewVehicles)} vehicles. Current signal phase may not be optimal for current traffic distribution.`,
                    impact: 'Monitoring recommended to ensure efficient traffic flow',
                    confidence: 55,
                    action: {
                        type: 'monitor',
                        direction: direction.toLowerCase().replace('-', '')
                    }
                });
            } else {
                suggestions.push({
                    id: `status-${intersection.id}-${Date.now()}`,
                    type: 'status',
                    priority: 'low',
                    title: 'Traffic flow is well-balanced',
                    reason: `Current signal timing appears appropriate for traffic distribution. N-S: ${nsVehicles} vehicles, E-W: ${ewVehicles} vehicles.`,
                    impact: 'No immediate action required. Continue monitoring.',
                    confidence: 72,
                    action: {
                        type: 'monitor',
                        direction: 'all'
                    }
                });
            }
        }

        return suggestions;
    }

    checkForEmergency(intersection) {
        // Reset emergency flag after 2 minutes (more frequent resets for testing)
        if (this.emergencyDetected && Date.now() - this.lastEmergencyCheck > 120000) {
            this.emergencyDetected = false;
        }
        
        // Simulate random emergency vehicle detection (15% chance per check for better visibility)
        // This ensures alerts appear more frequently for demonstration
        if (Math.random() < 0.15 && !this.emergencyDetected) {
            this.emergencyDetected = true;
            this.lastEmergencyCheck = Date.now();
            
            // Random route
            const routes = ['ew', 'ns'];
            const route = routes[Math.floor(Math.random() * routes.length)];
            const routeName = route === 'ew' ? 'East to West' : 'North to South';
            
            return {
                id: `emergency-${intersection.id}-${Date.now()}`,
                type: 'emergency',
                priority: 'emergency',
                title: 'Emergency vehicle approaching',
                vehicleType: ['Ambulance', 'Fire Truck', 'Police'][Math.floor(Math.random() * 3)],
                distance: Math.floor(300 + Math.random() * 400), // 300-700m
                route: route,
                routeName: routeName,
                eta: Math.floor(90 + Math.random() * 60), // 90-150 seconds
                action: {
                    type: 'emergency_route',
                    route: route,
                    duration: 90
                }
            };
        }
        
        return null;
    }

    generateSuggestions(intersectionId = null) {
        this.suggestions = [];
        
        if (intersectionId) {
            // Generate suggestions for specific intersection
            const intersection = this.trafficSimulator.getIntersection(intersectionId);
            if (intersection) {
                const intersectionSuggestions = this.analyzeIntersection(intersection);
                this.suggestions.push(...intersectionSuggestions);
                
                // Check for emergency
                const emergency = this.checkForEmergency(intersection);
                if (emergency) {
                    this.suggestions.unshift(emergency); // Add to beginning
                }
            }
        } else {
            // Generate suggestions for all intersections
            this.trafficSimulator.getAllIntersections().forEach(intersection => {
                const intersectionSuggestions = this.analyzeIntersection(intersection);
                this.suggestions.push(...intersectionSuggestions);
                
                // Check for emergency (only once)
                if (!this.emergencyDetected) {
                    const emergency = this.checkForEmergency(intersection);
                    if (emergency) {
                        this.suggestions.unshift(emergency);
                    }
                }
            });
        }

        // Sort by priority
        const priorityOrder = { 'emergency': 0, 'high': 1, 'medium': 2, 'low': 3 };
        this.suggestions.sort((a, b) => {
            return (priorityOrder[a.priority] || 99) - (priorityOrder[b.priority] || 99);
        });

        return this.suggestions;
    }

    getSuggestions(intersectionId = null) {
        // Always regenerate to get fresh suggestions
        return this.generateSuggestions(intersectionId);
    }

    applySuggestion(suggestion, intersectionId) {
        const intersection = this.trafficSimulator.getIntersection(intersectionId);
        if (!intersection) return false;

        const action = suggestion.action;
        
        switch (action.type) {
            case 'adjust_timing':
                if (action.direction === 'ns') {
                    this.trafficSimulator.setTiming(intersectionId, action.duration, intersection.ewGreenTime);
                } else {
                    this.trafficSimulator.setTiming(intersectionId, intersection.nsGreenTime, action.duration);
                }
                return true;
                
            case 'adjust_cycle':
                // Adjust cycle time proportionally
                const ratio = action.cycleTime / intersection.cycleTime;
                const newNs = Math.floor(intersection.nsGreenTime * ratio);
                const newEw = Math.floor(intersection.ewGreenTime * ratio);
                this.trafficSimulator.setTiming(intersectionId, newNs, newEw);
                return true;
                
            case 'emergency_route':
                this.trafficSimulator.activateEmergencyMode(intersectionId, action.route, action.duration);
                return true;
                
            case 'optimize_timing':
                this.trafficSimulator.setTiming(intersectionId, action.nsTime, action.ewTime);
                return true;
                
            case 'congestion_response':
                // For congestion, extend the direction with more traffic
                const nsVehicles = intersection.vehicles.north + intersection.vehicles.south;
                const ewVehicles = intersection.vehicles.east + intersection.vehicles.west;
                if (nsVehicles > ewVehicles) {
                    this.trafficSimulator.setTiming(intersectionId, Math.min(90, intersection.nsGreenTime + 20), intersection.ewGreenTime);
                } else {
                    this.trafficSimulator.setTiming(intersectionId, intersection.nsGreenTime, Math.min(90, intersection.ewGreenTime + 20));
                }
                return true;
                
            case 'monitor':
                // Monitor action - just acknowledge, no change
                return true;
                
            default:
                return false;
        }
    }

    getFeedbackForManualControl(intersectionId, nsTime, ewTime) {
        const intersection = this.trafficSimulator.getIntersection(intersectionId);
        if (!intersection) return null;

        const nsVehicles = intersection.vehicles.north + intersection.vehicles.south;
        const ewVehicles = intersection.vehicles.east + intersection.vehicles.west;
        const totalVehicles = nsVehicles + ewVehicles;
        
        const optimalNs = totalVehicles > 0 ? Math.floor((nsVehicles / totalVehicles) * 60) : 30;
        const optimalEw = 60 - optimalNs;
        
        const nsDiff = Math.abs(nsTime - optimalNs);
        const ewDiff = Math.abs(ewTime - optimalEw);
        
        if (nsDiff <= 5 && ewDiff <= 5) {
            return {
                type: 'success',
                message: `✅ Your settings are optimal for current traffic (Recommended: ${optimalNs}s N-S, ${optimalEw}s E-W)`
            };
        } else if (nsDiff <= 10 && ewDiff <= 10) {
            return {
                type: 'warning',
                message: `⚠️ Recommended: ${optimalNs}s for N-S, ${optimalEw}s for E-W (current traffic volume)`
            };
        } else {
            return {
                type: 'warning',
                message: `⚠️ Recommended: ${optimalNs}s for N-S, ${optimalEw}s for E-W. Your current settings may not be optimal.`
            };
        }
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AIEngine;
}

