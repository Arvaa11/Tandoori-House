(function () {
  /* Keep these three numbers the same as in menu.js */
  var TAX_RATE = 0.16, MIN_ORDER = 1500, DEAL_AT = 3000, DEAL_TEXT = 'free delivery', KEY = 'tandoori_cart';
  var $ = function (id) { return document.getElementById(id) };
  var pop = $('cartPop'), btn = $('cartBtn'), list = $('cpList'), orderBtn = $('cpOrder'), cart = load();

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch (e) { return [] } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)) } catch (e) { } }
  function money(n) { return 'Rs ' + Math.round(n).toLocaleString('en-US') }
  function count() { return cart.reduce(function (s, i) { return s + i.q }, 0) }
  function subtotal() { return cart.reduce(function (s, i) { return s + i.p * i.q }, 0) }

  function render() {
    $('cartCount').textContent = count(); $('cpCount').textContent = count();
    pop.classList.toggle('is-empty', cart.length === 0);
    list.innerHTML = cart.map(function (it, i) {
      return '<li class="cp-item"><div class="cp-img"><img src="' + it.img + '" alt="" onerror="this.remove()"></div>' +
        '<div class="cp-info"><div class="cp-name">' + it.n + '</div><div class="cp-sub">' + (it.q > 1 ? money(it.p) + ' \u00d7 ' + it.q + ' = ' + money(it.p * it.q) : money(it.p)) + '</div></div>' +
        '<div class="cp-qty"><button type="button" data-a="dec" data-i="' + i + '" aria-label="Remove one ' + it.n + '">\u2212</button><span>' + it.q +
        '</span><button type="button" data-a="inc" data-i="' + i + '" aria-label="Add one ' + it.n + '">+</button></div></li>';
    }).join('');
    var sub = subtotal(), tax = sub * TAX_RATE, msg, target, ok = false;
    $('cpSub').textContent = money(sub); $('cpTaxL').textContent = 'Tax (' + Math.round(TAX_RATE * 100) + '%)';
    $('cpTax').textContent = money(tax); $('cpTotal').textContent = money(sub + tax);
    if (sub < MIN_ORDER) { msg = 'You are ' + money(MIN_ORDER - sub) + ' away from the minimum order (' + money(MIN_ORDER) + ').'; target = MIN_ORDER }
    else if (sub < DEAL_AT) { ok = true; msg = '\u2713 Minimum order reached. You are ' + money(DEAL_AT - sub) + ' away from ' + DEAL_TEXT + '.'; target = DEAL_AT }
    else { ok = true; msg = '\u2713 Deal unlocked: ' + DEAL_TEXT + ' on this order!'; target = DEAL_AT }
    $('cpDealMsg').textContent = msg; $('cpDeal').classList.toggle('ok', ok);
    $('cpBar').style.width = Math.min(100, sub / target * 100) + '%';
    orderBtn.disabled = sub < MIN_ORDER;
  }
  function openPop() { pop.classList.add('open'); pop.setAttribute('aria-hidden', 'false'); btn.setAttribute('aria-expanded', 'true') }
  function closePop() { pop.classList.remove('open'); pop.setAttribute('aria-hidden', 'true'); btn.setAttribute('aria-expanded', 'false') }

  /* The cart stays open until its close button is pressed. */
  document.addEventListener('click', function (e) {
    if (e.target.closest('#cartBtn')) { e.preventDefault(); if (!pop.classList.contains('open')) { cart = load(); render(); openPop() } return }
    if (e.target.closest('#cpClose')) { closePop(); return }
  }, true);
  window.addEventListener('storage', function (e) { if (e.key === KEY) { cart = load(); render() } });
  window.addEventListener('cart-updated', function () { cart = load(); render() });

  list.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-a]'); if (!b) return;
    var i = +b.getAttribute('data-i');
    if (b.getAttribute('data-a') === 'inc') cart[i].q++; else if (--cart[i].q <= 0) cart.splice(i, 1);
    save(); render();
  });
  $('cpClear').addEventListener('click', function () { cart = []; save(); render() });
  $('cpMore').addEventListener('click', function () { location.href = 'menu.html#categories' });
  orderBtn.addEventListener('click', function () {
    var sub = subtotal(), tax = sub * TAX_RATE;
    var lines = cart.map(function (i) { return i.q + ' x ' + i.n + ' - ' + money(i.p * i.q) }).join('\n');
    location.href = 'mailto:hello@tandoorihouse.com?subject=' + encodeURIComponent('New order') + '&body=' +
      encodeURIComponent(lines + '\n\nSubtotal: ' + money(sub) + '\nTax (' + Math.round(TAX_RATE * 100) + '%): ' + money(tax) + '\nTotal: ' + money(sub + tax) + '\n\nName:\nPhone:\nAddress:');
  });
  render();
})();