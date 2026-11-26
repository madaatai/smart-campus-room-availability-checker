const bookings = [
    { start: "2026-11-27T10:00", end: "2026-11-27T11:00" },
    { start: "2026-11-27T13:00", end: "2026-11-27T14:30" },
    { start: "2026-11-28T09:00", end: "2026-11-28T10:00" }
];

function checkAvailability(startValue, duration, blocked = false) {
    const start = new Date(startValue);

    if (isNaN(start.getTime())) {
        return { available: false, reason: "INVALID_DATE", message: "Enter a valid date." };
    }

    if (start.getTime() <= Date.now()) {
        return { available: false, reason: "PAST_TIME", message: "Start time must be in the future." };
    }

    if (!Number.isFinite(duration) || duration <= 0 || duration > 120) {
        return { available: false, reason: "INVALID_DURATION", message: "Duration must be between 1 and 120 minutes." };
    }

    if (blocked) {
        return { available: false, reason: "ROOM_BLOCKED", message: "Room 101 is blocked." };
    }

    const end = new Date(start.getTime() + duration * 60000);

    const overlap = bookings.some(booking => {
        return start < new Date(booking.end) &&
               end > new Date(booking.start);
    });

    if (overlap) {
        return { available: false, reason: "BOOKING_OVERLAP", message: "Time overlaps an existing booking." };
    }

    return { available: true, reason: "AVAILABLE", message: "Room 101 is available." };
}

// Browser interface
if (typeof document !== "undefined") {
    const form = document.getElementById("bookingForm");
    const startInput = document.getElementById("startTime");
    const durationInput = document.getElementById("duration");
    const result = document.getElementById("result");
    const resultTitle = document.getElementById("resultTitle");
    const resultMessage = document.getElementById("resultMessage");
    const bookingsList = document.getElementById("bookingsList");

    function displayBookings() {
        bookingsList.innerHTML = "";

        bookings.forEach((booking, index) => {
            const item = document.createElement("div");
            item.className = "booking-item";
            item.textContent = `Booking ${index + 1}: ${booking.start} - ${booking.end}`;
            bookingsList.appendChild(item);
        });
    }

    form.addEventListener("submit", event => {
        event.preventDefault();

        const response = checkAvailability(
            startInput.value,
            Number(durationInput.value)
        );

        result.classList.remove("hidden", "available", "unavailable");
        result.classList.add(response.available ? "available" : "unavailable");

        resultTitle.textContent = response.available ? "Available" : "Unavailable";
        resultMessage.textContent = response.message;
    });

    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    startInput.min = now.toISOString().slice(0, 16);

    displayBookings();
}

// Export functions for automated tests
if (typeof module !== "undefined") {
    module.exports = { checkAvailability, bookings };}