
/* ---------- Web-App fürs iPhone (nur in docs/index.html) ---------- */
const alsApp = navigator.standalone === true || matchMedia('(display-mode:standalone)').matches;
// iOS-Fehler: Die App ist manchmal um die Statusleiste zu kurz. Der Home-Strich liegt dann im Streifen darunter, die Menüleiste braucht keinen Extra-Abstand.
function luecke() {
  const p = document.createElement('div'); p.style.cssText = 'position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top,0px)';
  document.body.append(p); const oben = parseInt(getComputedStyle(p).paddingTop) || 0; p.remove();
  const d = screen.height - innerHeight;
  document.documentElement.classList.toggle('kurz', alsApp && innerHeight > innerWidth && oben > 0 && d > 0 && Math.abs(d - oben) <= 3);
}
luecke(); addEventListener('resize', luecke); addEventListener('orientationchange', () => setTimeout(luecke, 300));
if (alsApp && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator) {
  let neu = false;
  const da = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { neu = da; });
  navigator.serviceWorker.register('sw.js', {updateViaCache: 'none'}).then(r => document.addEventListener('visibilitychange', () => {
    if (!document.hidden) r.update().catch(() => {});
    else if (neu && justcookFrei()) location.reload(); // neue Version übernehmen, wenn niemand hinschaut
  })).catch(() => {});
}
