// Pekerja kecil Vince BloxStore: untuk pemasangan sebagai aplikasi + notifikasi admin.
// Tidak menyimpan (cache) halaman, jadi setiap update dari GitHub langsung terlihat.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => { /* diteruskan apa adanya ke jaringan */ });
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const uid = e.notification.data && e.notification.data.uid;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
      const c = list[0];
      if (c){ if (uid) c.postMessage({ uid }); return c.focus(); }
      return self.clients.openWindow("./admin.html");
    })
  );
});
