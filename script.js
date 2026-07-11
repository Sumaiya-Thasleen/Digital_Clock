// ---------- script.js ----------
(function() {
  "use strict";

  // DOM refs
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const ampmEl = document.getElementById('ampmIndicator');
  const dateEl = document.getElementById('dateDisplay');

  // helper: pad with leading zero
  function padZero(num) {
    return String(num).padStart(2, '0');
  }

  // format date: "Wednesday, 15 Mar 2028"
  function formatDate(date) {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  }

  // update clock & date
  function updateClock() {
    const now = new Date();

    // 12-hour format with AM/PM
    let hours = now.getHours();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours === 0 ? 12 : hours;   // 12 instead of 0

    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // update DOM
    hoursEl.textContent = padZero(hours);
    minutesEl.textContent = padZero(minutes);
    secondsEl.textContent = padZero(seconds);
    ampmEl.textContent = ampm;

    // update date (each second, cheap and ensures correctness)
    dateEl.textContent = formatDate(now);
  }

  // immediate first render
  updateClock();

  // update every second
  const intervalId = setInterval(updateClock, 1000);

  // clean interval on page unload (good practice)
  window.addEventListener('beforeunload', function() {
    if (intervalId) clearInterval(intervalId);
  });

  // optional: if the user changes system time, the clock uses fresh Date() each second
  console.log('✨ Premium Digital Clock started — HH:MM:SS with AM/PM & date.');
})();