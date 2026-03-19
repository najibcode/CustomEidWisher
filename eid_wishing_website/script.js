/* ============================================= */
/* script.js — Eid Wishing Website Logic          */
/* Enhanced with cinematic reveal & animations    */
/* ============================================= */

(function () {
  'use strict';

  // ----- CONFIG -----
  const EID_QUOTES = [
    "Wishing you a very happy Eid! May this special day bring peace to your heart and joy to your life. Enjoy the delicious food and wonderful moments. 🌙",
    "Eid Mubarak! Sending you warm hugs and good wishes. I hope you have a beautiful, relaxing day of celebration. ✨",
    "May your Eid be filled with happiness and laughter. Wishing you health, success, and many blessings for the years ahead. 🕌",
    "Have a wonderful Eid! May Allah answer your prayers and fill your life with love, comfort, and peace. 🌟",
    "Wishing a blessed Eid to you. May it be a time of profound joy, peace, and creating happy memories. 🤲"
  ];

  // ----- DOM REFS -----
  const revealOverlay = document.getElementById('revealOverlay');
  const revealBtn = document.getElementById('revealBtn');
  const mainContent = document.getElementById('mainContent');
  const greetingText = document.getElementById('greetingText');
  const eidQuote = document.getElementById('eidQuote');
  const floatingBtn = document.getElementById('floatingBtn');
  const createSection = document.getElementById('createSection');
  const nameInput = document.getElementById('nameInput');
  const createBtn = document.getElementById('createBtn');
  const whatsappBtn = document.getElementById('whatsappBtn');
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');

  // ----- URL PARSING & GREETING -----
  const params = new URLSearchParams(window.location.search);
  const rawName = params.get('n');
  const senderName = rawName ? decodeURIComponent(rawName).trim() : '';

  function setGreeting() {
    if (senderName) {
      greetingText.innerHTML = '<span class="name-highlight">' + escapeHtml(senderName) + '</span> Wishes You a Happy Eid';
    } else {
      greetingText.innerHTML = '<span class="name-highlight">Someone Special</span> Wishes You a Happy Eid';
    }
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  // ----- TYPEWRITER QUOTE -----
  var quoteText = '';
  var quoteIdx = 0;
  var typewriterTimer = null;

  function setRandomQuote() {
    var idx = Math.floor(Math.random() * EID_QUOTES.length);
    quoteText = EID_QUOTES[idx];
  }

  function startTypewriter() {
    quoteIdx = 0;
    eidQuote.innerHTML = '<span class="cursor"></span>';
    typewriterTimer = setInterval(function () {
      if (quoteIdx < quoteText.length) {
        eidQuote.innerHTML = quoteText.substring(0, quoteIdx + 1) + '<span class="cursor"></span>';
        quoteIdx++;
      } else {
        clearInterval(typewriterTimer);
        // Remove cursor after a bit
        setTimeout(function () {
          eidQuote.innerHTML = quoteText;
        }, 2000);
      }
    }, 35);
  }

  // ----- WHATSAPP SHARE LINK (Initial) -----
  function buildInitialWhatsAppLink() {
    var currentUrl = window.location.href;
    var message = '🌙✨ *Eid Mubarak!* ✨🌙\n\nI\'ve sent you a special Eid-ul-Fitr greeting! 🎁\nOpen your surprise here 👇\n\n' + currentUrl + '\n\n🕌 Spread the joy — create your own Eid wish too!';
    var encoded = encodeURIComponent(message);
    whatsappBtn.href = 'whatsapp://send?text=' + encoded;
  }

  // =========================================================
  // SPARKLE BURST SYSTEM — fires on reveal click
  // =========================================================
  var sparkleCanvas, sparkleCtx;
  var sparkles = [];
  var sparkleRunning = false;

  function createSparkleCanvas() {
    sparkleCanvas = document.createElement('canvas');
    sparkleCanvas.id = 'sparkleCanvas';
    sparkleCanvas.width = window.innerWidth;
    sparkleCanvas.height = window.innerHeight;
    document.body.appendChild(sparkleCanvas);
    sparkleCtx = sparkleCanvas.getContext('2d');
  }

  function spawnSparkles(cx, cy) {
    sparkles = [];
    var count = 40; // reduced for minimalism
    for (var i = 0; i < count; i++) {
      var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      var speed = Math.random() * 6 + 2;
      var size = Math.random() * 3 + 1;
      var life = Math.random() * 50 + 30;
      // Soft champagne & gold sparkles
      var colors = ['#D4AF37', '#F3E5AB', '#AA8822', 'rgba(212, 175, 55, 0.8)'];
      var color = colors[Math.floor(Math.random() * colors.length)];
      sparkles.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 1.5,
        size: size,
        life: life,
        maxLife: life,
        color: color,
        gravity: 0.06 + Math.random() * 0.04,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.1
      });
    }
    // Add trial particles
    for (var j = 0; j < 15; j++) {
      var a = Math.random() * Math.PI * 2;
      var sp = Math.random() * 3 + 1;
      sparkles.push({
        x: cx, y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        size: Math.random() * 2 + 0.5,
        life: Math.random() * 30 + 20,
        maxLife: 50,
        color: 'rgba(212, 175, 55, 0.4)',
        gravity: 0.02,
        rotation: 0,
        rotSpeed: 0,
        isTrail: true
      });
    }
  }

  function animateSparkles() {
    if (!sparkleRunning) return;
    sparkleCtx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);

    var alive = false;
    for (var i = 0; i < sparkles.length; i++) {
      var s = sparkles[i];
      if (s.life <= 0) continue;
      alive = true;

      s.x += s.vx;
      s.y += s.vy;
      s.vy += s.gravity;
      s.vx *= 0.98;
      s.life--;
      s.rotation += s.rotSpeed;

      var alpha = s.life / s.maxLife;

      sparkleCtx.save();
      sparkleCtx.globalAlpha = alpha;
      sparkleCtx.translate(s.x, s.y);
      sparkleCtx.rotate(s.rotation);

      if (s.isTrail) {
        // Soft glowing circle
        sparkleCtx.fillStyle = s.color;
        sparkleCtx.shadowColor = 'rgba(255,215,0,0.5)';
        sparkleCtx.shadowBlur = 8;
        sparkleCtx.beginPath();
        sparkleCtx.arc(0, 0, s.size, 0, Math.PI * 2);
        sparkleCtx.fill();
      } else {
        // 4-point star sparkle
        sparkleCtx.fillStyle = s.color;
        sparkleCtx.shadowColor = s.color;
        sparkleCtx.shadowBlur = s.size * 4;
        sparkleCtx.beginPath();
        for (var p = 0; p < 4; p++) {
          var a1 = (p * Math.PI) / 2;
          var ox = Math.cos(a1) * s.size;
          var oy = Math.sin(a1) * s.size;
          var ia = a1 + Math.PI / 4;
          var ix = Math.cos(ia) * s.size * 0.3;
          var iy = Math.sin(ia) * s.size * 0.3;
          if (p === 0) { sparkleCtx.moveTo(ox, oy); }
          else { sparkleCtx.lineTo(ox, oy); }
          sparkleCtx.lineTo(ix, iy);
        }
        sparkleCtx.closePath();
        sparkleCtx.fill();
      }
      sparkleCtx.restore();
    }

    if (alive) {
      requestAnimationFrame(animateSparkles);
    } else {
      sparkleRunning = false;
      sparkleCanvas.classList.add('fade-out');
      setTimeout(function () {
        if (sparkleCanvas.parentNode) sparkleCanvas.parentNode.removeChild(sparkleCanvas);
      }, 2000);
    }
  }

  function fireSparkles(x, y) {
    createSparkleCanvas();
    sparkleCanvas.classList.add('active');
    spawnSparkles(x, y);
    sparkleRunning = true;
    animateSparkles(); // Changed from initRevealSparkles() as it's not defined
  }
  
  // ----- INTERSECTION OBSERVER FOR FLOATING BUTTON -----
  // Hides the floating button if the user scrolls down to the actual Create section
  if ('IntersectionObserver' in window && floatingBtn && createSection) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (!floatingBtn.classList.contains('visible')) return;
        
        if (entry.isIntersecting) {
          // Hide it because section is visible
          floatingBtn.style.opacity = '0';
          floatingBtn.style.pointerEvents = 'none';
        } else {
          // Show it because section is not visible
          floatingBtn.style.opacity = '1';
          floatingBtn.style.pointerEvents = 'auto';
        }
      });
    }, { threshold: 0.1 }); // Trigger when 10% of create section is visible
    
    observer.observe(createSection);
  }

  // =========================================================
  // REVEAL LOGIC — CINEMATIC
  // =========================================================
  var audioStarted = false;

  function handleReveal(e) {
    // Get click coordinates for sparkle burst origin
    var rect = revealBtn.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;

    // 1. Fire sparkle explosion from the button
    fireSparkles(cx, cy);

    // 2. Trigger CSS light burst — lantern super-glow + radial wipe
    revealOverlay.classList.add('bursting');

    // 3. Start audio
    if (!audioStarted) {
      audioStarted = true;
      playAmbientAudio();
    }

    // 4. After the burst expands, show main content with stagger
    setTimeout(function () {
      mainContent.classList.remove('hidden');

      // Decor top drops in first
      var decorTop = mainContent.querySelector('.decor-top');
      if (decorTop) {
        decorTop.classList.add('visible');
      }

      // Stagger the rest with escalating delays
      var items = mainContent.querySelectorAll('.anim-item');
      items.forEach(function (item, i) {
        setTimeout(function () {
          item.classList.add('visible');
          // Trigger special animations on specific items
          if (item.classList.contains('eid-label')) {
            setTimeout(function () { item.classList.add('animate'); }, 300);
          }
        }, 300 + i * 250);
      });

      // Animated divider
      var divider = mainContent.querySelector('.divider');
      if (divider) {
        setTimeout(function () {
          divider.classList.add('animate');
        }, 800);
      }

      // Start typewriter for quote
      setTimeout(function () {
        startTypewriter();
      }, 1500);

    }, 600);

    // Make floating action button visible after main elements load
    setTimeout(function () {
      if (floatingBtn) floatingBtn.classList.add('visible');
    }, 2800);

    // 5. Fully remove overlay
    setTimeout(function () {
      revealOverlay.classList.add('done');
    }, 1200);

    setTimeout(function () {
      revealOverlay.style.display = 'none';
    }, 2200);
  }

  // ----- AUDIO -----
  function playAmbientAudio() {
    try {
     // Reliable open-source ambient audio to avoid 403 Forbidden hotlink blocks
    var audio = new Audio('https://upload.wikimedia.org/wikipedia/commons/7/76/A_peaceful_and_calm_ambient_music.ogg');
      audio.loop = true;
      audio.volume = 0.25;
      audio.play().catch(function () {});
    } catch (e) {}
  }

  // ----- CREATE & SHARE LOGIC (Step-by-Step) -----
  const step2 = document.getElementById('step2');
  const copyBtn = document.getElementById('copyBtn');
  const copyToast = document.getElementById('copyToast');
  
  const waStatusBtn = document.getElementById('waStatusBtn');
  const fbBtn = document.getElementById('fbBtn');
  const xBtn = document.getElementById('xBtn');
  const igBtn = document.getElementById('igBtn');
  
  var generatedUrl = '';

  function generateLink() {
    var name = nameInput.value.trim();
    if (!name) {
      step2.classList.add('step-hidden');
      step2.classList.remove('active');
      buildInitialWhatsAppLink(); // reset to default
      generatedUrl = '';
      return;
    }
    
    // Show step 2
    step2.classList.remove('step-hidden');
    step2.classList.add('active');
    
    // Generate new URL
    var baseUrl = window.location.origin + window.location.pathname;
    generatedUrl = baseUrl + '?n=' + encodeURIComponent(name);
    
    // Array of varied share messages (without 'create your own' hook)
    var waMessages = [
      '🌙✨ *Eid Mubarak!* ✨🌙\n\nI\'ve sent you a special Eid-ul-Fitr greeting! 🎁\nOpen your surprise here 👇\n\n' + generatedUrl,
      '🕌 *Happy Eid!* 🕌\n\nI made a special greeting just for you! ✨\nClick here to see it 👇\n\n' + generatedUrl,
      '🌟 *Eid wishes coming your way!* 🌟\n\nOpen this link for a beautiful surprise 🎁👇\n\n' + generatedUrl,
      '✨ *May your Eid be blessed!* ✨\n\nI have a special gift waiting for you. Open it here 👇\n\n' + generatedUrl
    ];
    
    // Pick a random WhatsApp message
    var randomMessage = waMessages[Math.floor(Math.random() * waMessages.length)];
    var encoded = encodeURIComponent(randomMessage);
    
    // Update main WhatsApp and Secondary links
    whatsappBtn.href = 'whatsapp://send?text=' + encoded;
    if (waStatusBtn) waStatusBtn.href = 'whatsapp://send?text=' + encoded;
    if (fbBtn) fbBtn.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(generatedUrl);
    if (igBtn) igBtn.href = 'https://www.instagram.com/'; // Instagram doesn't support web direct links natively, open main app
    
    // Array of varied X/Twitter messages
    var xMessages = [
      'I\'ve sent you a special Eid-ul-Fitr greeting! 🎁 ✨ Open your surprise here: ' + generatedUrl,
      'Check out this beautiful Eid greeting I made! 🌙✨ ' + generatedUrl,
      'Wishing everyone a blessed Eid! 🕌🌟 Click to see my special message: ' + generatedUrl
    ];
    var randomXMessage = xMessages[Math.floor(Math.random() * xMessages.length)];
    if (xBtn) xBtn.href = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(randomXMessage);
  }

  function copyLink() {
    if (generatedUrl) {
      navigator.clipboard.writeText(generatedUrl).then(function() {
        copyToast.classList.add('show');
        setTimeout(function() {
          copyToast.classList.remove('show');
        }, 2500);
      }).catch(function(err) {
        console.error('Failed to copy: ', err);
      });
    }
  }

  // ----- CANVAS PARTICLE SYSTEM -----
  var particles = [];
  var PARTICLE_COUNT = 30; // Fewer particles for minimalism

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle() {
    var isCrescent = Math.random() < 0.05; // Rare crescents
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: isCrescent ? Math.random() * 4 + 3 : Math.random() * 1.5 + 0.5,
      speedY: Math.random() * 0.2 + 0.05,
      speedX: (Math.random() - 0.5) * 0.15,
      opacity: Math.random() * 0.4 + 0.1,
      isCrescent: isCrescent,
      twinkleSpeed: Math.random() * 0.015 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
      pulsePhase: Math.random() * Math.PI * 2
    };
  }

  function initParticles() {
    particles = [];
    for (var i = 0; i < PARTICLE_COUNT; i++) {
      var p = createParticle();
      p.y = Math.random() * canvas.height;
      particles.push(p);
    }
  }

  function drawStar(x, y, size, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#FFD700';
    ctx.shadowColor = 'rgba(255, 215, 0, 0.5)';
    ctx.shadowBlur = size * 4;

    ctx.beginPath();
    for (var i = 0; i < 4; i++) {
      var angle = (i * Math.PI) / 2;
      var outerX = x + Math.cos(angle) * size;
      var outerY = y + Math.sin(angle) * size;
      var innerAngle = angle + Math.PI / 4;
      var innerX = x + Math.cos(innerAngle) * size * 0.35;
      var innerY = y + Math.sin(innerAngle) * size * 0.35;
      if (i === 0) {
        ctx.moveTo(outerX, outerY);
      } else {
        ctx.lineTo(outerX, outerY);
      }
      ctx.lineTo(innerX, innerY);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCrescent(x, y, size, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#FFD700';
    ctx.shadowColor = 'rgba(255, 215, 0, 0.4)';
    ctx.shadowBlur = size * 3;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x + size * 0.4, y - size * 0.15, size * 0.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];

      p.y += p.speedY;
      p.x += p.speedX;

      // Twinkle + pulse
      p.twinklePhase += p.twinkleSpeed;
      p.pulsePhase += 0.01;
      var twinkle = 0.5 + 0.5 * Math.sin(p.twinklePhase);
      var pulse = 0.9 + 0.1 * Math.sin(p.pulsePhase);
      var currentOpacity = p.opacity * twinkle;
      var currentSize = p.size * pulse;

      if (p.isCrescent) {
        drawCrescent(p.x, p.y, currentSize, currentOpacity);
      } else {
        drawStar(p.x, p.y, currentSize, currentOpacity);
      }

      if (p.y > canvas.height + 20 || p.x < -20 || p.x > canvas.width + 20) {
        particles[i] = createParticle();
      }
    }

    requestAnimationFrame(animateParticles);
  }

  // ----- OG URL TAG -----
  function setOgUrl() {
    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', window.location.href);
    }
  }

  // ----- INIT -----
  function init() {
    setGreeting();
    setRandomQuote();
    buildInitialWhatsAppLink();
    setOgUrl();

    // Canvas
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    initParticles();
    animateParticles();

    // Reveal button (audio must happen on click)
    revealBtn.addEventListener('click', handleReveal);

    // Create & Share Step-by-Step Listeners
    if (nameInput) {
      nameInput.addEventListener('input', generateLink);
      nameInput.addEventListener('keyup', generateLink);
    }
    
    if (copyBtn) {
      copyBtn.addEventListener('click', copyLink);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
