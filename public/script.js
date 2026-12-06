// Karte erst nach Klick laden: vorher werden keine Daten an Google übertragen.
(function () {
  var btn = document.getElementById('loadmap');
  var box = document.getElementById('mapframe');
  if (!btn || !box) return;
  btn.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://maps.google.com/maps?q=Am%20Fuchsberg%2014%2C%2021423%20Winsen%20(Luhe)&z=15&output=embed';
    f.title = 'Karte: Am Fuchsberg 14, 21423 Winsen (Luhe)';
    f.loading = 'lazy';
    box.replaceChildren(f);
  });
})();
