(function () {
  var $ = function (id) { return document.getElementById(id) };
  var form = $('rsform'), note = $('rsNote'), dateEl = $('rsDate');

  /* Earliest date you can pick is today */
  var t = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n };
  dateEl.min = t.getFullYear() + '-' + p(t.getMonth() + 1) + '-' + p(t.getDate());

  function fail(el, msg) {
    el.classList.add('bad'); note.textContent = msg; note.className = 'rs-note err'; el.focus();
  }
  form.addEventListener('input', function (e) { e.target.classList.remove('bad') });

  /* Confirm reservation: checks the details, then opens the visitor's email app with the request filled in */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    note.className = 'rs-note'; note.textContent = '';
    var name = $('rsName').value.trim(), phone = $('rsPhone').value.trim(), date = dateEl.value, time = $('rsTime').value, guests = $('rsGuests').value;

    if (name.length < 2) return fail($('rsName'), 'Please enter your full name.');
    if (phone.replace(/[^0-9]/g, '').length < 7) return fail($('rsPhone'), 'Please enter a phone number we can call.');
    if (!date) return fail(dateEl, 'Please choose a date.');
    if (date < dateEl.min) return fail(dateEl, 'Please choose today or a later date.');
    if (!time) return fail($('rsTime'), 'Please choose a time.');
    if (time < '12:00' || time > '23:30') return fail($('rsTime'), 'We are open 12 pm to 12 am. Please choose a time between 12:00 and 23:30.');
    if (!guests) return fail($('rsGuests'), 'Please choose the number of guests.');

    var nice = new Date(date + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    var body = 'Reservation request\n\nName: ' + name + '\nPhone: ' + phone + '\nDate: ' + nice + '\nTime: ' + time + '\nGuests: ' + guests;
    location.href = 'mailto:hello@tandoorihouse.com?subject=' + encodeURIComponent('Table reservation for ' + nice + ' at ' + time) + '&body=' + encodeURIComponent(body);
    note.textContent = 'Thank you, ' + name + '! Your email app should open so you can send your request. We will call you on ' + phone + ' to confirm.';
  });

  Site.reveal('.rs-side', 'left', 0);
  Site.reveal('.rs-card', 'right', 0);
})();