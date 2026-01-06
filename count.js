    const startDate = new Date(2026, 0, 1);
    const launchDate = new Date(2026, 8, 4, 0, 0, 0);
    
    function updateCountdown() {
      const now = new Date();

      if (now >= launchDate) {
        document.querySelector(".container").innerHTML = "<h1>🎉 WE ARE LIVE 🎉</h1>";
        return;
      }

      // ---- MONTH CALCULATION ----
      let months =
        (launchDate.getFullYear() - now.getFullYear()) * 12 +
        (launchDate.getMonth() - now.getMonth());

      let tempDate = new Date(now);
      tempDate.setMonth(tempDate.getMonth() + months);

      if (tempDate > launchDate) {
        months--;
        tempDate.setMonth(tempDate.getMonth() - 1);
      }

      // ---- REMAINING TIME ----
      let remaining = launchDate - tempDate;

      const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
      remaining %= 1000 * 60 * 60 * 24;

      const hours = Math.floor(remaining / (1000 * 60 * 60));
      remaining %= 1000 * 60 * 60;

      const minutes = Math.floor(remaining / (1000 * 60));
      const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

      // ---- UPDATE UI ----
      setValue("months", months);
      setValue("days", days);
      setValue("hours", hours.toString().padStart(2, "0"));
      setValue("minutes", minutes.toString().padStart(2, "0"));
      setValue("seconds", seconds.toString().padStart(2, "0"));

      // ---- PROGRESS BAR ----
      const total = launchDate - startDate;
      const elapsed = now - startDate;
      //const progress = Math.min((elapsed / total) * 100, 100);

      let progress = 0;

if (now >= startDate) {
  const total = launchDate - startDate;
  const elapsed = now - startDate;
  progress = (elapsed / total) * 100;
}

progress = Math.min(Math.max(progress, 0), 100);


      document.getElementById("progressBar").style.width = `${progress}%`;
      document.getElementById("progressText").innerText =
        `${progress.toFixed(2)}% to launch`;

        // ---- PULSE effect if launch < 7 days ----
const msToLaunch = launchDate - now;
const daysToLaunch = msToLaunch / (1000 * 60 * 60 * 24);

if (daysToLaunch <= 7) {
  document.getElementById("progressBar").classList.add("pulse");
} else {
  document.getElementById("progressBar").classList.remove("pulse");
}

// ---- MILESTONES POP ----
[25, 50, 75].forEach(percent => {
  const milestoneEl = document.querySelector(`.milestone[style*="left:${percent}%"]`);
  if (progress >= percent && !milestoneEl.classList.contains("pop")) {
    milestoneEl.classList.add("pop");
  }
});
    }

    function setValue(id, newValue) {
      const el = document.getElementById(id);
      if (el.innerText !== String(newValue)) {
        el.style.animation = "none";
        el.offsetHeight;
        el.style.animation = "flip 0.6s ease";
        el.innerText = newValue;
      }
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);