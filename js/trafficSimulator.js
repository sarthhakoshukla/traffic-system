// Traffic Simulator - Generates realistic traffic data

class TrafficSimulator {
    constructor() {
        this.intersections = [];
        this.updateInterval = null;
        this.peakHourMultiplier = 1.0;
        this.timeOfDay = new Date().getHours();
        this.dayOfWeek = new Date().getDay(); // 0 = Sunday, 1 = Monday, etc.
        
        this.initializeIntersections();
        this.calculatePeakHourMultiplier();
    }

    initializeIntersections() {
        // Initialize 12 intersections with real Delhi intersection names
        const intersectionNames = [
            'ITO Intersection - Bahadur Shah Zafar Marg & Tilak Marg',
            'Connaught Place - Outer Circle & Radial Road 1',
            'India Gate - Rajpath & C-Hexagon',
            'AIIMS Junction - Ring Road & Aurobindo Marg',
            'Dhaula Kuan - Ring Road & NH-8',
            'Ashram Chowk - Ring Road & Mathura Road',
            'Rajouri Garden - Ring Road & Najafgarh Road',
            'Lajpat Nagar - Ring Road & Lala Lajpat Rai Marg',
            'Pragati Maidan - Ring Road & Bhairon Marg',
            'Moolchand - Ring Road & Lala Lajpat Rai Marg',
            'Munirka - Ring Road & Outer Ring Road',
            'Mayur Vihar - Noida Link Road & NH-24'
        ];

        this.intersections = intersectionNames.map((name, index) => ({
            id: `intersection-${index + 1}`,
            name: name,
            currentPhase: index % 2 === 0 ? 'ns' : 'ew', // Alternate starting phases
            phaseTimeRemaining: 30,
            cycleTime: 60,
            nsGreenTime: 30,
            ewGreenTime: 30,
            vehicles: {
                north: this.randomVehicleCount(),
                south: this.randomVehicleCount(),
                east: this.randomVehicleCount(),
                west: this.randomVehicleCount()
            },
            queueLengths: {
                ns: this.randomQueueLength(),
                ew: this.randomQueueLength()
            },
            waitTimes: {
                ns: this.randomWaitTime(),
                ew: this.randomWaitTime()
            },
            isEmergencyMode: false,
            emergencyTimeRemaining: 0,
            lastUpdate: Date.now()
        }));
    }

    calculatePeakHourMultiplier() {
        const hour = new Date().getHours();
        const isWeekday = this.dayOfWeek >= 1 && this.dayOfWeek <= 5;
        
        // Peak hours: 7:30-10:00 AM and 5:00-8:00 PM on weekdays
        if (isWeekday) {
            if ((hour >= 7 && hour < 10) || (hour >= 17 && hour < 20)) {
                this.peakHourMultiplier = 1.4 + Math.random() * 0.3; // 1.4-1.7x
            } else if (hour >= 10 && hour < 12) {
                this.peakHourMultiplier = 1.1 + Math.random() * 0.2; // 1.1-1.3x
            } else {
                this.peakHourMultiplier = 0.6 + Math.random() * 0.3; // 0.6-0.9x
            }
        } else {
            // Weekends have lower traffic
            this.peakHourMultiplier = 0.5 + Math.random() * 0.4; // 0.5-0.9x
        }
    }

    randomVehicleCount() {
        const base = 10 + Math.random() * 30; // 10-40 base
        return Math.floor(base * this.peakHourMultiplier);
    }

    randomQueueLength() {
        const base = 30 + Math.random() * 50; // 30-80m base
        return Math.floor(base * this.peakHourMultiplier);
    }

    randomWaitTime() {
        const base = 20 + Math.random() * 40; // 20-60s base
        return Math.floor(base * this.peakHourMultiplier);
    }

