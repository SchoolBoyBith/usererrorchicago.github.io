(function () {
  'use strict';

  /* ── REPLACE THESE WITH YOUR FORMSPREE FORM IDs ── */
  var SCHEDULE_FORM_ID = 'xnjyygvd';
  var CONTACT_FORM_ID  = 'xnjyygvd';
  /* ─────────────────────────────────────────────── */

  var selectedTime = '';

  /* ── TESTIMONIALS ──
     To add a review: copy one line below, paste it in, and edit the text/name/stars.
     stars: number from 1-5. That's it, no HTML needed. ── */
  var TESTIMONIALS = [
    { quote: 'Brought in my PS5 for a Liquid Metal replacement. Got it within the hour and my console is back to normal. Thank you Grant.', name: 'Sentric', stars: 5 },
    { quote: 'Grant was amazing to work with and made sure I understood what was happening and when. I gave him a winwing throttle (something not very common) with liquid damage and he was up for the challenge. In just 4 days he opened it up and cleaned it, and it works like it is brand new. He picked it up and dropped it off from my house. 10/10 would recommend.', name: 'Ayden "Shriker" Villalobos', stars: 5 },
    { quote: 'Absolutely amazing service. Had the backlight go out on my laptop and Grant got it fixed up for me no problem. Service overall was quick, well priced, and excellently communicated every step of the way. Definitely gonna be my future go to.', name: 'Logan Bleeker', stars: 5 }
  ];

  function renderTestimonials() {
    var mount = document.getElementById('ue-testimonials');
    if (!mount) return;
    mount.innerHTML = TESTIMONIALS.map(function(t) {
      var filled = Math.max(0, Math.min(5, t.stars));
      var stars = '★'.repeat(filled) + '☆'.repeat(5 - filled);
      var safeQuote = String(t.quote).replace(/</g, '&lt;');
      var safeName = String(t.name).replace(/</g, '&lt;');
      return '<div class="testimonial-card fade-up">' +
        '<div class="testimonial-stars" aria-label="' + t.stars + ' out of 5 stars">' + stars + '</div>' +
        '<p class="testimonial-quote">' + safeQuote + '</p>' +
        '<p class="testimonial-author">— ' + safeName + '</p>' +
      '</div>';
    }).join('');
  }

  /* ── SERVICE DATA ──
     brand: playstation | xbox | nintendo | handheldpc | controller | laptop | retro
     legacy: true for older/discontinued devices, shown in a nested "Legacy" section ── */
  var SERVICES = [
    { brand:'playstation', group:'PS5', name:'HDMI port replacement', price:'$100' },
    { brand:'playstation', group:'PS5', name:'Cleaning & thermal paste replacement', price:'$65' },
    { brand:'playstation', group:'PS5', name:'SSD upgrade (drive not included)', price:'$49' },
    { brand:'playstation', group:'PS5', name:'Disc drive repair (cleaning, lens, tray/gear issues)', price:'$85' },
    { brand:'playstation', group:'PS5', name:'Disc drive replacement (original drive required)', price:'$135' },
    { brand:'playstation', group:'PS5', name:'Power / board-level repair', price:'From $40 diag', diag:true },
    { brand:'playstation', group:'PS4', name:'HDMI port replacement', price:'$85' },
    { brand:'playstation', group:'PS4', name:'Cleaning & thermal paste replacement', price:'$55' },
    { brand:'playstation', group:'PS4', name:'USB port replacement', price:'$55' },
    { brand:'playstation', group:'PS4', name:'Disc drive repair / replacement', price:'$75' },
    { brand:'playstation', group:'PS4', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'xbox', group:'Xbox Series X', name:'HDMI port replacement', price:'$100' },
    { brand:'xbox', group:'Xbox Series X', name:'Cleaning & thermal paste replacement', price:'$65' },
    { brand:'xbox', group:'Xbox Series X', name:'Disc drive repair (cleaning, lens, tray/gear issues)', price:'$80' },
    { brand:'xbox', group:'Xbox Series X', name:'Disc drive replacement (original drive required)', price:'$115' },
    { brand:'xbox', group:'Xbox Series X', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'xbox', group:'Xbox Series S', name:'HDMI port replacement', price:'$90' },
    { brand:'xbox', group:'Xbox Series S', name:'Cleaning & thermal paste replacement', price:'$65' },
    { brand:'xbox', group:'Xbox Series S', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'xbox', group:'Xbox One', name:'HDMI port replacement', price:'$85' },
    { brand:'xbox', group:'Xbox One', name:'Cleaning & thermal paste replacement', price:'$55' },
    { brand:'xbox', group:'Xbox One', name:'USB port replacement', price:'$50' },
    { brand:'xbox', group:'Xbox One', name:'Disc drive repair (cleaning, lens, tray/gear issues)', price:'$65' },
    { brand:'xbox', group:'Xbox One', name:'Disc drive replacement (original drive/PCB required)', price:'$90' },
    { brand:'xbox', group:'Xbox One', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', group:'Nintendo Switch 2', name:'Screen replacement', price:'$149' },
    { brand:'nintendo', group:'Nintendo Switch 2', name:'Charging port replacement', price:'$75' },
    { brand:'nintendo', group:'Nintendo Switch 2', name:'Battery replacement', price:'$65' },
    { brand:'nintendo', group:'Nintendo Switch 2', name:'Joy-Con 2 stick drift — per side', price:'$45' },
    { brand:'nintendo', group:'Nintendo Switch 2', name:'Joy-Con 2 stick drift — both', price:'$75' },
    { brand:'nintendo', group:'Nintendo Switch 2', name:'Motherboard / board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', group:'Nintendo Switch OLED', name:'Screen replacement', price:'$139' },
    { brand:'nintendo', group:'Nintendo Switch OLED', name:'Charging port replacement', price:'$65' },
    { brand:'nintendo', group:'Nintendo Switch OLED', name:'Battery replacement', price:'$55' },
    { brand:'nintendo', group:'Nintendo Switch OLED', name:'Joy-Con drift — per side', price:'$40' },
    { brand:'nintendo', group:'Nintendo Switch OLED', name:'Joy-Con drift — both', price:'$70' },
    { brand:'nintendo', group:'Nintendo Switch OLED', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', group:'Nintendo Switch V1 / V2', name:'Screen replacement', price:'$89' },
    { brand:'nintendo', group:'Nintendo Switch V1 / V2', name:'Charging port replacement', price:'$55' },
    { brand:'nintendo', group:'Nintendo Switch V1 / V2', name:'Battery replacement', price:'$49' },
    { brand:'nintendo', group:'Nintendo Switch V1 / V2', name:'Joy-Con drift — per side', price:'$45' },
    { brand:'nintendo', group:'Nintendo Switch V1 / V2', name:'Joy-Con drift — both', price:'$75' },
    { brand:'nintendo', group:'Nintendo Switch V1 / V2', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', group:'Nintendo Switch Lite', name:'Screen replacement', price:'$85' },
    { brand:'nintendo', group:'Nintendo Switch Lite', name:'Charging port replacement', price:'$50' },
    { brand:'nintendo', group:'Nintendo Switch Lite', name:'Battery replacement', price:'$49' },
    { brand:'nintendo', group:'Nintendo Switch Lite', name:'Stick drift — per side', price:'$50' },
    { brand:'nintendo', group:'Nintendo Switch Lite', name:'Stick drift — both', price:'$85' },
    { brand:'nintendo', group:'Nintendo Switch Lite', name:'OSOD / board-level repair', price:'From $40 diag', diag:true },
    { brand:'handheldpc', group:'Steam Deck', name:'Screen replacement', price:'$119' },
    { brand:'handheldpc', group:'Steam Deck', name:'USB-C charging port replacement', price:'$110' },
    { brand:'handheldpc', group:'Steam Deck', name:'Battery replacement', price:'$79' },
    { brand:'handheldpc', group:'Steam Deck', name:'Stick drift — per side', price:'$45' },
    { brand:'handheldpc', group:'Steam Deck', name:'Stick drift — both', price:'$80' },
    { brand:'handheldpc', group:'Steam Deck', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'handheldpc', group:'ASUS ROG Ally / Ally X', name:'Screen replacement', price:'$129' },
    { brand:'handheldpc', group:'ASUS ROG Ally / Ally X', name:'USB-C charging port replacement', price:'$120' },
    { brand:'handheldpc', group:'ASUS ROG Ally / Ally X', name:'Battery replacement', price:'$85' },
    { brand:'handheldpc', group:'ASUS ROG Ally / Ally X', name:'Stick drift — per side', price:'$50' },
    { brand:'handheldpc', group:'ASUS ROG Ally / Ally X', name:'Stick drift — both', price:'$90' },
    { brand:'handheldpc', group:'ASUS ROG Ally / Ally X', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'handheldpc', group:'Lenovo Legion Go / Go S', name:'Screen replacement', price:'$129' },
    { brand:'handheldpc', group:'Lenovo Legion Go / Go S', name:'USB-C charging port replacement', price:'$120' },
    { brand:'handheldpc', group:'Lenovo Legion Go / Go S', name:'Battery replacement', price:'$85' },
    { brand:'handheldpc', group:'Lenovo Legion Go / Go S', name:'Stick drift — per side', price:'$50' },
    { brand:'handheldpc', group:'Lenovo Legion Go / Go S', name:'Stick drift — both', price:'$90' },
    { brand:'handheldpc', group:'Lenovo Legion Go / Go S', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'handheldpc', group:'MSI Claw / Claw 8 AI+', name:'Screen replacement', price:'$129' },
    { brand:'handheldpc', group:'MSI Claw / Claw 8 AI+', name:'USB-C charging port replacement', price:'$120' },
    { brand:'handheldpc', group:'MSI Claw / Claw 8 AI+', name:'Battery replacement', price:'$85' },
    { brand:'handheldpc', group:'MSI Claw / Claw 8 AI+', name:'Stick drift — per side', price:'$50' },
    { brand:'handheldpc', group:'MSI Claw / Claw 8 AI+', name:'Stick drift — both', price:'$90' },
    { brand:'handheldpc', group:'MSI Claw / Claw 8 AI+', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'handheldpc', group:'Other Handheld PCs (GPD, AYANEO, etc.)', name:'Screen replacement', price:'From $99' },
    { brand:'handheldpc', group:'Other Handheld PCs (GPD, AYANEO, etc.)', name:'Charging port replacement', price:'From $95' },
    { brand:'handheldpc', group:'Other Handheld PCs (GPD, AYANEO, etc.)', name:'Battery replacement', price:'From $75' },
    { brand:'handheldpc', group:'Other Handheld PCs (GPD, AYANEO, etc.)', name:'Stick drift — per side', price:'From $50' },
    { brand:'handheldpc', group:'Other Handheld PCs (GPD, AYANEO, etc.)', name:'Stick drift — both', price:'From $90' },
    { brand:'handheldpc', group:'Other Handheld PCs (GPD, AYANEO, etc.)', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'controller', group:'PlayStation Controllers', name:'DualSense drift / button repair', price:'$55' },
    { brand:'controller', group:'PlayStation Controllers', name:'DualSense trigger / haptic repair', price:'$65' },
    { brand:'controller', group:'PlayStation Controllers', name:'DualSense charging port replacement', price:'$45' },
    { brand:'controller', group:'Xbox Controllers', name:'Xbox Series controller drift', price:'$55' },
    { brand:'controller', group:'Xbox Controllers', name:'Xbox Series controller charging port replacement', price:'$45' },
    { brand:'controller', group:'Nintendo Controllers', name:'Joy-Con 2 drift — per side', price:'$45' },
    { brand:'controller', group:'Nintendo Controllers', name:'Joy-Con 2 drift — both', price:'$75' },
    { brand:'controller', group:'Nintendo Controllers', name:'Joy-Con (original) drift — per side', price:'$40' },
    { brand:'controller', group:'Nintendo Controllers', name:'Joy-Con (original) drift — both', price:'$70' },
    { brand:'laptop', group:'Laptop / Desktop', name:'Screen replacement', price:'From $89' },
    { brand:'laptop', group:'Laptop / Desktop', name:'Keyboard replacement', price:'From $75' },
    { brand:'laptop', group:'Laptop / Desktop', name:'Battery replacement', price:'From $79' },
    { brand:'laptop', group:'Laptop / Desktop', name:'SSD upgrade / OS reinstall', price:'From $65' },
    { brand:'laptop', group:'Laptop / Desktop', name:'RAM upgrade', price:'From $45' },
    { brand:'laptop', group:'Laptop / Desktop', name:'Diagnostics / software repair', price:'$40' },
    { brand:'laptop', group:'Laptop / Desktop', name:'Board-level / power repair', price:'From $40 diag', diag:true },
    { brand:'sega', group:'Master System', name:'Cleaning & maintenance', price:'$50' },
    { brand:'sega', group:'Master System', name:'Controller port repair', price:'$50' },
    { brand:'sega', group:'Master System', name:'AV / power jack repair', price:'$50' },
    { brand:'sega', group:'Master System', name:'Capacitor replacement (recap)', price:'$65' },
    { brand:'sega', group:'Master System', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'sega', group:'Genesis / Mega Drive', name:'Cleaning & maintenance', price:'$50' },
    { brand:'sega', group:'Genesis / Mega Drive', name:'Cartridge slot repair', price:'$50' },
    { brand:'sega', group:'Genesis / Mega Drive', name:'Controller port repair', price:'$50' },
    { brand:'sega', group:'Genesis / Mega Drive', name:'AV / power jack repair', price:'$50' },
    { brand:'sega', group:'Genesis / Mega Drive', name:'Capacitor replacement (recap)', price:'$65' },
    { brand:'sega', group:'Genesis / Mega Drive', name:'HDMI mod (digital AV upgrade)', price:'From $150' },
    { brand:'sega', group:'Genesis / Mega Drive', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'sega', group:'Sega CD', name:'Disc drive repair / laser lens replacement', price:'$70' },
    { brand:'sega', group:'Sega CD', name:'Cleaning & maintenance', price:'$55' },
    { brand:'sega', group:'Sega CD', name:'Capacitor replacement (recap)', price:'$70' },
    { brand:'sega', group:'Sega CD', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'sega', group:'Saturn', name:'Disc drive repair / laser lens replacement', price:'$75' },
    { brand:'sega', group:'Saturn', name:'Cleaning & maintenance', price:'$55' },
    { brand:'sega', group:'Saturn', name:'Controller port repair', price:'$50' },
    { brand:'sega', group:'Saturn', name:'Capacitor replacement (recap)', price:'$70' },
    { brand:'sega', group:'Saturn', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'sega', group:'Dreamcast', name:'GD-ROM drive repair (spindle / belt)', price:'$75' },
    { brand:'sega', group:'Dreamcast', name:'Cleaning & maintenance', price:'$55' },
    { brand:'sega', group:'Dreamcast', name:'Controller / VMU port repair', price:'$50' },
    { brand:'sega', group:'Dreamcast', name:'Capacitor replacement (recap)', price:'$70' },
    { brand:'sega', group:'Dreamcast', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'sega', group:'Game Gear', name:'Screen replacement / LCD mod', price:'From $85' },
    { brand:'sega', group:'Game Gear', name:'Capacitor replacement (recap)', price:'$75' },
    { brand:'sega', group:'Game Gear', name:'Power board repair', price:'From $40 diag', diag:true },
    { brand:'sega', group:'Game Gear', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'atari', group:'Atari 2600 / 7800', name:'Cleaning & maintenance', price:'$50' },
    { brand:'atari', group:'Atari 2600 / 7800', name:'Controller port repair', price:'$45' },
    { brand:'atari', group:'Atari 2600 / 7800', name:'AV / power jack repair', price:'$50' },
    { brand:'atari', group:'Atari 2600 / 7800', name:'Capacitor replacement (recap)', price:'$60' },
    { brand:'atari', group:'Atari 2600 / 7800', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'playstation', legacy:true, group:'PS1 (PSOne)', name:'Disc drive repair / laser lens replacement', price:'$65' },
    { brand:'playstation', legacy:true, group:'PS1 (PSOne)', name:'Cleaning & maintenance', price:'$55' },
    { brand:'playstation', legacy:true, group:'PS1 (PSOne)', name:'Controller / AV port repair', price:'$50' },
    { brand:'playstation', legacy:true, group:'PS1 (PSOne)', name:'Capacitor replacement (recap)', price:'$65' },
    { brand:'playstation', legacy:true, group:'PS1 (PSOne)', name:'HDMI mod (digital AV upgrade)', price:'From $150' },
    { brand:'playstation', legacy:true, group:'PS1 (PSOne)', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'playstation', legacy:true, group:'PS2', name:'Disc drive repair / laser lens replacement', price:'$70' },
    { brand:'playstation', legacy:true, group:'PS2', name:'Cleaning & maintenance', price:'$55' },
    { brand:'playstation', legacy:true, group:'PS2', name:'AV / power port repair', price:'$55' },
    { brand:'playstation', legacy:true, group:'PS2', name:'Capacitor replacement (recap)', price:'$70' },
    { brand:'playstation', legacy:true, group:'PS2', name:'HDMI mod (digital AV upgrade)', price:'From $150' },
    { brand:'playstation', legacy:true, group:'PS2', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'playstation', legacy:true, group:'PS3', name:'HDMI port replacement', price:'$75' },
    { brand:'playstation', legacy:true, group:'PS3', name:'Cleaning & thermal paste replacement', price:'$55' },
    { brand:'playstation', legacy:true, group:'PS3', name:'Capacitor replacement (recap)', price:'$65' },
    { brand:'playstation', legacy:true, group:'PS3', name:'Disc drive repair / replacement', price:'$70' },
    { brand:'playstation', legacy:true, group:'PS3', name:'Yellow Light of Death (YLOD) repair', price:'From $40 diag', diag:true },
    { brand:'playstation', legacy:true, group:'PS3', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'playstation', legacy:true, group:'PSP', name:'Screen replacement', price:'From $75' },
    { brand:'playstation', legacy:true, group:'PSP', name:'Charging port replacement', price:'$55' },
    { brand:'playstation', legacy:true, group:'PSP', name:'Cleaning & maintenance', price:'$50' },
    { brand:'playstation', legacy:true, group:'PSP', name:'Battery replacement', price:'$45' },
    { brand:'playstation', legacy:true, group:'PSP', name:'Analog stick replacement', price:'$55' },
    { brand:'playstation', legacy:true, group:'PSP', name:'UMD drive repair', price:'$65' },
    { brand:'playstation', legacy:true, group:'PSP', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'playstation', legacy:true, group:'PS Vita', name:'Screen replacement', price:'From $75' },
    { brand:'playstation', legacy:true, group:'PS Vita', name:'Charging port replacement', price:'$60' },
    { brand:'playstation', legacy:true, group:'PS Vita', name:'Cleaning & maintenance', price:'$50' },
    { brand:'playstation', legacy:true, group:'PS Vita', name:'Battery replacement', price:'$60' },
    { brand:'playstation', legacy:true, group:'PS Vita', name:'Analog stick replacement', price:'$55 / $90', note:'per side / both' },
    { brand:'playstation', legacy:true, group:'PS Vita', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'xbox', legacy:true, group:'Xbox 360', name:'HDMI port replacement', price:'$70' },
    { brand:'xbox', legacy:true, group:'Xbox 360', name:'Cleaning & thermal paste replacement', price:'$65' },
    { brand:'xbox', legacy:true, group:'Xbox 360', name:'Capacitor replacement (recap)', price:'$65' },
    { brand:'xbox', legacy:true, group:'Xbox 360', name:'Disc drive repair / replacement', price:'$65' },
    { brand:'xbox', legacy:true, group:'Xbox 360', name:'Red Ring of Death (RROD) repair', price:'From $40 diag', diag:true },
    { brand:'xbox', legacy:true, group:'Xbox 360', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'xbox', legacy:true, group:'Xbox (Original)', name:'Cleaning & maintenance', price:'$60' },
    { brand:'xbox', legacy:true, group:'Xbox (Original)', name:'Clock capacitor replacement', price:'$55' },
    { brand:'xbox', legacy:true, group:'Xbox (Original)', name:'HDMI mod (digital AV upgrade)', price:'From $150' },
    { brand:'xbox', legacy:true, group:'Xbox (Original)', name:'Disc drive repair / replacement', price:'$65' },
    { brand:'xbox', legacy:true, group:'Xbox (Original)', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', legacy:true, group:'NES', name:'72-pin connector cleaning / replacement', price:'$45' },
    { brand:'nintendo', legacy:true, group:'NES', name:'Controller port repair', price:'$50' },
    { brand:'nintendo', legacy:true, group:'NES', name:'AV / power jack repair', price:'$50' },
    { brand:'nintendo', legacy:true, group:'NES', name:'Capacitor replacement (recap)', price:'$65' },
    { brand:'nintendo', legacy:true, group:'NES', name:'HDMI mod (digital AV upgrade)', price:'From $150' },
    { brand:'nintendo', legacy:true, group:'NES', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', legacy:true, group:'SNES', name:'Cleaning & maintenance', price:'$50' },
    { brand:'nintendo', legacy:true, group:'SNES', name:'Cartridge slot repair', price:'$50' },
    { brand:'nintendo', legacy:true, group:'SNES', name:'Controller port repair', price:'$50' },
    { brand:'nintendo', legacy:true, group:'SNES', name:'AV / power jack repair', price:'$50' },
    { brand:'nintendo', legacy:true, group:'SNES', name:'Capacitor replacement (recap)', price:'$65' },
    { brand:'nintendo', legacy:true, group:'SNES', name:'HDMI mod (digital AV upgrade)', price:'From $150' },
    { brand:'nintendo', legacy:true, group:'SNES', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', legacy:true, group:'N64', name:'Cleaning & maintenance', price:'$50' },
    { brand:'nintendo', legacy:true, group:'N64', name:'Cartridge slot repair', price:'$50' },
    { brand:'nintendo', legacy:true, group:'N64', name:'Controller port repair', price:'$50' },
    { brand:'nintendo', legacy:true, group:'N64', name:'AV / power jack repair', price:'$50' },
    { brand:'nintendo', legacy:true, group:'N64', name:'Capacitor replacement (recap)', price:'$65' },
    { brand:'nintendo', legacy:true, group:'N64', name:'HDMI mod (digital AV upgrade)', price:'From $150' },
    { brand:'nintendo', legacy:true, group:'N64', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', legacy:true, group:'GameCube', name:'Controller port repair', price:'$50' },
    { brand:'nintendo', legacy:true, group:'GameCube', name:'AV / power jack repair', price:'$50' },
    { brand:'nintendo', legacy:true, group:'GameCube', name:'Cleaning & maintenance', price:'$55' },
    { brand:'nintendo', legacy:true, group:'GameCube', name:'Capacitor replacement (recap)', price:'$70' },
    { brand:'nintendo', legacy:true, group:'GameCube', name:'HDMI mod (GCVideo digital AV upgrade)', price:'From $180' },
    { brand:'nintendo', legacy:true, group:'GameCube', name:'Disc drive belt replacement', price:'$55' },
    { brand:'nintendo', legacy:true, group:'GameCube', name:'Disc drive lens cleaning / calibration', price:'$60' },
    { brand:'nintendo', legacy:true, group:'GameCube', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', legacy:true, group:'Wii', name:'AV / power jack repair', price:'$50' },
    { brand:'nintendo', legacy:true, group:'Wii', name:'Cleaning & maintenance', price:'$55' },
    { brand:'nintendo', legacy:true, group:'Wii', name:'Capacitor replacement (recap)', price:'$70' },
    { brand:'nintendo', legacy:true, group:'Wii', name:'HDMI mod (digital AV upgrade)', price:'From $150' },
    { brand:'nintendo', legacy:true, group:'Wii', name:'Disc drive repair / laser cleaning', price:'$60' },
    { brand:'nintendo', legacy:true, group:'Wii', name:'Disc drive replacement', price:'$70' },
    { brand:'nintendo', legacy:true, group:'Wii', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', legacy:true, group:'Wii U', name:'Console — HDMI port replacement', price:'$75' },
    { brand:'nintendo', legacy:true, group:'Wii U', name:'Console — Cleaning & thermal paste replacement', price:'$60' },
    { brand:'nintendo', legacy:true, group:'Wii U', name:'Console — Disc drive repair', price:'$65' },
    { brand:'nintendo', legacy:true, group:'Wii U', name:'Console — Disc drive replacement', price:'$85' },
    { brand:'nintendo', legacy:true, group:'Wii U', name:'Console — Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', legacy:true, group:'Wii U', name:'GamePad — Screen replacement', price:'From $85' },
    { brand:'nintendo', legacy:true, group:'Wii U', name:'GamePad — Charging port replacement', price:'$55' },
    { brand:'nintendo', legacy:true, group:'Wii U', name:'GamePad — Battery replacement', price:'$65' },
    { brand:'nintendo', legacy:true, group:'Wii U', name:'GamePad — Button / joystick module repair', price:'$55' },
    { brand:'nintendo', legacy:true, group:'Wii U', name:'GamePad — Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', legacy:true, group:'Game Boy / GBC', name:'Screen replacement', price:'From $65' },
    { brand:'nintendo', legacy:true, group:'Game Boy / GBC', name:'IPS screen upgrade', price:'From $85' },
    { brand:'nintendo', legacy:true, group:'Game Boy / GBC', name:'Power jack replacement', price:'$55' },
    { brand:'nintendo', legacy:true, group:'Game Boy / GBC', name:'Cleaning & capacitor check', price:'$55' },
    { brand:'nintendo', legacy:true, group:'Game Boy / GBC', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', legacy:true, group:'GBA / GBA SP', name:'Screen replacement', price:'From $65' },
    { brand:'nintendo', legacy:true, group:'GBA / GBA SP', name:'IPS screen upgrade', price:'From $85' },
    { brand:'nintendo', legacy:true, group:'GBA / GBA SP', name:'Charging port replacement (SP)', price:'$55' },
    { brand:'nintendo', legacy:true, group:'GBA / GBA SP', name:'Cleaning & restoration', price:'$55' },
    { brand:'nintendo', legacy:true, group:'GBA / GBA SP', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', legacy:true, group:'DS / DS Lite', name:'Screen replacement (top or bottom)', price:'From $65' },
    { brand:'nintendo', legacy:true, group:'DS / DS Lite', name:'Charging port replacement', price:'$55' },
    { brand:'nintendo', legacy:true, group:'DS / DS Lite', name:'Cleaning & maintenance', price:'$45' },
    { brand:'nintendo', legacy:true, group:'DS / DS Lite', name:'Hinge repair', price:'$60' },
    { brand:'nintendo', legacy:true, group:'DS / DS Lite', name:'Button / D-pad repair', price:'$55' },
    { brand:'nintendo', legacy:true, group:'DS / DS Lite', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', legacy:true, group:'DSi / DSi XL', name:'Screen replacement', price:'From $70' },
    { brand:'nintendo', legacy:true, group:'DSi / DSi XL', name:'Charging port replacement', price:'$55' },
    { brand:'nintendo', legacy:true, group:'DSi / DSi XL', name:'Cleaning & maintenance', price:'$45' },
    { brand:'nintendo', legacy:true, group:'DSi / DSi XL', name:'Board-level repair', price:'From $40 diag', diag:true },
    { brand:'nintendo', legacy:true, group:'Game Boy Micro', name:'Screen replacement', price:'From $75' },
    { brand:'nintendo', legacy:true, group:'Game Boy Micro', name:'Charging port replacement', price:'$55' },
    { brand:'nintendo', legacy:true, group:'Game Boy Micro', name:'Cleaning & maintenance', price:'$45' },
    { brand:'nintendo', legacy:true, group:'Game Boy Micro', name:'Board-level repair', price:'From $40 diag', diag:true },
  ];

  var BRAND_ORDER  = ['playstation','xbox','nintendo','handheldpc','controller','laptop','sega','atari'];
  var BRAND_LABELS = {
    playstation: 'PlayStation', xbox: 'Xbox', nintendo: 'Nintendo',
    handheldpc: 'Handheld PCs', controller: 'Controllers',
    laptop: 'Laptop / Desktop', sega: 'Sega', atari: 'Atari'
  };

  /* ── RENDER SERVICES ── */
  var openBrands = {};
  var openLegacy = {};
  var openGroups = {};
  var lastRenderedList = null;

  function renderDeviceGroup(deviceName, items) {
    var isOpen = !!openGroups[deviceName];
    var safeD = deviceName.replace(/'/g, "\\'");
    var html = '<div class="ue-group' + (isOpen ? ' open' : '') + '">'
      + '<button type="button" class="ue-group-header" aria-expanded="' + isOpen + '" onclick="ueToggleGroup(\'' + safeD + '\')">'
      + '<span class="ue-group-label">' + deviceName + '</span>'
      + '<span class="ue-group-count">' + items.length + (items.length === 1 ? ' service' : ' services') + '</span>'
      + '<i class="ti ti-chevron-down ue-group-chevron" aria-hidden="true"></i>'
      + '</button>'
      + '<div class="ue-group-rows">';
    items.forEach(function(s) {
      html += '<div class="ue-row">'
        + '<div class="ue-svc-name">' + s.name
        + (s.diag ? '<span class="ue-badge">diag req.</span>' : '')
        + '</div>'
        + '<div class="ue-svc-price">' + s.price + '</div>'
        + '</div>';
    });
    html += '</div></div>';
    return html;
  }

  function renderServices(list) {
    lastRenderedList = list;
    var el = document.getElementById('ue-services');
    if (!el) return;
    if (!list.length) {
      el.innerHTML = '<div class="ue-no-results">No services match your search.</div>';
      return;
    }
    var hasDiag = list.some(function(s) { return s.diag; });
    var html = hasDiag
      ? '<div class="ue-diag-note"><strong>$40 diagnostic fee</strong> applies to all board-level and motherboard repairs — credited toward the total if you proceed.</div>'
      : '';

    var byBrand = {};
    list.forEach(function(s) {
      if (!byBrand[s.brand]) byBrand[s.brand] = { current: {}, currentOrder: [], legacy: {}, legacyOrder: [] };
      var bucket = s.legacy ? byBrand[s.brand].legacy : byBrand[s.brand].current;
      var order  = s.legacy ? byBrand[s.brand].legacyOrder : byBrand[s.brand].currentOrder;
      if (!bucket[s.group]) { bucket[s.group] = []; order.push(s.group); }
      bucket[s.group].push(s);
    });

    BRAND_ORDER.forEach(function(brandId) {
      var b = byBrand[brandId];
      if (!b) return;
      var totalCount = list.filter(function(s) { return s.brand === brandId; }).length;
      var isBrandOpen = !!openBrands[brandId];
      html += '<div class="ue-brand' + (isBrandOpen ? ' open' : '') + '">'
        + '<button type="button" class="ue-brand-header" aria-expanded="' + isBrandOpen + '" onclick="ueToggleBrand(\'' + brandId + '\')">'
        + '<span class="ue-brand-label">' + BRAND_LABELS[brandId] + '</span>'
        + '<span class="ue-brand-count">' + totalCount + (totalCount === 1 ? ' service' : ' services') + '</span>'
        + '<i class="ti ti-chevron-down ue-brand-chevron" aria-hidden="true"></i>'
        + '</button>'
        + '<div class="ue-brand-rows">';
      b.currentOrder.forEach(function(deviceName) {
        html += renderDeviceGroup(deviceName, b.current[deviceName]);
      });
      if (b.legacyOrder.length) {
        var legacyCount = b.legacyOrder.reduce(function(sum, d) { return sum + b.legacy[d].length; }, 0);
        var isLegacyOpen = !!openLegacy[brandId];
        html += '<div class="ue-legacy' + (isLegacyOpen ? ' open' : '') + '">'
          + '<button type="button" class="ue-legacy-header" aria-expanded="' + isLegacyOpen + '" onclick="ueToggleLegacy(\'' + brandId + '\')">'
          + '<span class="ue-legacy-label">Legacy / Older Devices</span>'
          + '<span class="ue-legacy-count">' + legacyCount + (legacyCount === 1 ? ' service' : ' services') + '</span>'
          + '<i class="ti ti-chevron-down ue-legacy-chevron" aria-hidden="true"></i>'
          + '</button>'
          + '<div class="ue-legacy-rows">';
        b.legacyOrder.forEach(function(deviceName) {
          html += renderDeviceGroup(deviceName, b.legacy[deviceName]);
        });
        html += '</div></div>';
      }
      html += '</div></div>';
    });

    el.innerHTML = html;
  }

  window.ueToggleBrand = function(brandId) {
    openBrands[brandId] = !openBrands[brandId];
    renderServices(lastRenderedList || SERVICES);
  };

  window.ueToggleLegacy = function(brandId) {
    openLegacy[brandId] = !openLegacy[brandId];
    renderServices(lastRenderedList || SERVICES);
  };

  window.ueToggleGroup = function(deviceName) {
    openGroups[deviceName] = !openGroups[deviceName];
    renderServices(lastRenderedList || SERVICES);
  };

  /* ── FILTER ── */
  window.ueFilter = function() {
    var q     = (document.getElementById('ue-search').value || '').toLowerCase();
    var brand = document.getElementById('ue-cat').value;
    var filtered = SERVICES.filter(function(s) {
      return (!brand || s.brand === brand)
          && (!q     || s.name.toLowerCase().indexOf(q) !== -1
                     || s.group.toLowerCase().indexOf(q) !== -1);
    });
    if (q || brand) {
      filtered.forEach(function(s) {
        openBrands[s.brand] = true;
        if (s.legacy) openLegacy[s.brand] = true;
        openGroups[s.group] = true;
      });
    }
    renderServices(filtered);
  };

  /* ── TABS ── */
  window.ueTab = function(name, btn) {
    document.querySelectorAll('#ue-portal .ue-panel').forEach(function(p) {
      p.classList.remove('active');
    });
    document.querySelectorAll('#ue-portal .ue-tab-btn').forEach(function(b) {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    document.getElementById('ue-' + name).classList.add('active');
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
  };

  /* ── TIME SLOT ── */
  window.ueTime = function(el) {
    document.querySelectorAll('.ue-slot').forEach(function(t) { t.classList.remove('selected'); });
    el.classList.add('selected');
    selectedTime = el.getAttribute('data-val');
  };

  /* ── FORM SUBMIT ── */
  function setLoading(prefix, on) {
    var spinner = document.getElementById(prefix + '-spinner');
    var btn     = document.getElementById(prefix + '-btn');
    if (spinner) spinner.style.display = on ? 'block' : 'none';
    if (btn)     btn.disabled = on;
  }

  function postForm(formId, data, successId, errorId, prefix, onSuccess) {
    setLoading(prefix, true);
    fetch('https://formspree.io/f/' + formId, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
    .then(function(r) { return r.json().then(function(j) { return { ok: r.ok, json: j }; }); })
    .then(function(res) {
      setLoading(prefix, false);
      var el = document.getElementById(res.ok ? successId : errorId);
      if (el) el.style.display = 'block';
      if (res.ok) {
        var btn = document.getElementById(prefix + '-btn');
        if (btn) btn.style.display = 'none';
        if (typeof onSuccess === 'function') onSuccess();
      } else {
        var btn2 = document.getElementById(prefix + '-btn');
        if (btn2) btn2.disabled = false;
      }
    })
    .catch(function() {
      setLoading(prefix, false);
      var el = document.getElementById(errorId);
      if (el) el.style.display = 'block';
      var btn = document.getElementById(prefix + '-btn');
      if (btn) btn.disabled = false;
    });
  }

  /* ── CONFIRMATION MODAL ── */
  window.ueCloseModal = function() {
    var overlay = document.getElementById('ue-modal-overlay');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  function ueOpenModal() {
    var overlay = document.getElementById('ue-modal-overlay');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') window.ueCloseModal();
  });
  document.addEventListener('click', function(e) {
    if (e.target && e.target.id === 'ue-modal-overlay') window.ueCloseModal();
  });

  window.ueSubmitSchedule = function() {
    var name    = (document.getElementById('s-name').value    || '').trim();
    var phone   = (document.getElementById('s-phone').value   || '').trim();
    var email   = (document.getElementById('s-email').value   || '').trim();
    var address = (document.getElementById('s-address').value || '').trim();
    var device  = (document.getElementById('s-device').value  || '').trim();
    var date    = (document.getElementById('s-date').value    || '');
    var notes   = (document.getElementById('s-notes').value   || '').trim();
    if (!name || !phone || !email || !address || !device || !date || !selectedTime) {
      alert('Please fill in all required fields and select a time window.');
      return;
    }
    postForm(SCHEDULE_FORM_ID, {
      name: name, phone: phone, email: email, pickup_address: address,
      device_and_issue: device, preferred_date: date,
      preferred_time: selectedTime, notes: notes || '(none)'
    }, 's-success', 's-error', 's', ueOpenModal);
  };

  window.ueSubmitContact = function() {
    var name    = (document.getElementById('c-name').value    || '').trim();
    var email   = (document.getElementById('c-email').value   || '').trim();
    var phone   = (document.getElementById('c-phone2').value  || '').trim();
    var subject = (document.getElementById('c-subject').value || '');
    var msg     = (document.getElementById('c-msg').value     || '').trim();
    if (!name || !email || !msg) {
      alert('Please fill in your name, email, and message.');
      return;
    }
    postForm(CONTACT_FORM_ID, {
      name: name, email: email,
      phone: phone || '(not provided)',
      subject: subject || '(not selected)',
      message: msg
    }, 'c-success', 'c-error', 'c');
  };

  /* ── NAV MOBILE ── */
  window.toggleMenu = function() {
    var m = document.getElementById('nav-mobile');
    if (m) m.classList.toggle('open');
  };

  /* ── SCROLL FADE ── */
  function initScrollFade() {
    var els = document.querySelectorAll('.fade-up');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function(el) { el.classList.add('visible'); });
      return;
    }
    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry, i) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var siblings = el.parentElement ? el.parentElement.querySelectorAll('.fade-up') : [el];
          var idx = Array.prototype.indexOf.call(siblings, el);
          setTimeout(function() { el.classList.add('visible'); }, idx * 80);
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function(el) { obs.observe(el); });
  }

  /* ── FOOTER YEAR ── */
  var fy = document.getElementById('footer-year');
  if (fy) fy.textContent = new Date().getFullYear();

  /* ── INIT ── */
  renderServices(SERVICES);
  renderTestimonials();
  var today = new Date().toISOString().split('T')[0];
  var dateEl = document.getElementById('s-date');
  if (dateEl) dateEl.min = today;
  initScrollFade();

})();
