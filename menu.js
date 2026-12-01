(function () {

  /* ---------- Settings: change these to match your restaurant ---------- */

  var TAX_RATE = 0.16;     // 16% tax. Set your real rate (0.05 = 5%).

  var MIN_ORDER = 1500;    // minimum order value (before tax)

  var DEAL_AT = 3000;      // spend this much (before tax) to unlock the deal

  var DEAL_TEXT = 'free delivery';

  var POPULAR = ['Chicken Tikka', 'Butter Naan', 'Seekh Kebab', 'Chicken Biryani', 'Raita', 'Sweet Lassi', 'Garlic Naan', 'Lamb Chops'];



  /* ---------- Side navigation (same as home) ---------- */

  var side = document.getElementById('side'), scrim = document.getElementById('scrim'), burger = document.getElementById('open');

  function setNav(o) {

    side.classList.toggle('open', o); scrim.classList.toggle('show', o);

    burger.setAttribute('aria-expanded', o); side.setAttribute('aria-hidden', !o);

  }

  burger.addEventListener('click', function () { setNav(true) });

  document.getElementById('close').addEventListener('click', function () { setNav(false) });

  scrim.addEventListener('click', function () { setNav(false) });

  side.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setNav(false) }) });



  /* ---------- Menu data ----------

     n name, p price, c category, img photo, sp spice level ('' = none), s 1 = chef's special, d short description */

  var CATS = [

    { k: 'all', t: 'All dishes', d: 'Everything from our clay oven and kitchen.', sv: '' },

    { k: 'grill', t: 'Tikka & Kebabs', d: 'Marinated overnight and fired in the tandoor over live coals.', sv: 'Serves 1–2' },

    { k: 'bread', t: 'Naan & Breads', d: 'Slapped onto the tandoor wall and served piping hot.', sv: 'Serves 1' },

    { k: 'curry', t: 'Karahi & Curries', d: 'Slow-cooked, rich and full of hand-ground spice.', sv: 'Serves 2–3' },

    { k: 'rice', t: 'Biryani & Rice', d: 'Fragrant rice layered with spice and tender meat.', sv: 'Serves 1–2' },

    { k: 'sides', t: 'Sides', d: 'Cool, fresh and crunchy partners for the grill.', sv: 'Serves 1–2' },

    { k: 'sweet', t: 'Desserts & Drinks', d: 'A sweet, cooling finish to a fiery meal.', sv: 'Serves 1' }

  ];

  var M = [

    { n: 'Chicken Tikka', p: 750, c: 'grill', img: 'images/chicken tikka.jpg', sp: 'Medium', s: 1, d: 'Yogurt-marinated chicken, charred in the tandoor until smoky and juicy.' },

    { n: 'Seekh Kebab', p: 850, c: 'grill', img: 'images/seekh kebab.jpg', sp: 'Hot', s: 1, d: 'Hand-minced meat with fresh herbs, skewered and grilled over live coals.' },

    { n: 'Malai Boti', p: 900, c: 'grill', img: 'images/mallai boti.jpg', sp: 'Mild', d: 'Creamy, mildly spiced chicken boti that melts in your mouth.' },

    { n: 'Lamb Chops', p: 1650, c: 'grill', img: 'images/lamb chops.jpg', sp: 'Medium', s: 1, d: 'Ginger-garlic rubbed chops, slow-cooked in the tandoor for a smoky crust.' },

    { n: 'Tandoori Chicken', p: 1400, c: 'grill', img: 'images/tandoori chicken.jpg', sp: 'Hot', d: 'Classic chicken leg, marinated overnight and roasted in clay.' },

    { n: 'Fish Tikka', p: 1200, c: 'grill', img: 'images/fish tikka.jpg', sp: 'Mild', s: 1, d: 'Fresh fish in ajwain and lemon, grilled soft and flaky.' },

    { n: 'Reshmi Kebab', p: 880, c: 'grill', img: 'images/rishmi kebab.jpg', sp: 'Mild', d: 'Silky minced chicken kebab with cream, cashew and gentle spice.' },

    { n: 'Chicken Afghani', p: 950, c: 'grill', img: 'images/chicken afgani.jpg', sp: 'Mild', d: 'Mild, creamy and fragrant, finished with a smoky char.' },

    { n: 'Hariyali Tikka', p: 800, c: 'grill', img: 'images/Hariyali Tikka.jpg', sp: 'Medium', d: 'Tender chicken in a fresh mint, coriander and green chilli marinade.' },

    { n: 'Achari Chicken Tikka', p: 820, c: 'grill', img: 'images/Achari Chicken Tikka.jpg', sp: 'Hot', d: 'Tangy pickle-spiced chicken with a bold, zesty bite.' },

    { n: 'Bihari Kebab', p: 1100, c: 'grill', img: 'images/bihari Kebab.jpg', sp: 'Medium', d: 'Thin slices of beef marinated in raw papaya and smoky spices.' },

    { n: 'Beef Seekh Kebab', p: 900, c: 'grill', img: 'images/Beef Seekh Kebab.jpg', sp: 'Hot', d: 'Juicy spiced beef mince grilled on skewers until lightly charred.' },

    { n: 'Mutton Boti', p: 1300, c: 'grill', img: 'images/Mutton Boti.jpg', sp: 'Medium', d: 'Tender mutton cubes with warm spices, grilled to perfection.' },

    { n: 'Paneer Tikka', p: 700, c: 'grill', img: 'images/Paneer Tikka.jpg', sp: 'Medium', d: 'Soft paneer in spiced yogurt, grilled with peppers and onions.' },

    { n: 'Tandoori Prawns', p: 1800, c: 'grill', img: 'images/Tandoori Prawns.jpg', sp: 'Hot', d: 'Juicy prawns in a garlic and chilli marinade, quickly fired in the tandoor.' },

    { n: 'Chapli Kebab', p: 600, c: 'grill', img: 'images/Chapli Kebab.jpg', sp: 'Hot', d: 'Peshawari-style spiced beef patty, crisp outside and juicy inside.' },

    { n: 'Gola Kebab', p: 750, c: 'grill', img: 'images/Gola Kebab.jpg', sp: 'Medium', d: 'Soft, melt-in-the-mouth minced kebab balls with warming spices.' },

    { n: 'Dahi Kebab', p: 650, c: 'grill', img: 'images/Dahi Kebab.jpg', sp: 'Mild', d: 'Creamy yogurt kebabs, lightly crisp outside and delicate inside.' },

    { n: 'Butter Naan', p: 120, c: 'bread', img: 'images/Butter Naan.jpg', sp: '', d: 'Soft, fluffy tandoor-baked naan brushed with melted butter.' },

    { n: 'Garlic Naan', p: 180, c: 'bread', img: 'images/garlic naan.jpg', sp: '', s: 1, d: 'Soft naan brushed with garlic butter and fresh coriander.' },

    { n: 'Plain Naan', p: 80, c: 'bread', img: 'images/Plain Naan.jpg', sp: '', d: 'Classic leavened bread, puffed and blistered on the tandoor wall.' },

    { n: 'Tandoori Roti', p: 60, c: 'bread', img: 'images/Tandoori Roti.jpg', sp: '', d: 'Wholewheat roti baked crisp-edged and smoky in the clay oven.' },

    { n: 'Roghni Naan', p: 140, c: 'bread', img: 'images/Roghni Naan.jpg', sp: '', d: 'Rich, soft naan topped with sesame seeds and a glossy finish.' },

    { n: 'Kalonji Naan', p: 150, c: 'bread', img: 'images/Kalonji Naan.jpg', sp: '', d: 'Soft naan sprinkled with fragrant nigella seeds.' },

    { n: 'Cheese Naan', p: 250, c: 'bread', img: 'images/Cheese Naan.jpg', sp: '', d: 'Stuffed with melted cheese and baked until golden and gooey.' },

    { n: 'Keema Naan', p: 280, c: 'bread', img: 'images/Keema Naan.jpg', sp: 'Mild', d: 'Naan stuffed with spiced minced meat, hot from the tandoor.' },

    { n: 'Peshawari Naan', p: 260, c: 'bread', img: 'images/Peshawari Naan.jpg', sp: '', d: 'Sweet, nutty naan filled with coconut, raisins and almonds.' },

    { n: 'Lachha Paratha', p: 130, c: 'bread', img: 'images/Lachha Paratha.jpg', sp: '', d: 'Flaky, many-layered paratha, crisp outside and soft inside.' },

    { n: 'Butter Chicken', p: 1250, c: 'curry', img: 'images/Butter Chicken.jpg', sp: 'Mild', d: 'Tender chicken in a silky tomato-butter gravy, mild and comforting.' },

    { n: 'Chicken Karahi', p: 1500, c: 'curry', img: 'images/Chicken Karahi.jpg', sp: 'Hot', d: 'Wok-cooked with tomatoes, ginger and green chilli, rich and punchy.' },

    { n: 'Mutton Karahi', p: 2200, c: 'curry', img: 'images/Mutton Karahi.jpg', sp: 'Hot', d: 'Slow-cooked mutton in a bold tomato and ginger masala.' },

    { n: 'Chicken Handi', p: 1350, c: 'curry', img: 'images/Chicken Handi.jpg', sp: 'Medium', d: 'Creamy, slow-simmered chicken cooked in a traditional handi.' },

    { n: 'Daal Makhni', p: 550, c: 'curry', img: 'images/Daal Makhni.jpg', sp: 'Mild', d: 'Black lentils simmered overnight with butter and cream.' },

    { n: 'Palak Paneer', p: 750, c: 'curry', img: 'images/Palak Paneer.jpg', sp: 'Mild', d: 'Soft paneer in a smooth, lightly spiced spinach gravy.' },

    { n: 'Chicken Korma', p: 1150, c: 'curry', img: 'images/Chicken Korma.jpg', sp: 'Mild', d: 'Chicken in a rich, aromatic yogurt and almond gravy.' },

    { n: 'Mutton Rogan Josh', p: 1900, c: 'curry', img: 'images/Mutton Rogan Josh.jpg', sp: 'Hot', d: 'Tender mutton in a deep red, aromatic spice gravy.' },

    { n: 'Nihari', p: 1400, c: 'curry', img: 'images/nihari.jpg', sp: 'Hot', d: 'Overnight slow-cooked beef stew, rich, silky and deeply spiced.' },

    { n: 'Haleem', p: 650, c: 'curry', img: 'images/haleem.jpg', sp: 'Medium', d: 'Slow-cooked wheat, lentils and tender meat, topped with ginger and lemon.' },

    { n: 'Chana Masala', p: 500, c: 'curry', img: 'images/Chana Masala.jpg', sp: 'Medium', d: 'Hearty chickpeas simmered in a tangy, spiced tomato masala.' },

    { n: 'Chicken Biryani', p: 650, c: 'rice', img: 'images/Chicken Biryani.jpg', sp: 'Medium', d: 'Fragrant rice layered with spiced chicken, saffron and fried onions.' },

    { n: 'Mutton Biryani', p: 950, c: 'rice', img: 'images/Mutton Biryani.jpg', sp: 'Medium', d: 'Slow-cooked mutton layered with aromatic basmati rice.' },

    { n: 'Chicken Pulao', p: 600, c: 'rice', img: 'images/Chicken Pulao.jpg', sp: 'Mild', d: 'Gently spiced rice cooked in rich chicken broth.' },

    { n: 'Raita', p: 100, c: 'sides', img: 'images/raita.jpg', sp: '', d: 'Cool, whisked yogurt with cucumber, mint and roasted cumin.' },

    { n: 'Green Salad', p: 150, c: 'sides', img: 'images/Green Salad.jpg', sp: '', d: 'Crisp cucumber, onion and tomato with lemon, fresh and zesty.' },

    { n: 'Mint Chutney', p: 60, c: 'sides', img: 'images/Mint Chutney.jpg', sp: 'Medium', d: 'Fresh mint and green chilli dip, perfect with every kebab.' },

    { n: 'Kheer', p: 300, c: 'sweet', img: 'images/kheer.jpg', sp: '', d: 'Creamy rice pudding slow-cooked with milk, cardamom and nuts.' },

    { n: 'Gulab Jamun', p: 250, c: 'sweet', img: 'images/Gulab Jamun.jpg', sp: '', d: 'Soft milk dumplings soaked in warm, fragrant sugar syrup.' },

    { n: 'Kulfi', p: 280, c: 'sweet', img: 'images/kulfi.jpg', sp: '', d: 'Traditional frozen milk dessert with cardamom and pistachio.' },

    { n: 'Sweet Lassi', p: 250, c: 'sweet', img: 'images/Sweet Lassi.jpg', sp: '', d: 'Chilled, creamy yogurt drink, sweet and refreshing.' },

    { n: 'Mint Margarita', p: 220, c: 'sweet', img: 'images/Mint Margarita.jpg', sp: '', d: 'Cooling mint, lemon and soda, perfect with grilled food.' }

  ];

  function dish(name) { return M.filter(function (m) { return m.n === name })[0] }

  function serves(c) { return CATS.filter(function (x) { return x.k === c })[0].sv }



  /* ---------- Cart ---------- */

  var KEY = 'tandoori_cart', cart = load(), last = null, toastTimer;

  var $ = function (id) { return document.getElementById(id) };

  var cc = $('cartCount'), cartBtn = $('cartBtn'), pop = $('cartPop'), list = $('cpList'), sug = $('cpSug'), orderBtn = $('cpOrder');



  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch (e) { return [] } }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)) } catch (e) { } }

  function money(n) { return 'Rs ' + Math.round(n).toLocaleString('en-US') }

  function count() { return cart.reduce(function (s, i) { return s + i.q }, 0) }

  function subtotal() { return cart.reduce(function (s, i) { return s + i.p * i.q }, 0) }

  function has(n) { return cart.some(function (i) { return i.n === n }) }



  /* addToCart(dish): add the dish and confirm without opening the cart. */
  function addToCart(d) {

    var f = cart.filter(function (i) { return i.n === d.n })[0];

    if (f) f.q++; else cart.push({ n: d.n, p: d.p, img: d.img, q: 1 });

    last = d.n; save(); render();

    cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump');

    var toast = $('cpLive');
    toast.textContent = d.n + ' added to cart';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show') }, 1800);

  }



  function render() {
    cc.textContent = count(); $('cpCount').textContent = count();
    pop.classList.toggle('is-empty', cart.length === 0);

    /* 1) the dish just added comes first, with picture and price */
    var order = cart.map(function (_, i) { return i });
    var li = -1; cart.forEach(function (it, i) { if (it.n === last) li = i });
    if (li > 0) { order.splice(li, 1); order.unshift(li) }
    list.innerHTML = order.map(function (i, pos) {
      var it = cart[i], isNew = pos === 0 && li > -1;
      return '<li class="cp-item' + (isNew ? ' new' : '') + '"><div class="cp-img"><img src="' + it.img + '" alt="" onerror="this.remove()"></div>' +
        '<div class="cp-info">' + (isNew ? '<span class="cp-tag">Just added</span>' : '') + '<div class="cp-name">' + it.n + '</div>' +
        '<div class="cp-sub">' + (it.q > 1 ? money(it.p) + ' \u00d7 ' + it.q + ' = ' + money(it.p * it.q) : money(it.p)) + '</div></div>' +
        '<div class="cp-qty"><button type="button" data-a="dec" data-i="' + i + '" aria-label="Remove one ' + it.n + '">\u2212</button><span>' + it.q +
        '</span><button type="button" data-a="inc" data-i="' + i + '" aria-label="Add one ' + it.n + '">+</button></div></li>';
    }).join('');

    /* 2) then popular dishes to go with the order */
    var picks = POPULAR.filter(function (n) { return !has(n) }).slice(0, 3).map(dish).filter(Boolean);
    $('cpPopWrap').style.display = picks.length ? '' : 'none';
    sug.innerHTML = picks.map(function (d) {
      return '<li><div class="cp-img"><img src="' + d.img + '" alt="" onerror="this.remove()"></div>' +
        '<div class="cp-name">' + d.n + '</div><div class="cp-sub">' + money(d.p) + '</div>' +
        '<button class="add" type="button" data-n="' + d.n + '" aria-label="Add ' + d.n + ' to cart">+</button></li>';
    }).join('');

    /* 3) price, tax and total */
    var sub = subtotal(), tax = sub * TAX_RATE;
    $('cpSub').textContent = money(sub);
    $('cpTaxL').textContent = 'Tax (' + Math.round(TAX_RATE * 100) + '%)';
    $('cpTax').textContent = money(tax);
    $('cpTotal').textContent = money(sub + tax);

    /* 4) how far from the minimum order / deal */
    var msg, target, ok = false;
    if (sub < MIN_ORDER) { msg = 'You are ' + money(MIN_ORDER - sub) + ' away from the minimum order (' + money(MIN_ORDER) + ').'; target = MIN_ORDER }
    else if (sub < DEAL_AT) { ok = true; msg = '\u2713 Minimum order reached. You are ' + money(DEAL_AT - sub) + ' away from ' + DEAL_TEXT + '.'; target = DEAL_AT }
    else { ok = true; msg = '\u2713 Deal unlocked: ' + DEAL_TEXT + ' on this order!'; target = DEAL_AT }
    $('cpDealMsg').textContent = msg;
    $('cpDeal').classList.toggle('ok', ok);
    $('cpBar').style.width = Math.min(100, sub / target * 100) + '%';
    orderBtn.disabled = sub < MIN_ORDER;
    orderBtn.title = orderBtn.disabled ? 'Add ' + money(MIN_ORDER - sub) + ' more to place your order' : '';
  }

  function openPop() {

    pop.classList.add('open'); pop.setAttribute('aria-hidden', 'false'); cartBtn.setAttribute('aria-expanded', 'true');

  }

  function closePop() {

    pop.classList.remove('open'); pop.setAttribute('aria-hidden', 'true'); cartBtn.setAttribute('aria-expanded', 'false');

  }

  /* Keep the cart open until its close button is pressed. */
  document.addEventListener('click', function (e) {
    if (e.target.closest('#cartBtn')) { e.preventDefault(); if (!pop.classList.contains('open')) openPop(); return }
    if (e.target.closest('#cpClose')) { closePop(); return }
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false) });



  list.addEventListener('click', function (e) {

    var b = e.target.closest('button[data-a]'); if (!b) return;

    var i = +b.getAttribute('data-i');

    if (b.getAttribute('data-a') === 'inc') cart[i].q++; else if (--cart[i].q <= 0) { if (cart[i].n === last) last = null; cart.splice(i, 1) }

    save(); render();

  });

  sug.addEventListener('click', function (e) {

    var b = e.target.closest('button[data-n]'); if (b) addToCart(dish(b.getAttribute('data-n')));

  });

  $('cpClear').addEventListener('click', function () { cart = []; last = null; save(); render() });

  $('cpMore').addEventListener('click', function () {

    closePop(); var q = $('q'); q.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(function () { q.focus({ preventScroll: true }) }, 500);

  });

  orderBtn.addEventListener('click', function () {

    var sub = subtotal(), tax = sub * TAX_RATE;

    var lines = cart.map(function (i) { return i.q + ' x ' + i.n + ' - ' + money(i.p * i.q) }).join('\n');

    location.href = 'mailto:hello@tandoorihouse.com?subject=' + encodeURIComponent('New order') + '&body=' +

      encodeURIComponent(lines + '\n\nSubtotal: ' + money(sub) + '\nTax (' + Math.round(TAX_RATE * 100) + '%): ' + money(tax) + '\nTotal: ' + money(sub + tax) + '\n\nName:\nPhone:\nAddress:');

  });



  /* ---------- Stats, search, categories and the card grid ---------- */

  $('statTotal').textContent = M.length;

  $('statSpecial').textContent = M.filter(function (m) { return m.s }).length;



  var grid = $('mg'), catsEl = $('cats'), catTitle = $('catTitle'), catDesc = $('catDesc'), resEl = $('resCount'), none = $('none'),

    qEl = $('q'), qClear = $('qClear'), state = { k: 'all', q: '' }, touch = matchMedia('(hover:none)').matches;



  /* Where the detail card opens: left-column cards open on the left, right-column cards on the right,
     middle cards on whichever side has more room. If a side has no room it flips, or slides into view. */
  var FLY_W = 270, GAP = 14, EDGE = 10;
  function placeDetail(card) {
    var det = card.querySelector('.mi-detail'); if (!det) return;
    var r = card.getBoundingClientRect(), vw = document.documentElement.clientWidth, shift = 0;
    card.classList.remove('side-l', 'side-r', 'side-b');
    if (vw <= 560) {
      shift = Math.min(0, vw - EDGE - (r.left + Math.min(FLY_W, vw - 40)));
      card.classList.add('side-b');
    } else {
      var vis = grid.querySelectorAll('.mi:not(.hide)'), idx = Array.prototype.indexOf.call(vis, card),
        cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length, col = idx % cols,
        roomL = r.left - GAP - EDGE, roomR = vw - r.right - GAP - EDGE,
        side = cols === 1 ? 'r' : col === 0 ? 'l' : col === cols - 1 ? 'r' : (roomL > roomR ? 'l' : 'r');
      if (side === 'l' && roomL < FLY_W && roomR >= FLY_W) side = 'r';
      else if (side === 'r' && roomR < FLY_W && roomL >= FLY_W) side = 'l';
      var room = side === 'l' ? roomL : roomR;
      if (room < FLY_W) shift = (FLY_W - room) * (side === 'l' ? 1 : -1);
      card.classList.add(side === 'l' ? 'side-l' : 'side-r');
    }
    det.style.setProperty('--nudge', shift + 'px');
    det.classList.toggle('nudged', shift !== 0);
  }

  M.forEach(function (item) {
    var d = document.createElement('div');
    d.className = 'mi'; d.setAttribute('data-c', item.c); d.setAttribute('data-s', (item.n + ' ' + item.d).toLowerCase());
    d.innerHTML =
      '<div class="mi-pic">' + (item.s ? '<span class="mi-badge">Chef\u2019s special</span>' : '') +
      '<img src="' + item.img + '" alt="' + item.n + '" loading="lazy" onerror="this.remove()"></div>' +
      '<div class="mi-body"><h3>' + item.n + '</h3><div class="pr">' + money(item.p) + '</div>' +
      '<button class="mi-add" type="button">Add to cart</button></div>' +
      '<div class="mi-detail" aria-label="' + item.n + ' details"><span class="mi-detail-label">DISH DETAILS</span>' +
      '<h4>' + item.n + '</h4><p>' + item.d + '</p>' +
      '<div class="mi-detail-tags">' + (item.sp ? '<span>Spice: ' + item.sp + '</span>' : '') + (serves(item.c) ? '<span>' + serves(item.c) + '</span>' : '') + '</div>' +
      '<div class="mi-detail-price">' + money(item.p) + '</div></div>';
    d.querySelector('.mi-add').addEventListener('click', function (e) {
      e.stopPropagation();
      var b = this; addToCart(item);
      b.classList.add('done'); b.textContent = 'Added \u2713';
      setTimeout(function () { b.classList.remove('done'); b.textContent = 'Add to cart' }, 1200);
    });
    d.addEventListener('mouseenter', function () { placeDetail(d) });
    d.addEventListener('focusin', function () { placeDetail(d) });
    if (touch) d.addEventListener('click', function (e) {
      if (e.target.closest('button')) return;
      document.querySelectorAll('.mi.show').forEach(function (c) { if (c !== d) c.classList.remove('show') });
      placeDetail(d); d.classList.toggle('show');
    });
    grid.appendChild(d);
  });

  function apply(animate) {

    var info = CATS.filter(function (c) { return c.k === state.k })[0], q = state.q.trim().toLowerCase(), n = 0;

    catTitle.textContent = info.t; catDesc.textContent = info.d;

    catsEl.querySelectorAll('.cat').forEach(function (b) {

      var on = b.getAttribute('data-k') === state.k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);

    });

    grid.querySelectorAll('.mi').forEach(function (el) {

      var show = (state.k === 'all' || el.getAttribute('data-c') === state.k) && (!q || el.getAttribute('data-s').indexOf(q) > -1);

      el.classList.toggle('hide', !show); el.classList.remove('pop');

      if (show) { if (animate) { void el.offsetWidth; el.style.animationDelay = Math.min(n, 12) * 0.03 + 's'; el.classList.add('pop') } n++ }

    });

    resEl.textContent = q ? 'Showing ' + n + ' of ' + M.length + ' dishes for “' + state.q.trim() + '”' : 'Showing ' + n + ' of ' + M.length + ' dishes';

    none.hidden = n > 0; qClear.hidden = !state.q;

  }

  CATS.forEach(function (c) {

    var n = c.k === 'all' ? M.length : M.filter(function (m) { return m.c === c.k }).length;

    var b = document.createElement('button');

    b.type = 'button'; b.className = 'cat'; b.setAttribute('data-k', c.k); b.setAttribute('aria-pressed', 'false');

    b.innerHTML = c.t + ' <span>(' + n + ')</span>';

    b.addEventListener('click', function () { state.k = c.k; apply(true) });

    catsEl.appendChild(b);

  });

  qEl.addEventListener('input', function () { state.q = qEl.value; apply(false) });

  qClear.addEventListener('click', function () { qEl.value = ''; state.q = ''; apply(false); qEl.focus() });



  /* Contact form: opens the visitor's email app with the message filled in */
  var f = $('cform'), note = $('cnote');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (n) { return f.elements[n].value.trim() };
    var body = 'Name: ' + v('name') + '\nPhone: ' + v('phone') + '\nEmail: ' + v('email') + '\n\n' + v('msg');
    location.href = 'mailto:hello@tandoorihouse.com?subject=' + encodeURIComponent('Message from ' + v('name')) + '&body=' + encodeURIComponent(body);
    note.textContent = 'Thank you! Your email app should open so you can send your message.';
  });

  render();
  apply(true);
})();