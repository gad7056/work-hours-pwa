class WorkHoursCalculator {
    constructor() {
        this.days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        this.workData = {};
        this.holidayHours = 0;
        this.init();
    }

    init() {
        this.createDayCards();
        this.bindEvents();
        this.loadFromStorage();
        this.updateDisplay();
    }

    createDayCards() {
        const container = document.querySelector('.days-container');
        container.innerHTML = '';

        this.days.forEach(day => {
            const dayCard = document.createElement('div');
            dayCard.className = 'day-card';
            dayCard.innerHTML = `
                <div class="day-header">
                    <span class="day-name">${day}</span>
                    <span class="day-hours" id="${day.toLowerCase()}-hours">0h</span>
                </div>
                <div class="time-inputs">
                    <div class="time-group">
                        <label for="${day.toLowerCase()}-start">Start Time</label>
                        <input type="time" 
                               id="${day.toLowerCase()}-start" 
                               class="time-input" 
                               data-day="${day}"
                               data-type="start">
                    </div>
                    <div class="time-group">
                        <label for="${day.toLowerCase()}-end">End Time</label>
                        <input type="time" 
                               id="${day.toLowerCase()}-end" 
                               class="time-input" 
                               data-day="${day}"
                               data-type="end">
                    </div>
                </div>
                <div class="lunch-checkbox">
                    <input type="checkbox" 
                           id="${day.toLowerCase()}-lunch" 
                           data-day="${day}">
                    <label for="${day.toLowerCase()}-lunch">Deduct 30 min lunch</label>
                </div>
            `;
            container.appendChild(dayCard);
        });
    }

    bindEvents() {
        // Bind time input events with backspace navigation
        document.querySelectorAll('.time-input').forEach(input => {
            input.addEventListener('change', () => this.handleTimeChange(input));
            input.addEventListener('input', () => this.handleTimeChange(input));
            input.addEventListener('keydown', (e) => this.handleTimeInputKeydown(e, input));
        });

        // Bind lunch checkbox events
        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', () => this.handleLunchChange(checkbox));
        });

        // Bind holiday hours input
        document.getElementById('holidayHours').addEventListener('input', (e) => {
            this.holidayHours = parseFloat(e.target.value) || 0;
            this.calculateHours();
            this.saveToStorage();
        });

        // Bind button events
        document.getElementById('resetBtn').addEventListener('click', () => this.resetAll());
    }

    handleTimeChange(input) {
        const day = input.dataset.day;
        const type = input.dataset.type;
        
        if (!this.workData[day]) {
            this.workData[day] = { start: '', end: '', lunch: false };
        }
        
        this.workData[day][type] = input.value;
        this.updateDayHours(day);
        this.calculateHours();
        this.saveToStorage();
    }

    handleLunchChange(checkbox) {
        const day = checkbox.dataset.day;
        
        if (!this.workData[day]) {
            this.workData[day] = { start: '', end: '', lunch: false };
        }
        
        this.workData[day].lunch = checkbox.checked;
        this.updateDayHours(day);
        this.calculateHours();
        this.saveToStorage();
    }

    handleTimeInputKeydown(e, input) {
        if (e.key === 'Backspace') {
            const currentValue = input.value;
            const cursorPosition = input.selectionStart;
            
            // If cursor is at the beginning and there's content, move to previous input
            if (cursorPosition === 0 && currentValue.length > 0) {
                e.preventDefault();
                this.moveToPreviousInput(input);
            }
            // If cursor is at the beginning and no content, move to previous input
            else if (cursorPosition === 0 && currentValue.length === 0) {
                e.preventDefault();
                this.moveToPreviousInput(input);
            }
        }
    }

    moveToPreviousInput(currentInput) {
        const allTimeInputs = Array.from(document.querySelectorAll('.time-input'));
        const currentIndex = allTimeInputs.indexOf(currentInput);
        
        if (currentIndex > 0) {
            const previousInput = allTimeInputs[currentIndex - 1];
            previousInput.focus();
            previousInput.setSelectionRange(previousInput.value.length, previousInput.value.length);
        }
    }

    updateDayHours(day) {
        const dayData = this.workData[day];
        const hoursElement = document.getElementById(`${day.toLowerCase()}-hours`);
        
        if (dayData.start && dayData.end) {
            const hours = this.calculateDayHours(dayData.start, dayData.end, dayData.lunch);
            hoursElement.textContent = `${hours.toFixed(2)}h`;
            hoursElement.className = 'day-hours';
        } else {
            hoursElement.textContent = '0h';
            hoursElement.className = 'day-hours';
        }
    }

    calculateDayHours(startTime, endTime, lunchDeduct) {
        const start = this.timeToMinutes(startTime);
        const end = this.timeToMinutes(endTime);
        
        if (end <= start) {
            // Handle overnight shifts (end time is next day)
            end += 24 * 60;
        }
        
        let hours = (end - start) / 60;
        
        if (lunchDeduct) {
            hours -= 0.5; // Deduct 30 minutes
        }
        
        return Math.max(0, hours);
    }

    timeToMinutes(timeString) {
        const [hours, minutes] = timeString.split(':').map(Number);
        return hours * 60 + minutes;
    }

    calculateHours() {
        let totalHours = 0;
        
        this.days.forEach(day => {
            const dayData = this.workData[day];
            if (dayData && dayData.start && dayData.end) {
                totalHours += this.calculateDayHours(dayData.start, dayData.end, dayData.lunch);
            }
        });

        // Add holiday hours
        totalHours += this.holidayHours;

        // Round to nearest whole hour
        const roundedHours = Math.round(totalHours);
        
        // Calculate PTO required (hours under 40)
        const ptoRequired = Math.max(0, 40 - roundedHours);

        this.updateResults(totalHours, roundedHours, ptoRequired);
        this.saveToStorage();
    }

    updateResults(totalHours, roundedHours, ptoRequired) {
        document.getElementById('totalHours').textContent = totalHours.toFixed(2);
        document.getElementById('roundedHours').textContent = roundedHours;
        document.getElementById('ptoRequired').textContent = ptoRequired.toFixed(1);
    }

    updateDisplay() {
        this.days.forEach(day => {
            const dayData = this.workData[day];
            if (dayData) {
                // Update time inputs
                if (dayData.start) {
                    document.getElementById(`${day.toLowerCase()}-start`).value = dayData.start;
                }
                if (dayData.end) {
                    document.getElementById(`${day.toLowerCase()}-end`).value = dayData.end;
                }
                
                // Update lunch checkbox
                document.getElementById(`${day.toLowerCase()}-lunch`).checked = dayData.lunch;
                
                // Update day hours display
                this.updateDayHours(day);
            }
        });
        
        // Update holiday hours
        document.getElementById('holidayHours').value = this.holidayHours;
        
        // Recalculate totals
        this.calculateHours();
    }

    resetAll() {
        this.workData = {};
        this.holidayHours = 0;
        this.days.forEach(day => {
            document.getElementById(`${day.toLowerCase()}-start`).value = '';
            document.getElementById(`${day.toLowerCase()}-end`).value = '';
            document.getElementById(`${day.toLowerCase()}-lunch`).checked = false;
        });
        document.getElementById('holidayHours').value = '';
        this.updateDisplay();
        this.saveToStorage();
    }

    saveToStorage() {
        try {
            const dataToSave = {
                workData: this.workData,
                holidayHours: this.holidayHours
            };
            localStorage.setItem('workHoursData', JSON.stringify(dataToSave));
        } catch (error) {
            console.warn('Could not save to localStorage:', error);
        }
    }

    loadFromStorage() {
        try {
            const saved = localStorage.getItem('workHoursData');
            if (saved) {
                const data = JSON.parse(saved);
                this.workData = data.workData || {};
                this.holidayHours = data.holidayHours || 0;
            }
        } catch (error) {
            console.warn('Could not load from localStorage:', error);
            this.workData = {};
            this.holidayHours = 0;
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WorkHoursCalculator();
});

// Register service worker for PWA functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Add to home screen prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // Show install prompt if desired
    // You can add a custom install button here
});

// Handle app installed
window.addEventListener('appinstalled', () => {
    console.log('PWA was installed');
    deferredPrompt = null;
}); 