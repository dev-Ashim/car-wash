// Builds the website into /public. Run:  node src/build.mjs
import { writeFileSync, readFileSync } from 'node:fs';
import c from './config.mjs';
import { oils, industrial } from './oils.mjs';

const wa = (t = 'Hello IS Enterprises, I have an enquiry.') => `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(t)}`;
const book = (type, item) => `contact.html?type=${type}${item ? '&amp;item=' + encodeURIComponent(item) : ''}#form`;
const tel = s => `<a href="tel:${s.phone}">${s.show}</a>`;
const ext = 'target="_blank" rel="noopener"';
const shops = [c.battery, c.wash];

const packs = [
  ['foam', 'Car Exterior Foam Wash', ['High-pressure dirt removal', 'Thick snow foam wash', 'Gentle microfiber hand wash', 'Wheel & alloy cleaning', 'Tyre dressing', 'Streak-free glass wipe']],
  ['interior', 'Car Interior Deep Cleaning', ['Dry and wet vacuuming', 'Seat & carpet shampooing', 'Roof liner cleaning', 'Dashboard & door panel sanitization', 'AC vent dusting']],
  ['detailing', 'Full Car Spa & Detailing', ['Exterior foam wash', 'Full interior deep cleaning', 'Underbody pressure wash', 'Engine bay degreasing', 'Protective wax polish']],
  ['bike', 'Bike & Scooter Deep Wash', ['High-pressure mud removal', 'Snow foam body wash', 'Chain & wheel degreasing', 'Air-blast drying', 'Gloss/matte body polishing']],
  ['addons', 'Add-On Protection', ['Rubbing & compounding for minor swirl marks', 'Dashboard UV polish', 'Headlight restoration', 'Anti-rust underbody treatment']],
];
const packPics = {
  foam: ['wash-foam', 'A foam-covered car being rinsed with a pressure washer'], interior: ['wash-interior', 'Wiping a leather car seat and console with a cloth'],
  detailing: ['wash-detailing', 'A gloved hand polishing a car door'], bike: ['wash-bike', 'Bikes in the IS Enterprises wash bay'], addons: ['wash-addons', 'Polishing around a car headlight'],
};
const options = {
  wash: [...packs.map(p => p[1]), 'Underbody & Engine Bay Wash'],
  battery: ['Car / SUV battery', 'Bike / scooter battery', 'Inverter / tubular battery', 'E-rickshaw / commercial battery', 'Old battery exchange', 'Home / office inverter', 'Solar panels or solar combo', 'Installation or maintenance', 'Engine oil', 'Gear oil, coolant or grease'],
};
const brands = [
  ['exide', 'Exide', 'Batteries, inverters and solar'], ['amaron', 'Amaron', 'Batteries and inverters'], ['massimo', 'Massimo', 'Batteries and inverters'],
  ['okaya', 'Okaya', 'Batteries, inverters and solar'], ['luminous', 'Luminous', 'Ask us for available models'], ['microtek', 'Microtek', 'Ask us for available models'],
];
const allBrands = [...brands, ['isoil', 'ISOIL', 'Engine oils, gear oils, coolant and grease']];
const nav = [
  ['index.html', 'Home'],
  ['batteries.html', 'Batteries & Brands', [['batteries.html#car', 'Car Batteries'], ['batteries.html#bike', 'Bike & Two-Wheeler Batteries'], ['batteries.html#inverter', 'Inverter & Tubular Batteries'], ['batteries.html#commercial', 'E-Rickshaw & Commercial Batteries'], ['batteries.html#exchange', 'Old Battery Exchange'], ...brands.map(b => ['brands.html#' + b[0], b[1] + ' Batteries'])]],
  ['inverters-solar.html', 'Inverters & Solar', [['inverters-solar.html#ups', 'Home & Office Inverters (UPS)'], ['inverters-solar.html#panels', 'Solar Panels'], ['inverters-solar.html#solar-batteries', 'Solar Batteries'], ['inverters-solar.html#hybrid', 'Solar Inverters & Hybrid Combos'], ['inverters-solar.html#installation', 'Installation & Maintenance'], ['inverters-solar.html#brands', 'Inverters & Solar by Brand']]],
  ['washing-center.html', 'Washing Center', [...packs.slice(0, 4).map(p => ['washing-center.html#' + p[0], p[1]]), ['washing-center.html#underbody', 'Underbody & Engine Bay Wash'], ['washing-center.html#addons', 'Add-On Protection']]],
  ['oils.html', 'ISOIL', [...oils.map(o => ['oils.html#' + o[0], o[1]]), ['oils.html#industrial', 'Industrial Oils & Greases']]],
  ['about.html', 'About Us', [['about.html#story', 'Our Story'], ['about.html#brands', 'Authorized Brand Partners'], ['about.html#gallery', 'Store Gallery'], ['about.html#promise', 'Quality Promise']]],
  ['contact.html', 'Contact Us', [['contact.html#form', 'Book a Wash / Battery Delivery'], ['contact.html#phone', 'Phone & WhatsApp'], ['contact.html#map', 'Address & Map']]],
];

