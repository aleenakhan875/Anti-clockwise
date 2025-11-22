const hourHand = document.querySelector('.hour-hand');
const minuteHand = document.querySelector('.minute-hand');
const secondHand = document.querySelector('.second-hand');

function updateClock() {
    const now = new Date();
    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();

    // Calculate angles for anti-clockwise rotation
    // A full circle is 360 degrees.
    // Seconds: 60 seconds in a minute, so each second is 360/60 = 6 degrees.
    // Minutes: 60 minutes in an hour, so each minute is 360/60 = 6 degrees.
    // Hours: 12 hours on a clock face, so each hour is 360/12 = 30 degrees.
    // We need to subtract from 360 to get anti-clockwise rotation.

    const secondDegrees = (seconds / 60) * 360;
    const minuteDegrees = ((minutes / 60) * 360) + (seconds / 60) * 6; // Add seconds contribution to minutes
    const hourDegrees = ((hours / 12) * 360) + (minutes / 60) * 30; // Add minutes contribution to hours

    // Apply anti-clockwise rotation by negating the degrees
    // The CSS transform-origin is set to bottom center, so positive rotation is clockwise.
    // Negative rotation will be anti-clockwise.
    secondHand.style.transform = `translateX(-50%) rotate(${-secondDegrees}deg)`;
    minuteHand.style.transform = `translateX(-50%) rotate(${-minuteDegrees}deg)`;
    hourHand.style.transform = `translateX(-50%) rotate(${-hourDegrees}deg)`;
}

// Initial call to set the clock hands
updateClock();

// Update the clock every second
setInterval(updateClock, 1000);