    update() {
        this.calculatePeakHourMultiplier();
        
        this.intersections.forEach(intersection => {
            // Update phase timing
            intersection.phaseTimeRemaining -= 1;
            
            if (intersection.phaseTimeRemaining <= 0) {
                // Switch phase
                if (intersection.currentPhase === 'ns') {
                    intersection.currentPhase = 'ew';
                    intersection.phaseTimeRemaining = intersection.ewGreenTime;
                } else {
                    intersection.currentPhase = 'ns';
                    intersection.phaseTimeRemaining = intersection.nsGreenTime;
                }
            }

            // Update vehicle counts (simulate traffic flow)
            if (intersection.currentPhase === 'ns') {
                // N-S is green, vehicles are moving
                intersection.vehicles.north = Math.max(0, intersection.vehicles.north - 2 + Math.random() * 3);
                intersection.vehicles.south = Math.max(0, intersection.vehicles.south - 2 + Math.random() * 3);
                // E-W is red, vehicles are accumulating
                intersection.vehicles.east = Math.min(100, intersection.vehicles.east + Math.random() * 2);
                intersection.vehicles.west = Math.min(100, intersection.vehicles.west + Math.random() * 2);
            } else {
                // E-W is green
                intersection.vehicles.east = Math.max(0, intersection.vehicles.east - 2 + Math.random() * 3);
                intersection.vehicles.west = Math.max(0, intersection.vehicles.west - 2 + Math.random() * 3);
                // N-S is red, vehicles are accumulating
                intersection.vehicles.north = Math.min(100, intersection.vehicles.north + Math.random() * 2);
                intersection.vehicles.south = Math.min(100, intersection.vehicles.south + Math.random() * 2);
            }

            // Add some randomness to simulate new vehicles arriving
            const directions = ['north', 'south', 'east', 'west'];
            directions.forEach(dir => {
                if (Math.random() > 0.7) {
                    intersection.vehicles[dir] = Math.min(100, intersection.vehicles[dir] + Math.random() * 3);
                }
            });

            // Update queue lengths based on vehicle counts
            intersection.queueLengths.ns = Math.floor(
                (intersection.vehicles.north + intersection.vehicles.south) * 2.5
            );
            intersection.queueLengths.ew = Math.floor(
                (intersection.vehicles.east + intersection.vehicles.west) * 2.5
            );

            // Update wait times based on queue and phase
            if (intersection.currentPhase === 'ns') {
                intersection.waitTimes.ns = Math.max(0, intersection.waitTimes.ns - 2);
                intersection.waitTimes.ew = Math.min(180, intersection.waitTimes.ew + 1);
            } else {
                intersection.waitTimes.ew = Math.max(0, intersection.waitTimes.ew - 2);
                intersection.waitTimes.ns = Math.min(180, intersection.waitTimes.ns + 1);
            }

            // Emergency mode countdown
            if (intersection.isEmergencyMode) {
                intersection.emergencyTimeRemaining -= 1;
                if (intersection.emergencyTimeRemaining <= 0) {
                    intersection.isEmergencyMode = false;
                }
            }

            intersection.lastUpdate = Date.now();
        });
    }

    getIntersection(id) {
        return this.intersections.find(i => i.id === id);
    }

    getAllIntersections() {
        return this.intersections;
    }

    getIntersectionStatus(intersection) {
        const totalVehicles = intersection.vehicles.north + intersection.vehicles.south + 
                             intersection.vehicles.east + intersection.vehicles.west;
        const avgWaitTime = (intersection.waitTimes.ns + intersection.waitTimes.ew) / 2;

        if (avgWaitTime > 90 || totalVehicles > 150) {
            return 'high';
        } else if (avgWaitTime > 60 || totalVehicles > 100) {
            return 'moderate';
        } else {
            return 'normal';
        }
    }

    start() {
        // Update every second
        this.updateInterval = setInterval(() => {
            this.update();
        }, 1000);
        
        // Initial update
        this.update();
    }

    stop() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
    }

    // Manual override methods
    setPhase(intersectionId, phase) {
        const intersection = this.getIntersection(intersectionId);
        if (intersection) {
            intersection.currentPhase = phase;
            if (phase === 'ns') {
                intersection.phaseTimeRemaining = intersection.nsGreenTime;
            } else if (phase === 'ew') {
                intersection.phaseTimeRemaining = intersection.ewGreenTime;
            } else if (phase === 'all-red') {
                intersection.phaseTimeRemaining = 5;
            }
        }
    }

    setTiming(intersectionId, nsTime, ewTime) {
        const intersection = this.getIntersection(intersectionId);
        if (intersection) {
            intersection.nsGreenTime = nsTime;
            intersection.ewGreenTime = ewTime;
            intersection.cycleTime = nsTime + ewTime + 10; // 10s for yellow/red transitions
        }
    }

    activateEmergencyMode(intersectionId, route, duration = 90) {
        const intersection = this.getIntersection(intersectionId);
        if (intersection) {
            intersection.isEmergencyMode = true;
            intersection.emergencyTimeRemaining = duration;
            
            // Set phase based on route
            if (route === 'ew') {
                intersection.currentPhase = 'ew';
                intersection.phaseTimeRemaining = duration;
                intersection.ewGreenTime = duration;
            } else if (route === 'ns') {
                intersection.currentPhase = 'ns';
                intersection.phaseTimeRemaining = duration;
                intersection.nsGreenTime = duration;
            }
        }
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TrafficSimulator;
}

