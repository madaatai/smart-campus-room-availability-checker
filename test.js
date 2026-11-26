const { checkAvailability, bookings } = require("./script.js");

function futureDate(minutes) {
    const date = new Date(Date.now() + minutes * 60000);
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 16);
}

const originalBookings = JSON.stringify(bookings);

const tests = [
    ["T1 - Valid free interval", futureDate(300), 60, false, true],
    ["T2 - Overlapping booking", "2026-11-27T10:30", 30, false, false],
    ["T3 - Blocked room", futureDate(300), 60, true, false],
    ["T4 - Duration zero", futureDate(300), 0, false, false],
    ["T5 - Duration 121 minutes", futureDate(300), 121, false, false],
    ["T6 - Past start time", "2020-01-01T10:00", 60, false, false],
    ["T7 - Adjacent interval", "2026-11-27T11:00", 60, false, true]
];

let passed = 0;

console.log("\nSMART CAMPUS TEST RESULTS\n");

for (const [name, start, duration, blocked, expected] of tests) {
    const result = checkAvailability(start, duration, blocked);
    const success = result.available === expected;

    if (success) passed++;

    console.log(`${name}: ${success ? "PASS" : "FAIL"}`);
    console.log(`Expected: ${expected}, Actual: ${result.available}`);
}

const unchanged = JSON.stringify(bookings) === originalBookings;

if (unchanged) passed++;

console.log(`T8 - Booking data unchanged: ${unchanged ? "PASS" : "FAIL"}`);
console.log(`\nFINAL RESULT: ${passed}/8 tests passed`);