const amp = s => s.replace(/&(?!\w+;)/g, '&amp;');
const ld = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [['Store', c.battery, 'I S Enterprises - Exide Battery House in Lucknow', 'battery-house'], ['AutoWash', c.wash, 'I.S. Car Washing Center', 'wash-centre']].map(([type, s, name, img]) => ({
    '@type': type, name, url: c.domain, image: `${c.domain}/assets/${img}.jpg`, telephone: s.phone, hasMap: s.map,
    address: { '@type': 'PostalAddress', streetAddress: 'New Sainani Vihar Market, Rajni Khand Road, Sainik Nagar, Telibagh', addressLocality: 'Lucknow', addressRegion: 'Uttar Pradesh', postalCode: '226002', addressCountry: 'IN' },
    geo: { '@type': 'GeoCoordinates', latitude: c.lat, longitude: c.lng },
  })),
});

const hero = (h1, text, pic, acts, home) => `<section class="hero${home ? ' home' : ''}"><div><h1>${h1}</h1><p>${text}</p><div class="acts">${acts}</div></div>${pic}</section>`;
const photo = (f, alt, w, h, lazy) => `<img src="assets/${f}.jpg" alt="${alt}" width="${w}" height="${h}"${lazy ? ' loading="lazy"' : ''}>`;
const washPic = l => photo('wash-centre', 'The IS Enterprises car and bike wash, with a white car in one bay and two bikes in the other', 1280, 960, l);
const batPic = l => photo('batteries', 'An Exide car battery and an Exide inverter battery', 1400, 933, l);
const wallPic = l => photo('wall-painting', 'Hand-painted yellow wall sign for I.S. Car Washing Centre with a red car and scooter', 1380, 700, l);
const housePic = l => photo('battery-house', 'Inside the battery house: shelves of stock with Exide, Amaron, Massimo and Okaya batteries in front', 562, 460, l);
const pic = (f, alt, l = 1) => photo(f, alt, 800, 600, l);
const logos = { exide: 'jpg', amaron: 'jpg', massimo: 'png', okaya: 'webp', luminous: 'svg', microtek: 'svg', isoil: 'png' };
const logo = ([id, name]) => `<span class="logo-tile ${id}"><img src="assets/logo-${id}.${logos[id]}" alt="${name}">${id === 'luminous' ? '<b aria-hidden="true">Luminous</b>' : ''}</span>`;
const brandList = `<ul class="brands">${brands.map(b => `<li><a href="brands.html#${b[0]}">${logo(b)}</a></li>`).join('')}</ul>`;
const cta = (h, p, acts) => `<section class="band dark"><h2>${h}</h2><p>${p}</p><div class="acts">${acts}</div></section>`;
const callBat = `<a class="btn y" href="tel:${c.battery.phone}">Call for Best Price</a>`;

