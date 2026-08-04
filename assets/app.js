/* ===== SHOP JEREMIAH'S — shared JS (linked to live Shopify catalog) ===== */
const STORE = "https://shop.shopjeremiahs.com";
const FALLBACK = "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&q=70";

/* Live catalog — synced from Shopify Admin (47 active products) */
const PRODUCTS = [
  {id:"10-1-inch-tablet-pc-4gb-ram-android-12-0-tablet-pc-mtk6762-processor-rom-4g-network-for-business-education-gaming-pc", n:"10.1\" Android 12 Tablet PC — 4GB RAM, 4G Network", p:149.99, cat:"Electronics", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/666fd283-4d86-4f03-89c1-00f6194c5ecf.jpg?v=1785141157", sale:1},
  {id:"18k-gold-plated-hope-pendant-necklace-925-silver-with-zirconia", n:"18k Gold-Plated Hope Pendant Necklace — 925 Silver", p:29.99, cat:"Fashion & Jewelry", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/ea3e29ec-0bbf-493c-973b-3568fb0b5bfb.jpg?v=1784992812"},
  {id:"196pcs-diy-white-sports-car-building-blocks-speed-champions-cars-toy-building-sets-city-vehicle-building-bricks-for-kids-and-adults", n:"196-Pc White Sports Car Building Blocks Set", p:24.99, cat:"Toys", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/ec7f78e2-7677-47aa-9d94-d9fb32943e08.jpg?v=1785116978"},
  {id:"36l-outdoor-backpack-waterproof-daypack-travel-knapsack-for-hiking-camping-picnic-travel-school-spring-summer", n:"36L Waterproof Outdoor Backpack — Hiking & Travel", p:34.99, cat:"Auto & Outdoor", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/d861dd05-ffd3-4eaf-968e-9b62d73734dc.webp?v=1785116999", sale:1},
  {id:"4pcs-8x10in-botanical-plant-canvas-wall-art-framed-boho-wall-decor-for-bathroom-minimalist-aesthetic-bedroom-wall-art", n:"Botanical Canvas Wall Art — 4-Pc Framed Boho Set", p:34.99, cat:"Home & Kitchen", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/c03885d0-028e-4e21-aad4-b3284f05f2a7.jpg?v=1785118177"},
  {id:"6-pack-magnetic-cable-clips-magnetic-cord-organizer-adhesive-wire-holder-for-home-office-car-desk-nightstand-wall", n:"Magnetic Cable Clips — 6-Pack Cord Organizer", p:17.99, cat:"Auto & Outdoor", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/eec9be04-cd21-456b-9161-22c1a1340bf8.jpg?v=1785118407"},
  {id:"7-color-cordless-led-face-mask-for-wrinkle-acne-reducing-black", n:"7-Color Cordless LED Face Mask", p:59.99, cat:"Health & Beauty", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/fe176170-a037-4e94-8b60-ba75007281ae.webp?v=1785023263", sale:1},
  {id:"automatic-dog-ball-launcher-interactive-fetch-machine-with-6-balls", n:"Automatic Dog Ball Launcher with 6 Balls", p:79.99, cat:"Pets", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/b7b557e6-2ef4-44b8-8348-568dff412a19.jpg?v=1785116243"},
  {id:"bluetooth-earbuds-headset-5-3-wireless-noise-cancelling-tws-trucker-waterproof", n:"Bluetooth 5.3 Trucker Headset — Noise Cancelling", p:22.99, cat:"Electronics", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/d886a511-4942-4132-a023-0269048f3db5.jpg?v=1785022901"},
  {id:"car-vent-air-freshener-6-pack-new-car-scent-clips", n:"Car Vent Air Freshener Clips — 6-Pack New Car Scent", p:24.99, cat:"Auto & Outdoor", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/ffc2adb3-9543-4385-acf7-7f95116b3882.jpg?v=1784992456"},
  {id:"casual-vintage-leather-women-quartz-wrist-watch-gift-clock", n:"Vintage Leather Women's Quartz Wrist Watch", p:19.99, cat:"Fashion & Jewelry", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/4992d096-3410-495b-8271-ac370500cb9c.jpg?v=1785117518", sale:1},
  {id:"cordless-hair-straightener-brush-rechargeable-ionic-styling-comb", n:"Cordless Ionic Hair Straightener Brush", p:39.99, cat:"Health & Beauty", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/925bf888-4564-4be4-aaf6-d6c7d1f0c596.jpg?v=1785023430"},
  {id:"cordless-heated-eye-mask-silk-sleep-eye-compress-mask-for-dry-eyes-washable-type-c-electric-eye-heating-pad-with-3-temperature-20mins-auto-off-for-relax-eye-strain-improve-sleep", n:"Cordless Heated Eye Mask — Silk Sleep Compress", p:44.99, cat:"Health & Beauty", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/b72098b4-5492-4736-92e7-886f333095c5.jpg?v=1785118830"},
  {id:"dog-puzzle-slow-feeder-bowl-interactive-treat-dispenser", n:"Dog Puzzle Slow Feeder Bowl — Treat Dispenser", p:19.99, cat:"Pets", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/7dff704d-80c1-4d72-8ca6-058aadb5b875.jpg?v=1784993048"},
  {id:"flexible-ring-camera-phone-case", n:"Flexible Ring Camera Phone Case", p:24.99, cat:"Electronics", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/9350d394-4a69-4aac-b563-fab27d227fa3.jpg?v=1785118297"},
  {id:"foldable-magnetic-phone-stand-desk-car-mount-with-ring-grip", n:"Foldable Magnetic Phone Stand — Desk & Car Mount", p:12.99, cat:"Electronics", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/78c173c2-7c8b-4a8c-9af9-d33d4da8c8e1.jpg?v=1784989682", sale:1},
  {id:"garlic-masher-seasoning-grinder-stainless-steel-kitchen-tool", n:"Stainless Steel Garlic Masher & Seasoning Grinder", p:9.99, cat:"Home & Kitchen", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/928681985295.jpg?v=1785000763"},
  {id:"hand-press-vegetable-chopper-onion-garlic-salad-dicer", n:"Hand Press Vegetable Chopper & Dicer", p:24.99, cat:"Home & Kitchen", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/0f0fae91-57cc-46e1-85d5-d4789c5a4f74.jpg?v=1784989886"},
  {id:"heated-pet-water-bowl-74oz-waterproof-thermal-dish", n:"Heated Pet Water Bowl — 74oz Thermal Dish", p:42.99, cat:"Pets", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/d27b0c1a-05f9-4fac-811f-b2c1b74d463f.jpg?v=1785116876"},
  {id:"ice-face-roller-depuffing-facial-icing-tool-silicone", n:"Ice Face Roller — De-Puffing Facial Tool", p:14.99, cat:"Health & Beauty", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/67d05470-a8eb-48f3-8d99-73790af18c92.jpg?v=1784992925"},
  {id:"led-digital-wall-clock-15-7in-remote-control-alarm-temperature", n:"15.7\" LED Digital Wall Clock with Remote", p:34.99, cat:"Electronics", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/b5b52f82-7eef-4da5-91e2-40555460c827.jpg?v=1785022321"},
  {id:"led-motion-sensor-night-light-7-colors-rechargeable-battery-stair-light-wireless-magnetic-wall-lamp-cordless-led-wall-night-lights-for-steps-bedroom-hallway-courtyard-holiday-decor-2-pack", n:"LED Motion Sensor Night Light — 2-Pack Rechargeable", p:34.99, cat:"Home & Kitchen", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/bb0c93a8-582b-4f86-b2f9-6a6d093cafd0.webp?v=1785118117"},
  {id:"magnesium-complex-glycinate-citrate-malate-for-sleep-muscle-bone-60-caps", n:"Magnesium Complex — Sleep, Muscle & Bone, 60 Caps", p:24.99, cat:"Supplements & Fitness", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/e7f9b70e-ad9d-4ba4-a7e6-59916892ddf2.jpg?v=1784990641", sale:1},
  {id:"mens-short-sleeve-henley-polo-shirt-button-v-neck-9-colors", n:"Men's Henley Polo Shirt — 9 Colors", p:26.99, cat:"Fashion & Jewelry", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/9f033587-50a0-42c7-a39e-8c38833a0d33.jpg?v=1784998879"},
  {id:"mini-silicone-facial-cleansing-brush-electric-skin-care-massager", n:"Mini Silicone Facial Cleansing Brush", p:16.99, cat:"Health & Beauty", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/10ee42af-1f3f-4697-85f2-58dcb89ddad2.jpg?v=1785023117"},
  {id:"mini-stepper-with-resistance-bands-lcd-fitness-trainer", n:"Mini Stepper with Resistance Bands & LCD", p:79.99, cat:"Supplements & Fitness", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/d6416bc1-b45e-4366-b60e-428e1debc6bf.jpg?v=1785116960"},
  {id:"multi-functional-cat-scratcher-18-5x12x21-scratching-surface-tunnel-wooden-lounge", n:"Multi-Functional Cat Scratcher Lounge & Tunnel", p:69.99, cat:"Pets", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/6370ebb6-e30f-458d-9f59-3f12ebff3bea.webp?v=1785116780"},
  {id:"multifunctional-slotted-cooking-spoon-masher-strainer-spatula", n:"Slotted Cooking Spoon — Masher, Strainer & Spatula", p:12.99, cat:"Home & Kitchen", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/79350ee1-7117-43b5-805b-554f58210351.jpg?v=1785000614"},
  {id:"olive-oil-sprayer-bottle-leakproof-mister-for-cooking-bbq", n:"Leakproof Olive Oil Sprayer Bottle", p:16.99, cat:"Home & Kitchen", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/6513610177776.jpg?v=1785000446"},
  {id:"pure-himalayan-shilajit-gummies-withashwagandha-gokshura-other-herbs-l-noadded-sugar-l-60-chewables-edible-supplement", n:"Himalayan Shilajit Gummies with Ashwagandha — 60 Ct", p:19.99, cat:"Supplements & Fitness", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/e61c6f53-e378-4ee0-bde7-4c3c12f332ea.jpg?v=1785118735", sale:1},
  {id:"qi-wireless-charging-pad-ultra-slim-5w-fast-charger", n:"Qi Wireless Charging Pad — Ultra Slim 5W", p:18.99, cat:"Electronics", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/7b80a5e6-2987-4b70-9c4a-0001bff41c95.jpg?v=1785022534"},
  {id:"rc-tank-toys-four-wheel-drive-remote-control-car-2-4g-gesture-control-water-bomb", n:"RC Tank Toy — 4WD Gesture Control, Water Bomb", p:79.99, cat:"Toys", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/05aee0df-e7a7-444f-bd1e-8ffa1dd17fd6.jpg?v=1785117431"},
  {id:"resistance-bands-5-piece-set-home-workout-exercise-bands", n:"Resistance Bands 5-Piece Home Workout Set", p:24.99, cat:"Supplements & Fitness", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/c930599c-512e-4691-bba8-7b54b8815d71.jpg?v=1784993136", sale:1},
  {id:"rocking-horse-kids-plush-ride-on-toy-nursery-rhyme-music-18-36-months-light-brown-white-perfect-gift-for-toddlers", n:"Kids Plush Rocking Horse with Music", p:34.99, cat:"Toys", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/78c70ebf-9f77-4979-938b-030b7f45a0b7.jpg?v=1785117043"},
  {id:"sea-moss-shilajit-bundle-15-in-1-8-in-1-with-ashwagandha-60-caps-each", n:"Sea Moss & Shilajit Bundle with Ashwagandha", p:59.99, cat:"Supplements & Fitness", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/d16ca361-2394-4dfe-b37b-0f155301a9ec.jpg?v=1784990515", sale:1},
  {id:"selfie-stick-tripod-with-bluetooth-remote-desktop-phone-stand", n:"Selfie Stick Tripod with Bluetooth Remote", p:19.99, cat:"Electronics", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/1956960441410523136.png?v=1785022779"},
  {id:"senbono-men-smart-watch-round-big-screen-wireless-dial-answer-call-fitness-tracker-outdoor-sports-smartwatch", n:"SENBONO Men's Smart Watch — Calls & Fitness Tracking", p:49.99, cat:"Fashion & Jewelry", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/ac44b1fc-d181-4917-9d59-8afde92bbf21.jpg?v=1785117613"},
  {id:"simple-color-matching-copper-ring-fashion-cross-evil-rings-for-women-girl-finger-accessories-party-jewelry-gift", n:"Copper Cross Fashion Ring for Women", p:12.99, cat:"Fashion & Jewelry", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/d7517b10-c015-48fe-aeb7-cdf4cc1295ab.jpg?v=1785117894"},
  {id:"smart-ai-bluetooth-glasses-with-magnetic-interchangeable-lenses-uv-blue-light-night-vision-open-ear-speakers-touch-control-8h-battery", n:"Smart AI Bluetooth Glasses — Open-Ear Speakers", p:44.99, cat:"Electronics", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/18a39f26-1b39-4837-b622-8ff6dccb9e9e.jpg?v=1785141203", sale:1},
  {id:"smart-rgb-led-strip-lights-app-remote-control-music-sync", n:"Smart RGB LED Strip Lights — App & Music Sync", p:25.99, cat:"Home & Kitchen", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/3510cd94-3266-4964-a37c-14898cb820f1.jpg?v=1784989959"},
  {id:"solar-portable-camping-lantern-tent-lantern-rechargeable-hiking-lantern", n:"Solar Rechargeable Camping Lantern", p:34.99, cat:"Auto & Outdoor", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/d01b94c0-e3d3-43d0-b8b8-89974380aadf.jpg?v=1785116989"},
  {id:"sports-car-building-blocks-set-337-pieces-kids-adults", n:"337-Pc Sports Car Building Blocks Set", p:24.99, cat:"Toys", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/4b56a64c-167f-4404-9879-479fb6a778d9.jpg?v=1784993362"},
  {id:"sugar-free-elderberry-sea-moss-gummies-immune-support-daily-wellness-energy-boost-supplement-60-count", n:"Sugar-Free Elderberry Sea Moss Gummies — 60 Ct", p:19.99, cat:"Supplements & Fitness", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/7ce2b093-e0d4-4a0e-a7fe-428192a422c9.jpg?v=1785140694"},
  {id:"water-ripple-crystal-lamp-16-color-led-ambient-night-light", n:"Water Ripple Crystal Lamp — 16-Color LED", p:21.99, cat:"Home & Kitchen", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/8f18ef2e-6786-429b-8159-7ae9d4db7b21_trans.jpg?v=1784989007"},
  {id:"wireless-earbuds-bluetooth-5-1-ipx7-waterproof-led-charging-case", n:"Wireless Earbuds Bluetooth 5.1 — IPX7, LED Case", p:34.99, cat:"Electronics", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/0eca23c1-386d-4e74-856c-fc06032e4934.jpg?v=1784989805", sale:1},
  {id:"womens-hooded-sweatshirt-drawstring-pullover-hoodie-with-pockets", n:"Women's Hooded Drawstring Sweatshirt", p:32.99, cat:"Fashion & Jewelry", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/38c995e9-79b9-4e55-b294-f2ffb7a59b3f.jpg?v=1784999066"},
  {id:"womens-slogan-tee-round-neck-short-sleeve-graphic-t-shirt", n:"Women's Slogan Graphic Tee", p:19.99, cat:"Fashion & Jewelry", img:"https://cdn.shopify.com/s/files/1/0696/3019/7837/files/0daa55b6-2df4-47d1-9b63-93c0d0fb256e.jpg?v=1784999253"}
];
function pImg(x){ return x.img || FALLBACK; }
function money(x){ return (x.from?'From ':'')+'$'+x.p.toFixed(2); }
function liveUrl(x){ return STORE+"/products/"+x.id; }

/* ================= CART ================= */
const Cart = {
  key: 'sj_cart',
  read(){ try{ return JSON.parse(localStorage.getItem(this.key))||{}; }catch(e){ return {}; } },
  write(c){ localStorage.setItem(this.key, JSON.stringify(c)); this.refresh(); },
  add(id, qty=1){ const c=this.read(); c[id]=(c[id]||0)+qty; this.write(c); this.open(); },
  setQty(id, qty){ const c=this.read(); if(qty<=0) delete c[id]; else c[id]=qty; this.write(c); },
  remove(id){ const c=this.read(); delete c[id]; this.write(c); },
  count(){ return Object.values(this.read()).reduce((a,b)=>a+b,0); },
  total(){ const c=this.read(); return Object.entries(c).reduce((sum,[id,q])=>{ const p=PRODUCTS.find(x=>x.id===id); return sum+(p?p.p*q:0); },0); },
  refresh(){
    const badge=document.querySelector('.cart-count');
    if(badge){ const n=this.count(); badge.textContent=n; badge.classList.toggle('empty', n===0); }
    const box=document.getElementById('cdItems'); if(!box) return;
    const c=this.read(); const entries=Object.entries(c);
    if(!entries.length){ box.innerHTML='<div class="cd-empty">Your cart is empty.<br>Add something you love!</div>'; }
    else box.innerHTML = entries.map(([id,q])=>{ const x=PRODUCTS.find(p=>p.id===id); if(!x) return '';
      return `<div class="cd-item">
        <div class="ci-img" style="background-image:url('${pImg(x)}')"></div>
        <div class="ci-info">
          <a href="product.html?id=${x.id}">${x.n}</a>
          <div class="ci-price">$${(x.p*q).toFixed(2)}</div>
          <div class="ci-controls">
            <div class="ci-qty"><button data-cq="-1" data-cid="${id}">−</button><span>${q}</span><button data-cq="1" data-cid="${id}">+</button></div>
            <button class="ci-remove" data-crm="${id}">Remove</button>
          </div>
        </div></div>`; }).join('');
    const tot=document.getElementById('cdTotal'); if(tot) tot.textContent='$'+this.total().toFixed(2);
  },
  open(){ document.getElementById('cartDrawer')?.classList.add('open'); document.getElementById('scrim')?.classList.add('open'); this.refresh(); },
  close(){ document.getElementById('cartDrawer')?.classList.remove('open'); document.getElementById('scrim')?.classList.remove('open'); }
};

function initCart(){
  // inject drawer
  const d=document.createElement('div'); d.className='cart-drawer'; d.id='cartDrawer';
  d.innerHTML=`<div class="cd-head"><h3>Your Cart</h3><button class="cd-close" aria-label="Close cart">✕</button></div>
    <div class="cd-items" id="cdItems"></div>
    <div class="cd-foot">
      <div class="cd-total"><span>Subtotal</span><span id="cdTotal">$0.00</span></div>
      <a class="btn orange" href="${STORE}/cart" target="_blank" rel="noopener">Checkout on Store ↗</a>
      <div class="cd-note">Demo cart — checkout continues securely on the live store.</div>
    </div>`;
  document.body.appendChild(d);
  d.querySelector('.cd-close').onclick=()=>Cart.close();
  // wire header cart icon
  const cartBtn=document.querySelector('.nav-icons [aria-label="Cart"]');
  if(cartBtn){ cartBtn.setAttribute('href','#'); cartBtn.onclick=e=>{ e.preventDefault(); Cart.open(); }; }
  // delegation: add buttons, qty, remove
  document.addEventListener('click', e=>{
    const t=e.target;
    if(t.dataset.add){ Cart.add(t.dataset.add); t.classList.add('added'); setTimeout(()=>t.classList.remove('added'),500); }
    if(t.dataset.cq){ const c=Cart.read(); Cart.setQty(t.dataset.cid, (c[t.dataset.cid]||1)+ +t.dataset.cq); }
    if(t.dataset.crm){ Cart.remove(t.dataset.crm); }
  });
  Cart.refresh();
}

/* ================= SEARCH ================= */
function initSearch(){
  const o=document.createElement('div'); o.className='search-overlay'; o.id='searchOverlay';
  o.innerHTML=`<div class="so-panel">
    <div class="so-bar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
      <input type="text" id="soInput" placeholder="Search ${PRODUCTS.length} products…" autocomplete="off">
      <button class="so-close" aria-label="Close search">✕</button>
    </div>
    <div class="so-results" id="soResults"><div class="so-hint">Try “earbuds”, “magnesium”, “dog”…</div></div>
  </div>`;
  document.body.appendChild(o);
  const input=o.querySelector('#soInput'), results=o.querySelector('#soResults');
  function openS(){ o.classList.add('open'); setTimeout(()=>input.focus(),50); }
  function closeS(){ o.classList.remove('open'); input.value=''; results.innerHTML='<div class="so-hint">Try “earbuds”, “magnesium”, “dog”…</div>'; }
  o.addEventListener('click', e=>{ if(e.target===o) closeS(); });
  o.querySelector('.so-close').onclick=closeS;
  document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ closeS(); Cart.close(); } });
  input.addEventListener('input', ()=>{
    const q=input.value.trim().toLowerCase();
    if(!q){ results.innerHTML='<div class="so-hint">Try “earbuds”, “magnesium”, “dog”…</div>'; return; }
    const hits=PRODUCTS.filter(x=>x.n.toLowerCase().includes(q)||x.cat.toLowerCase().includes(q)).slice(0,8);
    results.innerHTML = hits.length
      ? hits.map(x=>`<a class="so-item" href="product.html?id=${x.id}">
          <div class="si-img" style="background-image:url('${pImg(x)}')"></div>
          <div class="si-name"><span class="si-cat">${x.cat}</span>${x.n}</div>
          <div class="si-price">$${x.p.toFixed(2)}</div></a>`).join('')
      : '<div class="so-hint">No matches — try another word.</div>';
  });
  const sBtn=document.querySelector('.nav-icons [aria-label="Search"]');
  if(sBtn) sBtn.onclick=openS;
}

/* ================= ACCOUNT ================= */
function initAccount(){
  const a=document.querySelector('.nav-icons [aria-label="Account"]');
  if(a){ a.setAttribute('href', STORE+'/account'); a.setAttribute('target','_blank'); a.setAttribute('rel','noopener'); }
}

function cardHTML(x){
  const badge = x.sold?'<span class="badge sold">Sold Out</span>':(x.sale?'<span class="badge sale">Sale</span>':'');
  const add = x.sold
    ? '<button class="add disabled" disabled aria-label="Sold out">✕</button>'
    : `<button class="add" data-add="${x.id}" aria-label="Add to cart"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" style="pointer-events:none"><path d="M12 5v14M5 12h14"/></svg></button>`;
  return `<div class="card">
    <a class="thumb" href="product.html?id=${x.id}">${badge}
      <div class="layer a" style="background-image:url('${pImg(x)}')"></div>
      <div class="layer b" style="background-image:url('${pImg(x)}')"></div>
    </a>
    <div class="body">
      <div class="cat">${x.cat}</div>
      <h3><a href="product.html?id=${x.id}">${x.n}</a></h3>
      <div class="row"><span class="p">${money(x)}</span>${add}</div>
    </div></div>`;
}

/* ---- Featured grid (home): a curated cross-category mix ---- */
function renderFeatured(){
  const g = document.getElementById('featGrid'); if(!g) return;
  const featuredIds = ["10-1-inch-tablet-pc-4gb-ram-android-12-0-tablet-pc-mtk6762-processor-rom-4g-network-for-business-education-gaming-pc",
    "automatic-dog-ball-launcher-interactive-fetch-machine-with-6-balls",
    "7-color-cordless-led-face-mask-for-wrinkle-acne-reducing-black",
    "sea-moss-shilajit-bundle-15-in-1-8-in-1-with-ashwagandha-60-caps-each",
    "smart-ai-bluetooth-glasses-with-magnetic-interchangeable-lenses-uv-blue-light-night-vision-open-ear-speakers-touch-control-8h-battery",
    "water-ripple-crystal-lamp-16-color-led-ambient-night-light",
    "senbono-men-smart-watch-round-big-screen-wireless-dial-answer-call-fitness-tracker-outdoor-sports-smartwatch",
    "36l-outdoor-backpack-waterproof-daypack-travel-knapsack-for-hiking-camping-picnic-travel-school-spring-summer"];
  const list = featuredIds.map(id=>PRODUCTS.find(p=>p.id===id)).filter(Boolean);
  g.innerHTML = list.map(cardHTML).join('');
}

/* ---- Ticker ---- */
function renderTicker(){
  const tk = document.getElementById('ticker'); if(!tk) return;
  const items = [...PRODUCTS, ...PRODUCTS];
  tk.innerHTML = items.map(x=>`
    <a class="tcard" href="product.html?id=${x.id}">
      <div class="img" style="background-image:url('${pImg(x)}')">${x.sale?'<span class="tag">Deal</span>':'<span class="tag" style="background:#7d8a6a">New</span>'}</div>
      <div class="info"><h4>${x.n}</h4><div class="price">${money(x)}</div></div>
    </a>`).join('');
}

/* ---- Shop page ---- */
function renderShop(){
  const grid = document.getElementById('shopGrid'); if(!grid) return;
  const countEl = document.getElementById('shopCount');
  const sortEl = document.getElementById('shopSort');
  const cats = [...document.querySelectorAll('.fopt input[data-cat]')];
  const avails = [...document.querySelectorAll('.fopt input[data-avail]')];
  function apply(){
    let list = PRODUCTS.slice();
    const activeCats = cats.filter(c=>c.checked).map(c=>c.dataset.cat);
    if(activeCats.length) list = list.filter(x=>activeCats.includes(x.cat));
    const activeAv = avails.filter(c=>c.checked).map(c=>c.dataset.avail);
    if(activeAv.length===1){ list = list.filter(x=> activeAv[0]==='in' ? !x.sold : x.sold ); }
    const s = sortEl ? sortEl.value : 'featured';
    if(s==='low') list.sort((a,b)=>a.p-b.p);
    else if(s==='high') list.sort((a,b)=>b.p-a.p);
    else if(s==='az') list.sort((a,b)=>a.n.localeCompare(b.n));
    grid.innerHTML = list.map(cardHTML).join('') || '<p style="padding:40px 0;color:#5c6353">No products match these filters.</p>';
    if(countEl) countEl.textContent = list.length + ' Products';
  }
  cats.concat(avails).forEach(c=>c.addEventListener('change',apply));
  if(sortEl) sortEl.addEventListener('change',apply);
  // pre-filter from ?c= category link
  const preCat = new URLSearchParams(location.search).get('c');
  if(preCat){ const box = cats.find(c=>c.dataset.cat===preCat); if(box) box.checked = true; }
  apply();
  const ft = document.getElementById('filterToggle');
  if(ft) ft.onclick = ()=>document.getElementById('filters').classList.toggle('open');
}

/* ---- Product detail page ---- */
function renderProduct(){
  const root = document.getElementById('pdRoot'); if(!root) return;
  const id = new URLSearchParams(location.search).get('id');
  const x = PRODUCTS.find(p=>p.id===id) || PRODUCTS[0];
  document.title = x.n + " — Shop Jeremiah's";
  const g1 = pImg(x);
  const stock = x.sold
    ? '<span class="pd-stock out"><span class="dotp"></span>Out of Stock</span>'
    : '<span class="pd-stock"><span class="dotp"></span>In Stock — Ships in 1 Business Day</span>';
  const priceCompare = x.sale ? `<small>$${(x.p*1.35).toFixed(2)}</small>` : '';
  const desc = "Brand new and quality-checked. " + x.n + " — part of our " + x.cat + " collection. Usually ships within 1 business day with free express worldwide shipping and a 30-day return policy.";
  root.innerHTML = `
    <div class="pd-gallery">
      <div class="main" id="pdMain" style="background-image:url('${g1}')"></div>
      <div class="pd-thumbs">
        <div class="t active" data-img="${g1}" style="background-image:url('${g1}')"></div>
      </div>
    </div>
    <div class="pd-info">
      <div class="cat">${x.cat}</div>
      <h1>${x.n}</h1>
      <div class="pd-rate"><span class="stars">★★★★★</span> 4.8 · Verified store reviews</div>
      <div class="pd-price">${money(x)} ${priceCompare}</div>
      ${stock}
      <p class="pd-desc">${desc}</p>
      <div class="pd-actions">
        <div class="qty"><button data-q="-1">−</button><span id="qtyVal">1</span><button data-q="1">+</button></div>
        <button class="btn" id="pdAddBtn">Add to Cart</button>
        <a class="btn orange" href="${liveUrl(x)}" target="_blank" rel="noopener">Buy on Store ↗</a>
      </div>
      <div class="pd-perks">
        <div class="pk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 13l2 8h10l2-8"/><path d="M3 13h18l-2-6H5z"/></svg>Free Shipping</div>
        <div class="pk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6z"/><path d="m9 12 2 2 4-4"/></svg>Quality Checked</div>
        <div class="pk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-9-9"/><path d="M21 4v5h-5"/></svg>30-Day Returns</div>
      </div>
      <div class="pd-meta">
        <span><b>Vendor:</b> Shop Jeremiah's</span>
        <span><b>Availability:</b> ${x.sold?'Out of stock':'In stock'}</span>
        <span><b>Category:</b> ${x.cat}</span>
        <span><b>Live listing:</b> <a href="${liveUrl(x)}" target="_blank" rel="noopener" style="color:var(--lime-d);font-weight:700">View live listing ↗</a></span>
      </div>
    </div>`;
  // qty
  let q=1; const qv=document.getElementById('qtyVal');
  root.querySelectorAll('.qty button').forEach(b=>b.onclick=()=>{q=Math.max(1,q+ +b.dataset.q);qv.textContent=q;});
  // add to cart
  const addBtn=document.getElementById('pdAddBtn');
  if(addBtn && !x.sold) addBtn.onclick=()=>{ Cart.add(x.id,q); addBtn.textContent='✓ Added'; setTimeout(()=>addBtn.textContent='Add to Cart',1600); };
  else if(addBtn){ addBtn.disabled=true; addBtn.style.opacity=.5; }
  // crumb name
  const cn=document.getElementById('crumbName'); if(cn) cn.textContent=x.n.split('—')[0].trim();
  // related
  const rel=document.getElementById('relatedGrid');
  if(rel){ rel.innerHTML = PRODUCTS.filter(p=>p.cat===x.cat && p.id!==x.id).slice(0,4).concat(PRODUCTS.filter(p=>p.id!==x.id)).slice(0,4).map(cardHTML).join(''); }
}

/* ---- Shared: header, drawer, hero, reveal, counters ---- */
function initShared(){
  const header=document.getElementById('header');
  if(header) addEventListener('scroll',()=>header.classList.toggle('shrink',scrollY>40));

  const burger=document.getElementById('burger'),drawer=document.getElementById('drawer'),scrim=document.getElementById('scrim');
  if(burger){
    const toggle=f=>{burger.classList.toggle('open',f);drawer.classList.toggle('open',f);scrim.classList.toggle('open',f);};
    burger.onclick=()=>toggle(!drawer.classList.contains('open'));
    scrim.onclick=()=>{ toggle(false); Cart.close(); };
    drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggle(false)));
  }

  // hero slideshow
  const slides=[...document.querySelectorAll('.hero .slide')];
  if(slides.length){
    const dotsBox=document.getElementById('hDots'); let cur=0,timer;
    slides.forEach((_,i)=>{const b=document.createElement('button');if(!i)b.className='active';b.onclick=()=>go(i);dotsBox.appendChild(b);});
    const dots=[...dotsBox.children];
    function go(i){slides[cur].classList.remove('active');dots[cur].classList.remove('active');cur=(i+slides.length)%slides.length;slides[cur].classList.add('active');dots[cur].classList.add('active');reset();}
    function reset(){clearInterval(timer);timer=setInterval(()=>go(cur+1),5500);}
    const nx=document.getElementById('hNext'),pv=document.getElementById('hPrev');
    if(nx)nx.onclick=()=>go(cur+1); if(pv)pv.onclick=()=>go(cur-1);
    reset();
  }

  // reveal
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // counters
  const cio=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    const el=e.target,to=+el.dataset.to,suf=el.dataset.suffix||'';
    let n=0;const step=to/60;
    const t=setInterval(()=>{n+=step;if(n>=to){n=to;clearInterval(t);}el.textContent=Math.floor(n).toLocaleString()+suf;},18);
    cio.unobserve(el);
  }),{threshold:.5});
  document.querySelectorAll('.stat .n').forEach(el=>cio.observe(el));

  // accordion
  document.querySelectorAll('.acc-item').forEach(it=>{
    const q=it.querySelector('.acc-q'), a=it.querySelector('.acc-a');
    q.addEventListener('click',()=>{
      const open=it.classList.contains('open');
      if(open){it.classList.remove('open');a.style.maxHeight=null;}
      else{it.classList.add('open');a.style.maxHeight=a.scrollHeight+'px';}
    });
  });

  // forms (demo)
  document.querySelectorAll('form[data-demo]').forEach(f=>f.addEventListener('submit',e=>{
    e.preventDefault(); const b=f.querySelector('button'); const t=b.textContent; b.textContent='✓ Thank you!'; setTimeout(()=>b.textContent=t,2500);
  }));

  renderFeatured(); renderTicker(); renderShop(); renderProduct();
  initCart(); initSearch(); initAccount();
}
document.addEventListener('DOMContentLoaded', initShared);
