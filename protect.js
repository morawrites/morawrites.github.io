/* Mora Writes · light copy protection
   Blocks casual selecting, copying, right-clicking and image dragging.
   If someone copies anyway, a credit line is added to what they paste. */
(function () {
  var credit = '\n\nFrom Gabriel Mora, Writings on My Walls · https://morawrites.github.io · © Gabriel Mora. All rights reserved.';
  var style = document.createElement('style');
  style.textContent = 'body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}' +
    'input,textarea{-webkit-user-select:text;user-select:text}img{-webkit-user-drag:none;user-drag:none}';
  document.head.appendChild(style);
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  document.addEventListener('dragstart', function (e) { if (e.target && e.target.tagName === 'IMG') e.preventDefault(); });
  document.addEventListener('copy', function (e) {
    try {
      var sel = String(window.getSelection() || '');
      if (!sel) return;
      e.clipboardData.setData('text/plain', sel + credit);
      e.preventDefault();
    } catch (err) {}
  });
})();