const pages = {
  'index.html': ['IS Enterprises Lucknow: Batteries, Inverters, Solar & Car Wash', 'Genuine car, bike, inverter and solar batteries, inverters, solar panels, and professional car and bike washing in Telibagh, Lucknow.',
    hero('Powering Your Journey & Keeping Your Ride Spotless', 'Lucknow’s trusted destination for genuine Car, Bike, Inverter & Solar Batteries, High-Efficiency Inverters, Solar Panels, and Professional Car & Bike Deep Cleaning Services.', washPic(),
      `${callBat}<a class="btn o" href="${book('wash')}">Book Car/Bike Wash</a><a class="btn o" href="${wa()}" ${ext}>WhatsApp Inquiry</a>`, true) + `
<section class="shops">${shops.map(s => `<div><b>${s.label}</b><span>${s.hours}</span>${tel(s)}</div>`).join('')}</section>
<section class="band"><div class="split">${batPic(1)}<div><h2>Batteries for every vehicle and every power cut</h2><p>Reliable starting power for your vehicle, or long-lasting backup for your home and business.</p>
<ul class="links"><li><a href="batteries.html#car">Car & SUV batteries</a></li><li><a href="batteries.html#bike">Bike & scooter batteries</a></li><li><a href="batteries.html#inverter">Inverter & tall tubular batteries</a></li><li><a href="batteries.html#commercial">Commercial & e-rickshaw batteries</a></li><li><a href="batteries.html#exchange">Old battery exchange</a></li></ul></div></div></section>
<section class="band soft"><div class="split flip">${wallPic(1)}<div><h2>A showroom-fresh look for your car or bike</h2><p>High-pressure washers, pH-neutral snow foam and safe interior detailing tools clean every corner without harming your paint or upholstery.</p>
<ul class="links">${packs.map(p => `<li><a href="washing-center.html#${p[0]}">${p[1]}</a></li>`).join('')}</ul></div></div></section>
<section class="band"><div class="two"><div>${pic('solar-roof', 'Solar panels on the flat roof of an apartment building')}<h2>Inverters & solar</h2><p>Uninterrupted power and lower electricity bills, with complete kits for homes, shops and offices.</p><a class="btn o" href="inverters-solar.html">See inverters & solar</a></div>
<div>${photo('oil-hero', 'Engine oil being poured', 1280, 853, 1)}<h2>ISOIL oils & lubricants</h2><p>ISOIL oils for bikes, cars, tractors and trucks, with gear oil, coolant and grease.</p><a class="btn o" href="oils.html">See ISOIL oils</a></div></div></section>
<section class="band red"><h2>Authorized brand partners</h2>${brandList}<p>We deal strictly in 100% genuine, company-sealed products backed by official manufacturer warranties and hassle-free claim assistance.</p></section>
<section class="band"><h2>Why choose IS Enterprises?</h2><div class="why">${[
      ['Genuine products, best price', 'Direct sourcing from leading brands ensures authentic batteries, inverters, solar equipment and engine oils at competitive local prices.'],
      ['Complete power & auto care under one roof', 'From replacing a dead car battery to installing a home solar inverter or getting a complete interior deep clean, everything is available in one stop.'],
      ['Expert guidance & installation', 'Our technicians help you choose the right battery capacity or solar combo for your home, office or vehicle, with clean and safe installation.'],
      ['Old battery exchange', 'Get fair buyback value when exchanging your old automotive or inverter battery for a new one.'],
    ].map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></section>
<section class="band soft"><div class="rate"><div><div class="big">${c.rating}</div><div class="stars" role="img" aria-label="5 stars">★★★★★</div></div>
${shops.map(s => `<div><h3>${s.label}</h3><p>Rated ${c.rating} on Google</p><p><a href="${s.map}" ${ext}>Read the reviews</a><br><a href="${s.review}" ${ext}>Write a review</a></p></div>`).join('')}</div></section>` +
    cta('Visit us in Telibagh', c.address, `<a class="btn y" href="${c.battery.map}" ${ext}>Get Directions</a><a class="btn o" href="contact.html">Contact Us</a>`)],

  'batteries.html': ['Car, Bike & Inverter Batteries in Lucknow | IS Enterprises', 'Exide, Amaron, Massimo and Okaya batteries for cars, bikes, inverters, e-rickshaws and commercial vehicles in Telibagh, Lucknow. Old battery exchange.',
    hero('All types of batteries, from brands you trust', 'Whether you need reliable starting power for your vehicle or long-lasting backup for your home and business, IS Enterprises stocks a complete range of batteries from Exide, Amaron, Massimo, and Okaya.', batPic(), `${callBat}<a class="btn o" href="${book('battery')}">Request Battery Delivery</a>`) + `
<section class="band">${[
      ['car', 'Car & SUV batteries', 'High-cranking, maintenance-free batteries compatible with hatchbacks, sedans, SUVs, and luxury vehicles.', ['battery-car', 'Exide car battery'], 'Car / SUV battery'],
      ['bike', 'Bike & scooter batteries', 'Sealed VRLA and AGM two-wheeler batteries built for quick ignition and long service life.', ['battery-bike', 'A Hero Honda Splendor motorcycle'], 'Bike / scooter battery'],
      ['inverter', 'Inverter & tall tubular batteries', 'Deep-discharge tubular batteries engineered for frequent power cuts, faster charging, and extended backup hours.', ['battery-inverter', 'Exide inverter battery'], 'Inverter / tubular battery'],
      ['commercial', 'Commercial & e‑rickshaw batteries', 'Heavy-duty batteries designed for tractors, trucks, commercial fleets, and e-rickshaws.', ['battery-erickshaw', 'E-rickshaws carrying passengers in Uttar Pradesh'], 'E-rickshaw / commercial battery'],
    ].map(([id, h, p, b, o]) => `<div class="item" id="${id}">${pic(...b)}<div><h2>${h}</h2><p>${p}</p><p><a class="btn o" href="${book('battery', o)}">Ask for price</a></p></div></div>`).join('')}</section>
<section class="band soft" id="exchange"><h2>Exchange your old battery</h2><p>Get fair buyback value when exchanging your old automotive or inverter battery for a new one. Send us a photo of the old battery on WhatsApp, or bring it to the store.</p><p><b>IS Battery House:</b> ${c.address}</p><div class="acts"><a class="btn" href="${wa('Hello IS Enterprises, I want to exchange my old battery. I am sending a photo.')}" ${ext}>Send a Photo on WhatsApp</a><a class="btn o" href="${c.battery.location}" ${ext}>View Location</a></div></section>
<section class="band red" id="brands"><h2>Shop by brand</h2>${brandList}<p>Every battery is genuine and company-sealed, with the official manufacturer warranty and our help if you need to claim.</p></section>`],

  'inverters-solar.html': ['Inverters & Solar Power in Lucknow | IS Enterprises', 'Pure sine wave inverters, home UPS, solar panels, solar batteries and hybrid combos for homes, shops and offices in Lucknow.',
    hero('Uninterrupted power and lower electricity bills', 'Switch to our range of home inverters and solar energy systems. We supply complete kits tailored to residential homes, shops, and offices.', photo('solar-hero', 'A technician fitting solar panels', 1280, 853), `${callBat}<a class="btn o" href="${book('battery', 'Solar panels or solar combo')}">Ask About Solar</a>`) + `
<section class="band"><h2>What we supply</h2><div class="list sv">${[
      ['ups', ['solar-ups', 'Inverter mounted on a wall with its switches'], 'Pure sine wave inverters & home UPS', 'Safe for sensitive appliances like TVs, computers, refrigerators, and fans, offering noiseless operation and smart overload protection.'],
      ['panels', ['solar-roof', 'Solar panels on a flat roof'], 'Solar panels (mono & polycrystalline)', 'High-efficiency solar modules built to perform reliably in Indian weather conditions.'],
      ['solar-batteries', ['solar-bank', 'A bank of eight batteries on a stand'], 'Solar batteries', 'Specially designed C10-rated deep-cycle solar batteries that handle daily solar charging cycles efficiently.'],
      ['hybrid', ['solar-hybrid', 'Two solar inverters, each connected to a battery'], 'Solar inverters & combo systems', 'MPPT and PWM solar inverters that seamlessly switch between solar power, battery backup, and grid supply.'],
      ['installation', ['solar-install', 'An installer drilling a solar panel frame'], 'Installation & maintenance', 'Our technicians help you choose the right battery capacity or solar combo for your home or office, with clean and safe installation.'],
    ].map(([id, f, h, p]) => `<div id="${id}">${pic(...f)}<h3>${h}</h3><p>${p}</p></div>`).join('')}</div></section>
<section class="band red" id="brands"><h2>Choose by brand</h2>${brandList}<p>Exide and Okaya for inverters and solar, Amaron and Massimo for inverters. Ask us about current Luminous and Microtek models.</p></section>` +
    cta('Not sure what size you need?', 'Tell us which appliances you want to run and for how many hours. We will suggest a suitable inverter and battery.', `<a class="btn y" href="${wa('Hello IS Enterprises, please help me choose an inverter or solar system. I want to run: ')}" ${ext}>Ask on WhatsApp</a>`)],

  'brands.html': ['Exide, Amaron, Massimo, Okaya & ISOIL in Lucknow | IS Enterprises', 'Browse genuine Exide, Amaron, Massimo, Okaya, Luminous, Microtek and ISOIL products at IS Enterprises, Lucknow.',
    hero('Genuine products from seven leading brands', 'We deal strictly in 100% genuine, company-sealed products backed by official manufacturer warranties and hassle-free claim assistance.', housePic(), callBat) + `
<section class="band"><div class="list br">${allBrands.map(b => `<div id="${b[0]}">${logo(b)}<h2>${b[1]}</h2><p>${b[2]}</p>${b[0] === 'isoil' ? '<a class="btn o" href="oils.html">See ISOIL products</a>' : `<a class="btn o" href="${wa(`Hello IS Enterprises, I am looking for a ${b[1]} product.`)}" ${ext}>Ask for ${b[1]} price</a>`}</div>`).join('')}</div></section>`],

  'washing-center.html': ['Car & Bike Washing Center in Telibagh, Lucknow | IS Enterprises', 'Car foam wash, interior deep cleaning, full car detailing and bike deep wash in Telibagh, Lucknow. Walk in or book on WhatsApp.',
    hero('Car & bike washing and deep cleaning', 'Give your vehicle a showroom-fresh look at the IS Enterprises Washing Center. Using high-pressure washers, pH-neutral snow foam, and safe interior detailing tools, we clean every corner without harming your paint or upholstery.', washPic(), `<a class="btn y" href="${book('wash')}">Book Car/Bike Wash</a><a class="btn o" href="tel:${c.wash.phone}">Call ${c.wash.show}</a>`) + `
<section class="band"><h2>Service packages</h2><div class="list pk">${packs.map(([id, h, s]) => `<div id="${id}">${pic(...packPics[id])}<h3>${h}</h3><ul class="steps">${s.map(x => `<li>${x}</li>`).join('')}</ul><a class="btn o" href="${book('wash', h)}" aria-label="Book ${h}">Book</a></div>`).join('')}
<div id="underbody">${pic('wash-engine', 'Wiping down a car engine bay')}<h3>Underbody & Engine Bay Wash</h3><p>Underbody pressure wash and engine bay degreasing. Both are already included in the Full Car Spa.</p><a class="btn o" href="${book('wash', 'Underbody & Engine Bay Wash')}" aria-label="Book Underbody & Engine Bay Wash">Book</a></div></div></section>` +
    cta('Walk in, or book a time', `The washing center is open ${c.wash.hours}. For the price for your vehicle, call or send a WhatsApp message.</p><p><b>IS Car Washing:</b> ${c.address}`, `<a class="btn y" href="${book('wash')}">Book a Wash</a><a class="btn o" href="${c.wash.location}" ${ext}>View Location</a>`)],

  'oils.html': ['ISOIL Engine Oil, Gear Oil, Coolant & Grease in Lucknow | IS Enterprises', 'ISOIL engine oils for bikes, cars, diesel vehicles and tractors, with gear oil, coolant and grease, at IS Enterprises, Telibagh, Lucknow.',
    hero('ISOIL oils & lubricants', 'ISOIL oils for bikes, scooters, cars, diesel vehicles and tractors, along with gear oil, coolant, grease and industrial oils.', '<img class="fit" src="assets/oil/range.webp" alt="The ISOIL range: drums, buckets, cans and bottles of oil, coolant and grease" width="1300" height="932">', `${callBat}<a class="btn o" href="${wa('Hello IS Enterprises, I need oil for my vehicle: ')}" ${ext}>WhatsApp Inquiry</a>`) + `
<nav class="jump" aria-label="Oil types">${oils.map(o => `<a href="#${o[0]}">${o[1]}</a>`).join('')}<a href="#industrial">Industrial</a></nav>
${oils.map(([id, h, items], k) => `<section class="band oilband" id="${id}"><h2>${h}</h2><ul class="oils">${items.map(([f, n, g, sp, pk, u]) => `<li><img src="assets/oil/${f}.webp" alt="ISOIL ${n} ${g}" width="520" height="520" loading="lazy"><h3>${n}</h3><b>${g}</b><p>${sp}</p><p class="note">Packs (${u}): ${pk}</p><a href="${wa(`Hello IS Enterprises, please share the price of ISOIL ${n} (${g}).`)}" ${ext} aria-label="Ask price of ${n} ${g}">Ask price</a></li>`).join('')}</ul></section>`).join('\n')}
<section class="band soft" id="industrial"><h2>Industrial oils & greases</h2><div class="two">${industrial.map(([h, u, r]) => `<div><h3>${h}</h3><table><thead><tr><th>Product</th><th>Specification</th><th>Packs (${u})</th></tr></thead><tbody>${r.map(x => `<tr>${x.map(y => `<td>${y}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}</div></section>` +
    cta('Not sure which oil you need?', 'Check the grade in your vehicle’s owner manual, or send us your vehicle model. Ask us which pack sizes are in stock.', `<a class="btn y" href="${book('battery', 'Engine oil')}">Ask About Oil</a><a class="btn o" href="tel:${c.battery.phone}">Call ${c.battery.show}</a>`)],

  'about.html': ['About IS Enterprises, Lucknow', 'IS Enterprises is a battery house and car washing center in Telibagh, Lucknow, with genuine products at fair prices.',
    hero('Power for a better tomorrow', 'Genuine products, best price. That is the motto behind our battery house and car washing center in Lucknow.', wallPic(), '<a class="btn y" href="contact.html">Visit or Call Us</a>') + `
<section class="band" id="story"><div class="split" style="align-items:start"><div><h2>About IS Enterprises</h2><p>Based in Lucknow, IS Enterprises — Battery House & Car Washing Center is committed to delivering dependable power solutions and top-quality vehicle care. We combine trusted brands like Exide, Amaron, Massimo, and Okaya with attentive customer service.</p><p>Whether you are upgrading to solar power, replacing a vehicle battery, or pampering your car with a deep clean, we are your reliable local partner.</p></div>
<div id="promise"><h2>Our quality promise</h2><p>Every product we sell is 100% genuine and company-sealed, backed by the official manufacturer warranty.</p><p>If something goes wrong, we help you with the warranty claim.</p></div></div></section>
<section class="band red" id="brands"><h2>Authorized brand partners</h2>${brandList}</section>
<section class="band" id="gallery"><h2>Store gallery</h2><div class="gal"><figure>${washPic(1)}<figcaption>Car & bike wash</figcaption></figure><figure>${wallPic(1)}<figcaption>Our painted wall sign</figcaption></figure><figure>${housePic(1)}<figcaption>Battery house</figcaption></figure></div></section>`],

  'contact.html': ['Contact IS Enterprises: Book a Wash or Battery Delivery', 'Call, WhatsApp or visit IS Enterprises in New Sainani Vihar Market, Rajni Khand Road, Telibagh, Lucknow.', `
<section class="band red" style="padding-block:44px"><h1 style="margin:0">Book a wash or ask for a battery</h1></section>
<section class="band" id="form"><div class="split" style="align-items:start"><form id="enquiry" data-wa="${c.whatsapp}" data-options='${JSON.stringify(options)}'>
<fieldset><legend>I want to</legend><label><input type="radio" name="type" value="wash" id="t-wash" checked><span>Book a wash</span></label><label><input type="radio" name="type" value="battery" id="t-bat"><span>Buy a product</span></label></fieldset>
<label class="h" for="name">Your name<input id="name" name="name" required autocomplete="name"></label>
<label class="h" for="mobile">Mobile number<input id="mobile" name="phone" type="tel" required autocomplete="tel" pattern="[0-9+ ]{10,16}" title="Enter a 10-digit mobile number"></label>
<label for="product"><span id="l-item">Wash package</span><select id="product" name="product"></select></label>
<label class="h" for="vehicle"><span id="l-vehicle">Vehicle model</span><input id="vehicle" name="vehicle"></label>
<label class="h" for="date">Preferred day<input id="date" name="date" type="date"></label>
<label for="area" id="area-row" hidden>Delivery area in Lucknow<input id="area" name="area"></label>
<label for="note">Anything else (optional)<textarea id="note" name="note" rows="3"></textarea></label>
<button class="btn">Send on WhatsApp</button><p class="note">This opens WhatsApp with your details filled in. Press send there, and we will confirm the time and price.</p></form>
<div id="phone">${shops.map(s => `<h2>${s.label}</h2><p style="margin-bottom:34px"><a class="tel" href="tel:${s.phone}">${s.show}</a><br>${s.hours}<br><a href="${s.map}" ${ext}>Open in Google Maps</a></p>`).join('')}
<h3>WhatsApp</h3><p><a href="${wa()}" ${ext}>Chat with us on WhatsApp</a></p>${c.email && `<h3>Email</h3><p><a href="mailto:${c.email}">${c.email}</a></p>`}<h3>Address</h3><p>${c.address}</p></div></div></section>
<section id="map"><iframe title="Map showing IS Enterprises in Telibagh, Lucknow" loading="lazy" src="https://www.google.com/maps?q=${c.lat},${c.lng}&z=16&output=embed"></iframe></section>`],
};

const esc = t => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const credits = Object.values(JSON.parse(readFileSync(new URL('./photo-credits.json', import.meta.url))));
pages['photo-credits.html'] = ['Photo credits | IS Enterprises', 'Credits and licences for the photos used on this website.', `
<section class="band"><h1>Photo credits</h1><p>Photos of our shop, wash bays, wall sign and Exide batteries come from our Google Business listings. Oil product photos are from the ISOIL brochure. The photos below are illustrative, come from Wikimedia Commons, and have been cropped and resized. Cropped versions of share-alike photos are available under the same licence.</p>
<ul class="credits">${credits.map(x => `<li><a href="${esc(x.page)}" ${ext}>${esc(x.title)}</a> by ${esc(x.artist || 'unknown author')}, ${x.licurl ? `<a href="${esc(x.licurl)}" ${ext}>${esc(x.lic)}</a>` : esc(x.lic)}</li>`).join('')}</ul></section>`];

const chev = '<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const header = file => `<a class="skip" href="#main">Skip to content</a>
<header><a class="logo" href="index.html"><img src="assets/logo.png" alt="${c.name}, ${c.tagline}" width="720" height="159"></a><button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main"><ul>${nav.map(([h, t, s]) => `<li><a href="${h}"${h === file ? ' aria-current="page"' : ''}>${t}</a>${s ? `<button aria-expanded="false" aria-label="Show ${t} menu">${chev}</button><ul>${s.map(([a, b]) => `<li><a href="${a}">${b}</a></li>`).join('')}</ul>` : ''}</li>`).join('\n')}</ul></nav></header>`;
const quick = [['index.html', 'Home'], ['batteries.html', 'Batteries'], ['inverters-solar.html', 'Inverters & Solar'], ['washing-center.html', 'Car & Bike Wash'], ['oils.html', 'ISOIL Oils'], ['about.html', 'About Us'], ['contact.html', 'Contact Us']];
const footer = `<footer class="band"><div class="foot"><div><img src="assets/logo.png" alt="" width="720" height="159" loading="lazy"><p>${c.address}</p></div>
<nav aria-label="Footer"><h2>Quick links</h2><ul>${quick.map(l => `<li><a href="${l[0]}">${l[1]}</a></li>`).join('')}</ul></nav>
<div>${shops.map(s => `<h2>${s.footer}</h2><p>${tel(s)}<br>${s.hours}</p>`).join('')}<p><a href="${wa()}" ${ext}>WhatsApp</a>${c.email && `<br><a href="mailto:${c.email}">${c.email}</a>`}</p></div></div>
<p class="copy">© ${new Date().getFullYear()} ${c.name} — ${c.tagline}. Brand names and logos belong to their respective owners. <a href="photo-credits.html">Photo credits</a></p><p class="by">Powered by <a href="https://upgrate.in/" ${ext}><img src="assets/logo-upgrate.png" alt="Upgrate" width="459" height="174" loading="lazy"></a></p></footer>
<div class="bar"><a href="tel:${c.battery.phone}">Call</a><a href="${wa()}" ${ext}>WhatsApp</a><a href="${book('wash')}">Book Wash</a></div>`;

const out = (f, s) => writeFileSync(new URL('../public/' + f, import.meta.url), s);
for (const [file, [title, desc, body]] of Object.entries(pages)) {
  const url = `${c.domain}/${file === 'index.html' ? '' : file}`;
  out(file, amp(`<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${c.domain}/assets/wash-centre.jpg"><meta name="theme-color" content="#ac0000">
<link rel="icon" href="assets/favicon.svg"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=League+Spartan:wght@700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="assets/style.css">
${file === 'index.html' ? `<script type="application/ld+json">${ld}</script>` : ''}</head>
<body>${header(file)}
<main id="main">${body}</main>
${footer}<script src="assets/site.js"></script></body></html>
`));
}
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(pages).map(f => `<url><loc>${c.domain}/${f === 'index.html' ? '' : f}</loc></url>`).join('')}</urlset>\n`);
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${c.domain}/sitemap.xml\n`);
console.log('Built', Object.keys(pages).length, 'pages');
