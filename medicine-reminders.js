// Medicine Reminders JavaScript

// Sample data structure for medications
let medications = [];

// Initialize when the page loads
document.addEventListener('DOMContentLoaded', function() {
    loadMedications();
    updateTodaySchedule();
    setupNotifications();
});

// Load saved medications
function loadMedications() {
    // In a real application, this would load from a database or localStorage
    medications = [{
            id: 1,
            name: "Blood Pressure Medicine",
            dosage: "1 tablet",
            frequency: "daily",
            time: "09:00",
            notes: "Take with water before breakfast"
        },
        {
            id: 2,
            name: "Vitamin D",
            dosage: "1 capsule",
            frequency: "daily",
            time: "14:00",
            notes: "Take with meal"
        }
    ];

    displayMedications();
}

// Display medications in the grid
function displayMedications() {
    const medicationsList = document.getElementById('medicationsList');
    if (!medicationsList) return;

    medicationsList.innerHTML = medications.map(med => `
        <div class="medication-card">
            <div class="medication-info">
                <h3>${med.name}</h3>
                <p><strong>Dosage:</strong> ${med.dosage}</p>
                <p><strong>Time:</strong> ${formatTime(med.time)}</p>
                <p><strong>Frequency:</strong> ${med.frequency}</p>
                <p class="notes">${med.notes}</p>
            </div>
            <div class="medication-actions">
                <button class="btn btn-outline" onclick="editMedication(${med.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-outline" onclick="deleteMedication(${med.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `).join('');
}

// Update today's schedule
function updateTodaySchedule() {
    const schedule = document.getElementById('todaySchedule');
    if (!schedule) return;

    const sortedMeds = [...medications].sort((a, b) => a.time.localeCompare(b.time));

    schedule.innerHTML = sortedMeds.map(med => `
        <div class="schedule-item ${isTimePass(med.time) ? 'passed' : ''}">
            <div class="schedule-time">${formatTime(med.time)}</div>
            <div class="schedule-details">
                <h4>${med.name}</h4>
                <p>${med.dosage}</p>
            </div>
            <div class="schedule-status">
                <button class="btn btn-small" onclick="markTaken(${med.id})">
                    <i class="fas fa-check"></i> Mark as Taken
                </button>
            </div>
        </div>
    `).join('');
}

// Show add reminder form
function showAddReminderForm() {
    const modal = document.getElementById('reminderModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

// Close modal
function closeModal() {
    const modal = document.getElementById('reminderModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Save reminder
function saveReminder(event) {
    event.preventDefault();

    const name = document.getElementById('medicationName').value;
    const dosage = document.getElementById('dosage').value;
    const frequency = document.getElementById('frequency').value;
    const time = document.getElementById('time').value;
    const notes = document.getElementById('notes').value;

    const newMedication = {
        id: medications.length + 1,
        name,
        dosage,
        frequency,
        time,
        notes
    };

    medications.push(newMedication);
    displayMedications();
    updateTodaySchedule();
    closeModal();

    // Reset form
    event.target.reset();
}

// Format time for display
function formatTime(time) {
    return new Date('2000-01-01T' + time).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Check if time has passed
function isTimePass(time) {
    const now = new Date();
    const [hours, minutes] = time.split(':');
    const medicationTime = new Date();
    medicationTime.setHours(hours, minutes, 0);
    return now > medicationTime;
}

// Mark medication as taken
function markTaken(id) {
    // In a real application, this would update a database
    alert('Medication marked as taken!');
    updateTodaySchedule();
}

// Setup notifications
function setupNotifications() {
    if ('Notification' in window) {
        Notification.requestPermission().then(function(permission) {
            if (permission === 'granted') {
                setupReminderNotifications();
            }
        });
    }
}

// Setup reminder notifications
function setupReminderNotifications() {
    medications.forEach(med => {
        const [hours, minutes] = med.time.split(':');
        const reminderTime = new Date();
        reminderTime.setHours(hours, minutes, 0);

        if (reminderTime > new Date()) {
            setTimeout(() => {
                new Notification('Medicine Reminder', {
                    body: `Time to take ${med.name} - ${med.dosage}`,
                    icon: '/icon.png'
                });
            }, reminderTime - new Date());
        }
    });
}

// Export data
function exportData() {
    const data = JSON.stringify(medications, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'medicine-reminders.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// View report
function viewReport(type) {
    // In a real application, this would generate and display a report
    alert('Report feature coming soon!');
}