"use strict";
/* v4 — 背景音樂自動播放，沒有開關。載入時先試 play()；
   若被瀏覽器擋住，就等第一次觸碰／點擊／按鍵再播。
   切到背景時暫停，回來再繼續。不顯示任何提示。 */
(() => {
 const audio = document.getElementById("chamber-audio");
 if (!audio) return;
 audio.loop = true;

 let listening = false, failed = false;

 const events = ["pointerdown", "touchstart", "click", "keydown"];
 const stopListening = () => {
  if (!listening) return;
  listening = false;
  for (const type of events) document.removeEventListener(type, onGesture, true);
 };
 const startListening = () => {
  if (listening || failed) return;
  listening = true;
  document.addEventListener("pointerdown", onGesture, true);
  document.addEventListener("touchstart", onGesture, {capture: true, passive: true});
  document.addEventListener("click", onGesture, true);
  document.addEventListener("keydown", onGesture, true);
 };
 function onGesture(e) {
  if (failed) return;
  if (e.type === "keydown" && (e.repeat || e.ctrlKey || e.metaKey || e.altKey || ["Tab", "Escape", "Shift", "Meta", "Control", "Alt"].includes(e.key))) return;
  play();
 }
 function play() {
  if (failed || document.hidden) return;
  const request = audio.play();
  if (request && request.then) {
   request.then(stopListening).catch(() => { startListening(); });
  }
 }

 audio.addEventListener("playing", stopListening);
 audio.addEventListener("error", () => { failed = true; stopListening(); });
 document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
   if (!audio.paused) audio.pause();
  } else {
   play();
  }
 });
 play();
})();
