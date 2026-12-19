// Two small things: the video loads from YouTube only once it's clicked (no cookies before that),
// and the pictures open larger in a viewer with arrow keys.

document.querySelectorAll('.play').forEach(function (button) {
  button.addEventListener('click', function () {
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + button.dataset.id + '?autoplay=1&rel=0';
    frame.title = 'This city builder is ALL about zoning';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    button.replaceWith(frame);
  });
});

(function () {
  var viewer = document.getElementById('viewer');
  var links = Array.prototype.slice.call(document.querySelectorAll('.grid a'));
  if (!viewer || !viewer.showModal || !links.length) return;
  var img = viewer.querySelector('img');
  var caption = viewer.querySelector('figcaption');
  var at = 0;

  function show(i) {
    at = (i + links.length) % links.length;
    var link = links[at];
    img.src = link.getAttribute('href');
    img.alt = link.querySelector('img').alt;
    caption.textContent = link.dataset.caption || '';
    if (link.dataset.credit) {
      var credit = document.createElement('span');
      credit.textContent = 'Credit: ' + link.dataset.credit;
      caption.appendChild(credit);
    }
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      show(i);
      viewer.showModal();
    });
  });

  viewer.querySelector('.v-close').addEventListener('click', function () { viewer.close(); });
  viewer.querySelector('.v-prev').addEventListener('click', function () { show(at - 1); });
  viewer.querySelector('.v-next').addEventListener('click', function () { show(at + 1); });
  viewer.addEventListener('click', function (e) { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
})();
