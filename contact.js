(function () {
  /* Send message: opens the visitor's email app with the message filled in */
  var f = document.getElementById('cform'), note = document.getElementById('cnote');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (n) { return f.elements[n].value.trim() };
    var body = 'Name: ' + v('name') + '\nPhone: ' + v('phone') + '\nEmail: ' + v('email') + '\n\n' + v('msg');
    location.href = 'mailto:hello@tandoorihouse.com?subject=' + encodeURIComponent('Message from ' + v('name')) + '&body=' + encodeURIComponent(body);
    note.textContent = 'Thank you! Your email app should open so you can send your message.';
  });
  Site.reveal('.cway', '', .1, 3);
  Site.reveal('.c-info', 'left', 0);
  Site.reveal('.c-form', 'right', 0);
  Site.reveal('.c-card', '', 0);
})();