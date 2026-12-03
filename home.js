(function () {
  var cc = document.getElementById('cartCount');
  var cartKey = 'tandoori_cart', homeToast = document.getElementById('homeToast'), toastTimer;

  function loadCart() {
    try { return JSON.parse(localStorage.getItem(cartKey)) || [] }
    catch (e) { console.error('Unable to read the saved cart.', e); return [] }
  }

  function addToCart(item) {
    var cart = loadCart(), price = Number(String(item.p).replace(/[^\d.]/g, ''));
    var existing = cart.filter(function (entry) { return entry.n === item.n })[0];
    if (existing) existing.q++;
    else cart.push({ n: item.n, p: price, img: item.img, q: 1 });
    try { localStorage.setItem(cartKey, JSON.stringify(cart)) }
    catch (e) { console.error('Unable to save the cart.', e) }
    window.dispatchEvent(new CustomEvent('cart-updated'));
    cc.textContent = cart.reduce(function (total, entry) { return total + entry.q }, 0);
    homeToast.textContent = item.n + ' added to cart';
    homeToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { homeToast.classList.remove('show') }, 1800);
  }

  if (cc) {
    cc.textContent = loadCart().reduce(function (total, entry) { return total + entry.q }, 0);
  }

  /* Keep the button's added state while showing a short cart confirmation. */
  function bump(btn, label, item) {
    var l = btn.querySelector('.lbl') || btn;
    addToCart(item);
    btn.classList.add('done'); l.textContent = 'Added ✓';
    setTimeout(function () { btn.classList.remove('done'); l.textContent = label }, 1200);
  }

  /* Side navigation */
  var side = document.getElementById('side'), scrim = document.getElementById('scrim'), burger = document.getElementById('open');
  function setNav(o) {
    if (!side || !scrim || !burger) return;
    side.classList.toggle('open', o); scrim.classList.toggle('show', o);
    burger.setAttribute('aria-expanded', o); side.setAttribute('aria-hidden', !o);
  }
  if (burger) burger.addEventListener('click', function () { setNav(true) });
  if (document.getElementById('close')) document.getElementById('close').addEventListener('click', function () { setNav(false) });
  if (scrim) scrim.addEventListener('click', function () { setNav(false) });
  if (side) side.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setNav(false) }) });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false) });

  /* Moving menu line: duplicate content for a seamless loop */
  var track = document.getElementById('track');
  if (track) track.innerHTML += track.innerHTML;

  /* Special dishes. Photos go in the "images" folder. */
  var D = [
    { n: 'Chicken Tikka', img: 'images/Chicken Tikka1.png', p: 'Rs 750', s: 'Medium', v: 'Serves 1–2', d: 'Chicken marinated overnight in yogurt and spices, then fired in the clay oven until lightly charred and juicy.' },
    { n: 'Seekh Kebab', img: 'images/seekh kebab.jpg', p: 'Rs 850', s: 'Hot', v: 'Serves 2', d: 'Hand-minced meat with fresh herbs and green chilli, skewered and grilled over live coals.' },
    { n: 'Lamb Chops', img: 'images/lamb chops1.jpg', p: 'Rs 1,650', s: 'Medium', v: 'Serves 2', d: 'Tender chops rubbed with ginger, garlic and warm spices, slow-cooked in the tandoor for a smoky crust.' },
    { n: 'Fish Tikka', img: 'images/fish tikka.jpg', p: 'Rs 1,200', s: 'Mild', v: 'Serves 1–2', d: 'Fresh fish in a light ajwain and lemon marinade, grilled quickly so it stays soft and flaky.' },
    { n: 'Garlic Naan', img: 'images/garlic naan1.jpg', p: 'Rs 180', s: 'Mild', v: 'Serves 1', d: 'Soft naan baked on the tandoor wall and brushed with garlic butter and fresh coriander.' }
  ];
  var cur = 0, feature = document.getElementById('feature'), list = document.getElementById('list'), addMain = document.getElementById('addMain');
  function pad(n) { return (n < 10 ? '0' : '') + n }
  function rows() { return list ? list.querySelectorAll('.card') : [] }
  function mark(activeName) {
    Array.prototype.forEach.call(rows(), function (c) {
      c.classList.toggle('on', c.dataset.dishName === activeName);
    });
  }
  function fill(i) {
    var d = D[i];
    if (!d) return;
    var plate = document.getElementById('plate');
    var idx = document.getElementById('idx');
    var dname = document.getElementById('dname');
    var ddesc = document.getElementById('ddesc');
    var chips = document.getElementById('chips');
    var price = document.getElementById('price');
    if (plate) plate.innerHTML = '<img src="' + d.img + '" alt="' + d.n + '" onerror="this.remove()">';
    if (idx) idx.textContent = pad(i + 1);
    if (dname) dname.textContent = d.n;
    if (ddesc) ddesc.textContent = d.d;
    if (chips) chips.innerHTML = '<span>Spice <b>' + d.s + '</b></span><span><b>' + d.v + '</b></span>';
    if (price) price.textContent = d.p;
    mark(d.n);
  }
  function moveDishToEnd(dishName) {
    var idxInD = D.findIndex(function (item) { return item.n === dishName; });
    if (idxInD === -1) return -1;

    var movedItem = D.splice(idxInD, 1)[0];
    D.push(movedItem);

    var cardToMove = Array.prototype.find.call(rows(), function (el) {
      return el.dataset.dishName === dishName;
    });
    if (cardToMove && list) {
      list.appendChild(cardToMove);
    }

    return D.length - 1;
  }
  function show(dishName) {
    var nextIndex = moveDishToEnd(dishName);
    if (nextIndex === -1) return;

    cur = nextIndex;
    mark(dishName);

    if (window.innerWidth <= 860) {
      openDishModal(D[cur]);
    }

    if (feature) feature.classList.add('swap');
    setTimeout(function () {
      fill(cur);
      if (feature) feature.classList.remove('swap');
    }, 280);
  }
  if (list) {
    D.forEach(function (d) {
      var c = document.createElement('div');
      c.className = 'card';
      c.dataset.dishName = d.n;
      c.tabIndex = 0;
      c.setAttribute('role', 'button');
      c.setAttribute('aria-label', 'Show ' + d.n);
      c.innerHTML = '<div class="th"><img src="' + d.img + '" alt="" loading="lazy" onerror="this.remove()"></div><div class="rn"><h3>' + d.n + '</h3><p>' + d.p + '</p></div><button class="add" type="button">Add</button>';
      c.addEventListener('click', function () { show(c.dataset.dishName) });
      c.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && e.target === c) {
          e.preventDefault();
          show(c.dataset.dishName);
        }
      });
      c.querySelector('.add').addEventListener('click', function (e) {
        e.stopPropagation();
        var currentDish = D.find(function (item) { return item.n === c.dataset.dishName; }) || d;
        bump(this, 'Add', currentDish);
      });
      list.appendChild(c);
    });
  }
  if (addMain) {
    addMain.addEventListener('click', function () { bump(addMain, 'Add to Cart', D[cur]) });
  }
  fill(0);

  /* Menu categories & horizontal scroll row */
  var M = [
    { n: 'Chicken Tikka', p: 750, c: 'Tandoor & Kebabs', img: 'images/chicken tikka.jpg' },
    { n: 'Seekh Kebab', p: 850, c: 'Tandoor & Kebabs', img: 'images/seekh kebab.jpg' },
    { n: 'Malai Boti', p: 900, c: 'Tandoor & Kebabs', img: 'images/mallai boti.jpg' },
    { n: 'Lamb Chops', p: 1650, c: 'Tandoor & Kebabs', img: 'images/lamb chops.jpg' },
    { n: 'Tandoori Chicken', p: 1400, c: 'Tandoor & Kebabs', img: 'images/tandoori chicken.jpg' },
    { n: 'Fish Tikka', p: 1200, c: 'Tandoor & Kebabs', img: 'images/fish tikka.jpg' },
    { n: 'Reshmi Kebab', p: 880, c: 'Tandoor & Kebabs', img: 'images/rishmi kebab.jpg' },
    { n: 'Chicken Afghani', p: 950, c: 'Tandoor & Kebabs', img: 'images/chicken afgani.jpg' },
    { n: 'Hariyali Tikka', p: 800, c: 'Tandoor & Kebabs', img: 'images/Hariyali Tikka.jpg' },
    { n: 'Achari Chicken Tikka', p: 820, c: 'Tandoor & Kebabs', img: 'images/Achari Chicken Tikka.jpg' },
    { n: 'Bihari Kebab', p: 1100, c: 'Tandoor & Kebabs', img: 'images/bihari Kebab.jpg' },
    { n: 'Beef Seekh Kebab', p: 900, c: 'Tandoor & Kebabs', img: 'images/Beef Seekh Kebab.jpg' },
    { n: 'Mutton Boti', p: 1300, c: 'Tandoor & Kebabs', img: 'images/Mutton Boti.jpg' },
    { n: 'Paneer Tikka', p: 700, c: 'Tandoor & Kebabs', img: 'images/Paneer Tikka.jpg' },
    { n: 'Tandoori Prawns', p: 1800, c: 'Tandoor & Kebabs', img: 'images/Tandoori Prawns.jpg' },
    { n: 'Chapli Kebab', p: 600, c: 'Tandoor & Kebabs', img: 'images/Chapli Kebab.jpg' },
    { n: 'Gola Kebab', p: 750, c: 'Tandoor & Kebabs', img: 'images/Gola Kebab.jpg' },
    { n: 'Dahi Kebab', p: 650, c: 'Tandoor & Kebabs', img: 'images/Dahi Kebab.jpg' },
    { n: 'Butter Naan', p: 120, c: 'Naan & Breads', img: 'images/Butter Naan.jpg' },
    { n: 'Garlic Naan', p: 180, c: 'Naan & Breads', img: 'images/garlic naan.jpg' },
    { n: 'Plain Naan', p: 80, c: 'Naan & Breads', img: 'images/Plain Naan.jpg' },
    { n: 'Tandoori Roti', p: 60, c: 'Naan & Breads', img: 'images/Tandoori Roti.jpg' },
    { n: 'Roghni Naan', p: 140, c: 'Naan & Breads', img: 'images/Roghni Naan.jpg' },
    { n: 'Kalonji Naan', p: 150, c: 'Naan & Breads', img: 'images/Kalonji Naan.jpg' },
    { n: 'Cheese Naan', p: 250, c: 'Naan & Breads', img: 'images/Cheese Naan.jpg' },
    { n: 'Keema Naan', p: 280, c: 'Naan & Breads', img: 'images/Keema Naan.jpg' },
    { n: 'Peshawari Naan', p: 260, c: 'Naan & Breads', img: 'images/Peshawari Naan.jpg' },
    { n: 'Lachha Paratha', p: 130, c: 'Naan & Breads', img: 'images/Lachha Paratha.jpg' },
    { n: 'Butter Chicken', p: 1250, c: 'Curries & Handi', img: 'images/Butter Chicken.jpg' },
    { n: 'Chicken Karahi', p: 1500, c: 'Curries & Handi', img: 'images/Chicken Karahi.jpg' },
    { n: 'Mutton Karahi', p: 2200, c: 'Curries & Handi', img: 'images/Mutton Karahi.jpg' },
    { n: 'Chicken Handi', p: 1350, c: 'Curries & Handi', img: 'images/Chicken Handi.jpg' },
    { n: 'Daal Makhni', p: 550, c: 'Curries & Handi', img: 'images/Daal Makhni.jpg' },
    { n: 'Palak Paneer', p: 750, c: 'Curries & Handi', img: 'images/Palak Paneer.jpg' },
    { n: 'Chicken Korma', p: 1150, c: 'Curries & Handi', img: 'images/Chicken Korma.jpg' },
    { n: 'Mutton Rogan Josh', p: 1900, c: 'Curries & Handi', img: 'images/Mutton Rogan Josh.jpg' },
    { n: 'Nihari', p: 1400, c: 'Curries & Handi', img: 'images/nihari.jpg' },
    { n: 'Haleem', p: 650, c: 'Curries & Handi', img: 'images/haleem.jpg' },
    { n: 'Chana Masala', p: 500, c: 'Curries & Handi', img: 'images/Chana Masala.jpg' },
    { n: 'Chicken Biryani', p: 650, c: 'Rice', img: 'images/Chicken Biryani.jpg' },
    { n: 'Mutton Biryani', p: 950, c: 'Rice', img: 'images/Mutton Biryani.jpg' },
    { n: 'Chicken Pulao', p: 600, c: 'Rice', img: 'images/Chicken Pulao.jpg' },
    { n: 'Raita', p: 100, c: 'Sides, Sweets & Drinks', img: 'images/raita.jpg' },
    { n: 'Green Salad', p: 150, c: 'Sides, Sweets & Drinks', img: 'images/Green Salad.jpg' },
    { n: 'Mint Chutney', p: 60, c: 'Sides, Sweets & Drinks', img: 'images/Mint Chutney.jpg' },
    { n: 'Kheer', p: 300, c: 'Sides, Sweets & Drinks', img: 'images/kheer.jpg' },
    { n: 'Gulab Jamun', p: 250, c: 'Sides, Sweets & Drinks', img: 'images/Gulab Jamun.jpg' },
    { n: 'Kulfi', p: 280, c: 'Sides, Sweets & Drinks', img: 'images/kulfi.jpg' },
    { n: 'Sweet Lassi', p: 250, c: 'Sides, Sweets & Drinks', img: 'images/Sweet Lassi.jpg' },
    { n: 'Mint Margarita', p: 220, c: 'Sides, Sweets & Drinks', img: 'images/Mint Margarita.jpg' }
  ];
  var grid = document.getElementById('mg'),
      catsWrap = document.getElementById('mgCats'),
      categories = ['All', 'Tandoor & Kebabs', 'Naan & Breads', 'Curries & Handi', 'Rice', 'Sides, Sweets & Drinks'];
  var details = {
    'Chicken Tikka': 'Yogurt-marinated chicken, charred in the tandoor until smoky and juicy.',
    'Seekh Kebab': 'Hand-minced meat with fresh herbs, skewered and grilled over live coals.',
    'Malai Boti': 'Creamy, mildly spiced chicken boti that melts in your mouth.',
    'Lamb Chops': 'Ginger-garlic rubbed chops, slow-cooked in the tandoor for a smoky crust.',
    'Tandoori Chicken': 'Classic chicken leg, marinated overnight and roasted in clay.',
    'Fish Tikka': 'Fresh fish in ajwain and lemon, grilled soft and flaky.',
    'Reshmi Kebab': 'Silky minced chicken kebab with cream, cashew and gentle spice.',
    'Chicken Afghani': 'Mild, creamy and fragrant, finished with a smoky char.',
    'Hariyali Tikka': 'Tender chicken in a fresh mint, coriander and green chilli marinade.',
    'Achari Chicken Tikka': 'Tangy pickle-spiced chicken with a bold, zesty bite.',
    'Bihari Kebab': 'Thin slices of beef marinated in raw papaya and smoky spices.',
    'Beef Seekh Kebab': 'Juicy spiced beef mince grilled on skewers until lightly charred.',
    'Mutton Boti': 'Tender mutton cubes with warm spices, grilled to perfection.',
    'Paneer Tikka': 'Soft paneer in spiced yogurt, grilled with peppers and onions.',
    'Tandoori Prawns': 'Juicy prawns in a garlic and chilli marinade, quickly fired in the tandoor.',
    'Chapli Kebab': 'Peshawari-style spiced beef patty, crisp outside and juicy inside.',
    'Gola Kebab': 'Soft, melt-in-the-mouth minced kebab balls with warming spices.',
    'Dahi Kebab': 'Creamy yogurt kebabs, lightly crisp outside and delicate inside.',
    'Butter Naan': 'Soft, fluffy tandoor-baked naan brushed with melted butter.',
    'Garlic Naan': 'Soft naan brushed with garlic butter and fresh coriander.',
    'Plain Naan': 'Classic leavened bread, puffed and blistered on the tandoor wall.',
    'Tandoori Roti': 'Wholewheat roti baked crisp-edged and smoky in the clay oven.',
    'Roghni Naan': 'Rich, soft naan topped with sesame seeds and a glossy finish.',
    'Kalonji Naan': 'Soft naan sprinkled with fragrant nigella seeds.',
    'Cheese Naan': 'Stuffed with melted cheese and baked until golden and gooey.',
    'Keema Naan': 'Naan stuffed with spiced minced meat, hot from the tandoor.',
    'Peshawari Naan': 'Sweet, nutty naan filled with coconut, raisins and almonds.',
    'Lachha Paratha': 'Flaky, many-layered paratha, crisp outside and soft inside.',
    'Butter Chicken': 'Tender chicken in a silky tomato-butter gravy, mild and comforting.',
    'Chicken Karahi': 'Wok-cooked with tomatoes, ginger and green chilli, rich and punchy.',
    'Mutton Karahi': 'Slow-cooked mutton in a bold tomato and ginger masala.',
    'Chicken Handi': 'Creamy, slow-simmered chicken cooked in a traditional handi.',
    'Daal Makhni': 'Black lentils simmered overnight with butter and cream.',
    'Palak Paneer': 'Soft paneer in a smooth, lightly spiced spinach gravy.',
    'Chicken Korma': 'Chicken in a rich, aromatic yogurt and almond gravy.',
    'Mutton Rogan Josh': 'Tender mutton in a deep red, aromatic spice gravy.',
    'Nihari': 'Overnight slow-cooked beef stew, rich, silky and deeply spiced.',
    'Haleem': 'Slow-cooked wheat, lentils and tender meat, topped with ginger and lemon.',
    'Chana Masala': 'Hearty chickpeas simmered in a tangy, spiced tomato masala.',
    'Chicken Biryani': 'Fragrant rice layered with spiced chicken, saffron and fried onions.',
    'Mutton Biryani': 'Slow-cooked mutton layered with aromatic basmati rice.',
    'Chicken Pulao': 'Gently spiced rice cooked in rich chicken broth.',
    'Raita': 'Cool, whisked yogurt with cucumber, mint and roasted cumin.',
    'Green Salad': 'Crisp cucumber, onion and tomato with lemon, fresh and zesty.',
    'Mint Chutney': 'Fresh mint and green chilli dip, perfect with every kebab.',
    'Kheer': 'Creamy rice pudding slow-cooked with milk, cardamom and nuts.',
    'Gulab Jamun': 'Soft milk dumplings soaked in warm, fragrant sugar syrup.',
    'Kulfi': 'Traditional frozen milk dessert with cardamom and pistachio.',
    'Sweet Lassi': 'Chilled, creamy yogurt drink, sweet and refreshing.',
    'Mint Margarita': 'Cooling mint, lemon and soda, perfect with grilled food.'
  };

  function renderMenu(activeCat) {
    if (!grid) return;
    grid.innerHTML = '';
    grid.scrollLeft = 0;

    var filtered = activeCat === 'All'
      ? M
      : M.filter(function (item) { return item.c === activeCat; });

    filtered.forEach(function (item, k) {
      var d = document.createElement('div');
      d.className = 'mi pop';
      d.style.animationDelay = Math.min(k * 0.03, 0.3) + 's';
      d.innerHTML =
        '<div class="mi-pic"><img src="' + item.img + '" alt="' + item.n + '" loading="lazy" onerror="this.remove()"></div>' +
        '<div class="mi-body"><h3>' + item.n + '</h3><div class="pr">Rs ' + Number(item.p).toLocaleString('en-US') + '</div>' +
        '<button class="mi-add" type="button">Add to cart</button></div>' +
        '<div class="mi-detail" aria-label="' + item.n + ' details"><span class="mi-detail-label">' + item.c.toUpperCase() + '</span>' +
        '<h4>' + item.n + '</h4><p>' + details[item.n] + '</p><div class="mi-detail-price">Rs ' +
        Number(item.p).toLocaleString('en-US') + '</div></div>';
      d.querySelector('button').addEventListener('click', function () { bump(this, 'Add to cart', item); });
      grid.appendChild(d);
    });
  }

  if (catsWrap) {
    categories.forEach(function (cat, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mg-cat' + (idx === 0 ? ' active' : '');
      btn.textContent = cat;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      btn.addEventListener('click', function () {
        catsWrap.querySelectorAll('.mg-cat').forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        renderMenu(cat);
      });
      catsWrap.appendChild(btn);
    });
  }

  renderMenu('All');

  /* Scroll reveal */
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, dl = parseFloat(el.style.getPropertyValue('--d')) || 0;
        el.classList.add('in'); io.unobserve(el);
        setTimeout(function () { el.classList.remove('rv', 'in', 'left', 'right'); el.style.removeProperty('--d') }, 900 + dl * 1000);
      });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    var reveal = function (sel, cls, step, mod) {
      document.querySelectorAll(sel).forEach(function (el, i) {
        el.classList.add('rv'); if (cls) el.classList.add(cls);
        el.style.setProperty('--d', ((i % (mod || 99)) * step) + 's'); io.observe(el);
      });
    };
    reveal('.sp-head', '', 0);
    reveal('.plate-wrap', 'left', 0);
    reveal('.info-side', 'right', 0);
    reveal('.hist', 'left', 0);
    reveal('.about-photo', 'right', 0);
    reveal('.menugrid small, .menugrid h2, .menugrid .rule, .mg-cats', '', .08, 3);
    reveal('.mi', '', .05, 4);
    reveal('.mg-cta', '', 0);
    reveal('.c-info', 'left', 0);
    reveal('.c-form', 'right', 0);
    reveal('.c-card', '', 0);
    reveal('.ft > div', '', .08, 4);
    reveal('.copy', '', 0);
  }

  /* Contact form: opens the visitor's email app with the message filled in */
  var f = document.getElementById('cform'), note = document.getElementById('cnote');
  if (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (n) { return f.elements[n].value.trim() };
      var body = 'Name: ' + v('name') + '\nPhone: ' + v('phone') + '\nEmail: ' + v('email') + '\n\n' + v('msg');
      location.href = 'mailto:hello@tandoorihouse.com?subject=' + encodeURIComponent('Message from ' + v('name')) + '&body=' + encodeURIComponent(body);
      if (note) note.textContent = 'Thank you! Your email app should open so you can send your message.';
    });
  }

  /* Mobile Special Dish Preview Modal */
  var spModal = document.getElementById('spModal'),
    spModalClose = document.getElementById('spModalClose'),
    spModalBackdrop = document.getElementById('spModalBackdrop'),
    spModalAdd = document.getElementById('spModalAdd'),
    modalDish = D[0];

  function openDishModal(d) {
    if (!spModal || !d) return;
    modalDish = d;
    var pic = document.getElementById('spModalPic');
    var name = document.getElementById('spModalName');
    var desc = document.getElementById('spModalDesc');
    var chips = document.getElementById('spModalChips');
    var price = document.getElementById('spModalPrice');
    if (pic) pic.innerHTML = '<img src="' + d.img + '" alt="' + d.n + '" onerror="this.remove()">';
    if (name) name.textContent = d.n;
    if (desc) desc.textContent = d.d;
    if (chips) chips.innerHTML = '<span>Spice <b>' + d.s + '</b></span><span><b>' + d.v + '</b></span>';
    if (price) price.textContent = d.p;
    spModal.classList.add('open');
    spModal.setAttribute('aria-hidden', 'false');
  }

  function closeDishModal() {
    if (!spModal) return;
    spModal.classList.remove('open');
    spModal.setAttribute('aria-hidden', 'true');
  }

  if (spModal) {
    if (spModalClose) spModalClose.addEventListener('click', closeDishModal);
    if (spModalBackdrop) spModalBackdrop.addEventListener('click', closeDishModal);
    if (spModalAdd) spModalAdd.addEventListener('click', function () { bump(spModalAdd, 'Add to Cart', modalDish) });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && spModal.classList.contains('open')) closeDishModal();
    });
  }
})();