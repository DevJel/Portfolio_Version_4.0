(() => {
  const form = document.getElementById("v4-contact-form");
  if (!form) return;

  const status = document.getElementById("v4-contact-status");
  const button = form.querySelector('button[type="submit"]');
  let audioContext = null;

  const unlockChime = () => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioContext = audioContext || new AudioContextClass();
      if (audioContext.state === "suspended") void audioContext.resume().catch(() => {});
    } catch (_) {}
  };

  const playChime = () => {
    if (!audioContext) return;
    try {
      const now = audioContext.currentTime;
      [659.25, 880].forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const startAt = now + index * 0.12;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, startAt);
        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.exponentialRampToValueAtTime(0.08, startAt + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.2);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start(startAt);
        oscillator.stop(startAt + 0.22);
      });
    } catch (_) {}
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    unlockChime();
    status.className = "v4-contact-status";
    status.textContent = "Sending your message…";
    button.disabled = true;
    button.textContent = "Sending…";

    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Your message could not be sent. Please try again.");
      }
      form.reset();
      status.className = "v4-contact-status success";
      status.textContent = "Message received. A confirmation email has been sent to your inbox.";
      button.textContent = "Message sent";
      playChime();
    } catch (error) {
      status.className = "v4-contact-status error";
      status.textContent = (error && error.message) || "Message not sent. Please email rjelvan.bdm@operavaglobal.com directly.";
      button.disabled = false;
      button.textContent = "Try again";
    }
  });
})();
