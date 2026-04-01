// ============================================================
// CALM TOGETHER — app.js
// For Abdullah & Faez 💚
// ============================================================

// ─── DATA ────────────────────────────────────────────────────
const EXERCISES = [
  {
    id: 'box-breathing',
    name: 'Box Breathing',
    emoji: '🟦',
    tag: 'Breathing',
    tagClass: '',
    desc: 'A powerful technique to calm your nervous system in minutes. Used by Navy SEALs.',
    type: 'breathing',
    phases: [
      { label: 'Inhale', duration: 4 },
      { label: 'Hold', duration: 4 },
      { label: 'Exhale', duration: 4 },
      { label: 'Hold', duration: 4 },
    ],
    cycles: 4,
    completionMsg: "You did it. Your nervous system is grateful. Faez loves you. 💚"
  },
  {
    id: '478-breathing',
    name: '4-7-8 Breathing',
    emoji: '🌬️',
    tag: 'Breathing',
    tagClass: '',
    desc: 'Slows your heart rate and activates the parasympathetic nervous system.',
    type: 'breathing',
    phases: [
      { label: 'Inhale', duration: 4 },
      { label: 'Hold', duration: 7 },
      { label: 'Exhale', duration: 8 },
    ],
    cycles: 4,
    completionMsg: "Beautiful. Your heartbeat is settling. You are safe. 🌿"
  },
  {
    id: 'heart-coherence',
    name: 'Heart Coherence',
    emoji: '💓',
    tag: 'Heart',
    tagClass: 'blue',
    desc: 'Synchronise your breathing with your heart rhythm to reduce palpitations.',
    type: 'breathing',
    phases: [
      { label: 'Inhale', duration: 5 },
      { label: 'Exhale', duration: 5 },
    ],
    cycles: 6,
    completionMsg: "Your heart is in rhythm. You are held. Abdullah is with you. 💙"
  },
  {
    id: 'grounding-54321',
    name: '5-4-3-2-1 Grounding',
    emoji: '🌍',
    tag: 'Grounding',
    tagClass: 'blue',
    desc: 'Use your senses to anchor yourself to the present moment.',
    type: 'steps',
    steps: [
      { title: '5 Things You Can See', emoji: '👁️', text: 'Look around slowly. Name 5 things you can see right now. A door, a lamp, your hands, the ceiling, a shadow. Take your time with each one.', timer: 30 },
      { title: '4 Things You Can Touch', emoji: '✋', text: 'Feel 4 textures. The fabric of your clothes, the surface beneath you, your own skin, something cool or warm nearby. Really feel each one.', timer: 25 },
      { title: '3 Things You Can Hear', emoji: '👂', text: 'Close your eyes. Listen. 3 sounds — distant traffic, your own breathing, a clock, birds, whatever is there. They are real. You are real.', timer: 20 },
      { title: '2 Things You Can Smell', emoji: '👃', text: 'Breathe in. Notice 2 scents around you — even faint ones. Your skin, the air, something nearby. Smell is deeply grounding.', timer: 15 },
      { title: '1 Thing You Can Taste', emoji: '👅', text: 'Notice one taste in your mouth. Take a sip of water if you have it. This is the present moment. You are here. You are okay.', timer: 10 },
    ],
    completionMsg: "You are fully here, fully present. The anxiety was a wave — and it has passed. 🌿"
  },
  {
    id: 'body-scan',
    name: 'Body Scan',
    emoji: '🧘',
    tag: 'Relaxation',
    tagClass: 'purple',
    desc: 'Release tension you didn\'t know you were holding.',
    type: 'steps',
    steps: [
      { title: 'Soften Your Face', emoji: '😌', text: 'Unclench your jaw. Let your tongue rest gently. Relax your forehead, the space between your eyes. Notice any tightness and breathe it out.', timer: 25 },
      { title: 'Drop Your Shoulders', emoji: '🫁', text: 'Roll them back and down. Let them fall away from your ears. Take a deep breath and on the exhale, feel them melt downward.', timer: 20 },
      { title: 'Relax Your Chest', emoji: '💚', text: 'Place a hand on your chest if you\'d like. Feel it rise and fall. Your heart is working hard and doing beautifully. Let your chest be soft.', timer: 25 },
      { title: 'Release Your Belly', emoji: '🌊', text: 'So many of us hold tension here. Let your stomach go soft. You don\'t have to hold anything in. Breathe all the way into your belly.', timer: 20 },
      { title: 'Feel Your Feet', emoji: '🦶', text: 'Press your feet into the ground. Feel the earth holding you up. Wiggle your toes. You are planted. You are supported. You are safe.', timer: 20 },
    ],
    completionMsg: "From head to toe — you are softer now. That\'s real courage. Faez is proud of you. 💚"
  },
  {
    id: 'cold-water',
    name: 'Cold Water Reset',
    emoji: '💧',
    tag: 'Physical',
    tagClass: 'blue',
    desc: 'Activates the dive reflex to slow heart rate almost immediately.',
    type: 'steps',
    steps: [
      { title: 'Get Cold Water Ready', emoji: '🚰', text: 'Go to a sink or get a bowl of cold water. If you can add ice, even better. This technique works through your mammalian dive reflex — it\'s incredibly powerful.', timer: 15 },
      { title: 'Take a Deep Breath', emoji: '🌬️', text: 'Before you begin, take one slow, deep breath in through your nose and exhale fully. Prepare yourself for a moment of cold.', timer: 10 },
      { title: 'Submerge Your Face', emoji: '💦', text: 'Lower your face into the cold water, or splash cold water onto your face — especially your cheeks and forehead. Hold or keep splashing for 30 seconds.', timer: 30 },
      { title: 'Come Up Slowly', emoji: '😮‍💨', text: 'Lift your face and breathe naturally. Notice how your heart rate responds. The cold triggers your body\'s calming mechanisms instantly.', timer: 20 },
      { title: 'Breathe & Observe', emoji: '🌿', text: 'Sit quietly. Feel the shift in your body. Your palpitations should be easing. You did something brave and smart for yourself.', timer: 25 },
    ],
    completionMsg: "Your dive reflex just worked for you. Science and love are on your side. 💙"
  },
  {
    id: 'progressive-muscle',
    name: 'Progressive Muscle Relaxation',
    emoji: '💪',
    tag: 'Relaxation',
    tagClass: 'purple',
    desc: 'Tense and release muscle groups to let go of physical anxiety.',
    type: 'steps',
    steps: [
      { title: 'Hands & Forearms', emoji: '✊', text: 'Make tight fists. Squeeze as hard as you can. Hold for 5 seconds... then release completely. Feel the difference. Notice the warmth of relaxation flooding in.', timer: 15 },
      { title: 'Upper Arms', emoji: '💪', text: 'Bend your arms and flex your biceps. Squeeze tightly for 5 seconds... then let them drop. Let your arms hang heavy and limp.', timer: 15 },
      { title: 'Shoulders & Neck', emoji: '🫠', text: 'Shrug your shoulders up to your ears as hard as you can. Hold... then drop them completely. Let your neck go long and soft.', timer: 15 },
      { title: 'Face & Jaw', emoji: '😬', text: 'Scrunch your entire face — eyes tight, jaw clenched, nose wrinkled. Hold... then release into a smooth, soft expression. Like warm butter melting.', timer: 15 },
      { title: 'Legs & Feet', emoji: '🦵', text: 'Point your toes hard, tense your calves and thighs all at once. Hold tightly... then let everything go loose. Feel your legs become heavy and warm.', timer: 15 },
    ],
    completionMsg: "Every muscle in your body has been heard and released. You are held. 🌿"
  },
  {
    id: 'vagal-nerve',
    name: 'Vagal Nerve Activation',
    emoji: '⚡',
    tag: 'Heart',
    tagClass: 'blue',
    desc: 'Directly stimulate your vagus nerve to slow heart rate.',
    type: 'steps',
    steps: [
      { title: 'Humming Breath', emoji: '🎵', text: 'Breathe in deeply. As you exhale, hum — a long, low "hmmmmm." The vibration stimulates your vagus nerve directly. Do this 3 times slowly.', timer: 30 },
      { title: 'Carotid Massage', emoji: '🤲', text: 'Very gently, with two fingers, massage the side of your neck just below your jawline. This area is sensitive. Light, circular strokes for 30 seconds on one side.', timer: 30 },
      { title: 'Cold Splash', emoji: '💧', text: 'Splash cold water on your face or place a cold damp cloth on your neck. The cold activates vagal tone quickly.', timer: 20 },
      { title: 'Extended Exhale', emoji: '🌬️', text: 'Inhale for 4 counts, exhale for 8 counts. The longer exhale is key — it shifts power from the sympathetic (fight/flight) to parasympathetic (rest) system.', timer: 40 },
      { title: 'Gargling', emoji: '🫧', text: 'Take a sip of water and gargle vigorously for 30 seconds. It sounds silly but it powerfully activates the vagus nerve through the throat muscles.', timer: 30 },
    ],
    completionMsg: "Your vagus nerve has been activated. Your body knows how to heal itself. You just helped it. 💚"
  },
  {
    id: 'guided-visualization',
    name: 'Guided Visualization',
    emoji: '🌅',
    tag: 'Mind',
    tagClass: 'purple',
    desc: 'Journey to a safe place in your mind.',
    type: 'steps',
    steps: [
      { title: 'Close Your Eyes', emoji: '😌', text: 'Find a comfortable position. Close your eyes gently. Take three slow breaths. With each exhale, let yourself become a little heavier, a little softer.', timer: 20 },
      { title: 'Find Your Safe Place', emoji: '🏡', text: 'Imagine a place where you feel completely safe and calm. A beach at dawn. A forest. Your favourite room. A place you\'ve been or somewhere you imagine. Let it appear.', timer: 30 },
      { title: 'Fill It with Detail', emoji: '🌈', text: 'What do you see there? What sounds are present — wind, water, silence? Is there a scent? What does the air feel like on your skin? Make it vivid and real.', timer: 35 },
      { title: 'Feel Safe There', emoji: '💚', text: 'You are completely safe here. Nothing can harm you. Let your body believe this. Feel the safety moving through your chest, your shoulders, your whole being.', timer: 30 },
      { title: 'Bring Faez / Abdullah Here', emoji: '🫂', text: 'Imagine your partner beside you in this safe place. Feel their presence. You are not alone. You are loved. Sit together in this peace for a moment.', timer: 35 },
    ],
    completionMsg: "You can return to that place any time. It belongs to you. Your love is your safety. 💙🌿"
  },
  {
    id: 'tapping-eft',
    name: 'EFT Tapping',
    emoji: '🫶',
    tag: 'Somatic',
    tagClass: 'purple',
    desc: 'Tapping acupressure points while acknowledging your feelings.',
    type: 'steps',
    steps: [
      { title: 'Karate Chop Point', emoji: '🤜', text: 'Tap the fleshy outer edge of your hand (like a karate chop). Say aloud or in your mind: "Even though I feel this anxiety, I deeply and completely love and accept myself." Tap 7 times.', timer: 20 },
      { title: 'Top of Head', emoji: '👆', text: 'Tap the very top of your head gently with your fingertips. Say: "This anxiety. This feeling in my chest. I acknowledge it." Tap 7 times rhythmically.', timer: 15 },
      { title: 'Eyebrow Point', emoji: '👁️', text: 'Tap just at the inner edge of your eyebrow, near your nose. Say: "I am safe. My body is trying to protect me. I thank it." Tap 7 times.', timer: 15 },
      { title: 'Under Eye Point', emoji: '😌', text: 'Tap on the bony ridge directly under your eye. Say: "I choose to release this fear. I am loved. I am okay." Tap 7 times softly.', timer: 15 },
      { title: 'Collarbone Point', emoji: '🫀', text: 'Tap just below your collarbone on either side. Say: "I am grounded. I am present. I am safe. I am deeply loved." Tap 7 times as you breathe slowly.', timer: 20 },
    ],
    completionMsg: "You tapped your way back to yourself. That took courage and gentleness. You have both. 🫶"
  }
];

const GREETINGS = [
  { emoji: '🌱', text: 'Hey there', sub: 'Take a breath. You\'re safe.' },
  { emoji: '💚', text: 'You\'re loved', sub: 'Abdullah & Faez are here for each other.' },
  { emoji: '🌊', text: 'Ride the wave', sub: 'This feeling will pass. You\'ve got this.' },
  { emoji: '🌿', text: 'You\'re brave', sub: 'Opening this app took courage.' },
  { emoji: '☁️', text: 'Just breathe', sub: 'One breath. That\'s all you need right now.' },
  { emoji: '🌅', text: 'This will pass', sub: 'Anxiety is temporary. Your love is permanent.' },
  { emoji: '🫂', text: 'Not alone', sub: 'Your partner holds you, even from a distance.' },
];

// ─── STATE ───────────────────────────────────────────────────
let settings = {
  myName: '',
  partnerName: '',
  partnerPhone: '',
};
let breathingInterval = null;
let stepTimerInterval = null;
let currentBreathCycle = 0;
let currentStepIndex = 0;
let currentExercise = null;
let notifPermission = 'default';

// ─── INIT ─────────────────────────────────────────────────────
window.addEventListener('load', () => {
  loadSettings();
  setTimeout(() => {
    document.getElementById('splash').classList.add('fade-out');
    setTimeout(() => {
      document.getElementById('splash').style.display = 'none';
      document.getElementById('app').classList.remove('hidden');
    }, 600);
  }, 1900);

  renderExerciseGrid();
  setRandomGreeting();
  registerServiceWorker();

  // Load settings into safety page
  syncSettingsToUI();
});

// ─── SETTINGS ────────────────────────────────────────────────
function loadSettings() {
  const saved = localStorage.getItem('calmtogether_settings');
  if (saved) settings = { ...settings, ...JSON.parse(saved) };
}

function saveSettings() {
  // Collect from wherever input fields exist
  const myNameEl = document.getElementById('my-name');
  const pnEl = document.getElementById('partner-name') || document.getElementById('s-partner-name');
  const ppEl = document.getElementById('partner-phone') || document.getElementById('s-partner-phone');
  if (myNameEl) settings.myName = myNameEl.value;
  if (pnEl) settings.partnerName = pnEl.value;
  if (ppEl) settings.partnerPhone = ppEl.value;
  localStorage.setItem('calmtogether_settings', JSON.stringify(settings));
}

function syncSettingsToUI() {
  const pn = document.getElementById('partner-name');
  const pp = document.getElementById('partner-phone');
  if (pn) pn.value = settings.partnerName || '';
  if (pp) pp.value = settings.partnerPhone || '';
}

// ─── NAVIGATION ──────────────────────────────────────────────
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('page-' + pageId)?.classList.add('active');
  document.getElementById('nav-' + pageId)?.classList.add('active');

  if (pageId === 'safety') syncSettingsToUI();
  if (pageId === 'home') setRandomGreeting();
}

// ─── GREETING ────────────────────────────────────────────────
function setRandomGreeting() {
  const g = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
  document.getElementById('greeting-emoji').textContent = g.emoji;
  const name = settings.myName ? `, ${settings.myName}` : '';
  document.getElementById('greeting-text').textContent = g.text + name;
  document.getElementById('greeting-sub').textContent = g.sub;
}

// ─── EXERCISE GRID ───────────────────────────────────────────
function renderExerciseGrid() {
  const grid = document.getElementById('exercise-grid');
  grid.innerHTML = EXERCISES.map(ex => `
    <div class="exercise-card" onclick="openExercise('${ex.id}')">
      <span class="ex-emoji">${ex.emoji}</span>
      <div class="ex-name">${ex.name}</div>
      <span class="ex-tag ${ex.tagClass}">${ex.tag}</span>
    </div>
  `).join('');
}

// ─── OPEN EXERCISE ───────────────────────────────────────────
function openExercise(id) {
  currentExercise = EXERCISES.find(e => e.id === id);
  if (!currentExercise) return;

  clearBreathingInterval();
  clearStepTimer();

  showPage('exercise');

  const container = document.getElementById('exercise-content');

  if (currentExercise.type === 'breathing') {
    renderBreathingExercise(container, currentExercise);
  } else {
    currentStepIndex = 0;
    renderStepExercise(container, currentExercise);
  }

  // Notify partner
  notifyPartnerExerciseStart(currentExercise.name);
}

// ─── BREATHING EXERCISE ──────────────────────────────────────
function renderBreathingExercise(container, ex) {
  currentBreathCycle = 0;
  let phaseIndex = 0;
  let running = false;
  let countdownInterval = null;

  container.innerHTML = `
    <div class="breathing-wrap">
      <h2>${ex.emoji} ${ex.name}</h2>
      <p class="ex-desc">${ex.desc}</p>
      <div class="breath-phase-label" id="phase-label">Press Start</div>
      <div class="breath-cycle-info" id="cycle-info">0 / ${ex.cycles} cycles</div>
      <div class="breath-circle-wrap">
        <div class="breath-circle" id="breath-circle">
          <div class="breath-count" id="breath-count">●</div>
          <div class="breath-label" id="breath-inner-label">Tap to start</div>
        </div>
      </div>
      <button class="btn-primary" id="breath-start-btn" onclick="toggleBreathing()">▶ Start</button>
    </div>
  `;

  function toggleBreathing() {
    if (running) {
      stopBreathing();
      document.getElementById('breath-start-btn').textContent = '▶ Start';
      document.getElementById('phase-label').textContent = 'Paused';
      document.getElementById('breath-inner-label').textContent = 'Tap to resume';
    } else {
      startBreathing();
      document.getElementById('breath-start-btn').textContent = '⏸ Pause';
    }
    running = !running;
  }
  window.toggleBreathing = toggleBreathing;

  function startBreathing() {
    runPhase();
  }

  function runPhase() {
    const phase = ex.phases[phaseIndex];
    const circle = document.getElementById('breath-circle');
    const phaseLabel = document.getElementById('phase-label');
    const countEl = document.getElementById('breath-count');
    const innerLabel = document.getElementById('breath-inner-label');

    if (!circle) return;

    phaseLabel.textContent = phase.label;
    innerLabel.textContent = phase.label;
    circle.className = 'breath-circle';
    void circle.offsetWidth;

    if (phase.label === 'Inhale') circle.classList.add('expanding');
    else if (phase.label === 'Exhale') circle.classList.add('contracting');
    else circle.classList.add('holding');

    let timeLeft = phase.duration;
    countEl.textContent = timeLeft;

    clearInterval(countdownInterval);
    countdownInterval = setInterval(() => {
      timeLeft--;
      if (countEl) countEl.textContent = timeLeft > 0 ? timeLeft : '';
      if (timeLeft <= 0) {
        clearInterval(countdownInterval);
        phaseIndex++;
        if (phaseIndex >= ex.phases.length) {
          phaseIndex = 0;
          currentBreathCycle++;
          const cycleInfo = document.getElementById('cycle-info');
          if (cycleInfo) cycleInfo.textContent = `${currentBreathCycle} / ${ex.cycles} cycles`;
          if (currentBreathCycle >= ex.cycles) {
            running = false;
            clearInterval(countdownInterval);
            showCompletion(container, ex);
            return;
          }
        }
        if (running) runPhase();
      }
    }, 1000);

    breathingInterval = countdownInterval;
  }

  function stopBreathing() {
    clearInterval(countdownInterval);
    breathingInterval = null;
    const circle = document.getElementById('breath-circle');
    if (circle) circle.className = 'breath-circle';
  }
}

function clearBreathingInterval() {
  if (breathingInterval) { clearInterval(breathingInterval); breathingInterval = null; }
}

// ─── STEP EXERCISE ───────────────────────────────────────────
function renderStepExercise(container, ex) {
  const step = ex.steps[currentStepIndex];
  const progress = ((currentStepIndex) / ex.steps.length) * 100;
  const isLast = currentStepIndex === ex.steps.length - 1;

  container.innerHTML = `
    <div class="step-exercise">
      <h2>${ex.emoji} ${ex.name}</h2>
      <p class="ex-desc">${ex.desc}</p>
      <div class="step-progress-bar">
        <div class="step-progress-fill" style="width:${progress}%"></div>
      </div>
      <div class="step-card">
        <div class="step-card-num">Step ${currentStepIndex + 1} of ${ex.steps.length} — ${step.emoji}</div>
        <div class="step-card-title">${step.title}</div>
        <div class="step-card-text">${step.text}</div>
        <div class="step-timer" id="step-timer">${step.timer}</div>
      </div>
      <div class="step-nav">
        ${currentStepIndex > 0 ? '<button class="btn-secondary" onclick="goStep(-1)">← Back</button>' : ''}
        <button class="btn-primary" onclick="goStep(1)">${isLast ? 'Finish ✓' : 'Next →'}</button>
      </div>
    </div>
  `;

  startStepTimer(step.timer);
}

function goStep(dir) {
  clearStepTimer();
  const ex = currentExercise;
  const newIndex = currentStepIndex + dir;

  if (newIndex >= ex.steps.length) {
    showCompletion(document.getElementById('exercise-content'), ex);
    return;
  }
  if (newIndex < 0) return;

  currentStepIndex = newIndex;
  renderStepExercise(document.getElementById('exercise-content'), ex);
}
window.goStep = goStep;

function startStepTimer(seconds) {
  let t = seconds;
  const el = document.getElementById('step-timer');
  if (!el) return;

  stepTimerInterval = setInterval(() => {
    t--;
    const timerEl = document.getElementById('step-timer');
    if (timerEl) timerEl.textContent = t > 0 ? t : '✓';
    if (t <= 0) clearStepTimer();
  }, 1000);
}

function clearStepTimer() {
  if (stepTimerInterval) { clearInterval(stepTimerInterval); stepTimerInterval = null; }
}

// ─── COMPLETION ──────────────────────────────────────────────
function showCompletion(container, ex) {
  clearBreathingInterval();
  clearStepTimer();

  container.innerHTML = `
    <div class="completion-card">
      <span class="big-emoji">🌿</span>
      <h2>Exercise Complete</h2>
      <p>${ex.completionMsg}</p>
      <button class="btn-primary" onclick="showPage('home')">Back to Home</button>
      <br/><br/>
      <button class="btn-okay" onclick="sendOkay()">💚 Let partner know I'm okay</button>
    </div>
  `;

  showNotif(`${ex.name} complete! Great job 🌿`);
  sendDesktopNotification('Exercise Complete 🌿', `You finished ${ex.name}. You did beautifully.`);
}

// ─── SAFETY FEATURES ─────────────────────────────────────────
function triggerSOS() {
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const name = settings.myName || 'your partner';
      const partner = settings.partnerName || 'your partner';
      const phone = settings.partnerPhone;

      const locationUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const msg = `🆘 SOS from ${name}! I am having a panic/anxiety episode. Please come or call me. My location: ${locationUrl}`;

      const overlay = document.getElementById('sos-overlay');
      document.getElementById('sos-message').innerHTML = `
        Your SOS has been prepared for <strong>${partner}</strong>.<br/><br/>
        ${phone ? `<a href="https://wa.me/${phone.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}" style="color:var(--green-dark);font-weight:600;">📱 Tap to send via WhatsApp →</a>` : 'Please add your partner\'s phone in Safety settings first.'}
        <br/><br/>
        <small style="color:var(--text3)">Location attached: ${locationUrl}</small>
      `;
      overlay.classList.remove('hidden');

      sendDesktopNotification('SOS Sent 🆘', `Help message prepared for ${partner}`);
    },
    (err) => {
      // No location — send without it
      const name = settings.myName || 'your partner';
      const partner = settings.partnerName || 'your partner';
      const phone = settings.partnerPhone;
      const msg = `🆘 SOS from ${name}! I am having a panic/anxiety episode. Please come or call me right away.`;

      const overlay = document.getElementById('sos-overlay');
      document.getElementById('sos-message').innerHTML = `
        SOS prepared for <strong>${partner}</strong>.<br/><br/>
        ${phone ? `<a href="https://wa.me/${phone.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}" style="color:var(--green-dark);font-weight:600;">📱 Tap to send via WhatsApp →</a>` : 'Add your partner\'s phone in Safety settings first.'}
        <br/><br/>
        <small style="color:var(--text3)">Enable location for a location link.</small>
      `;
      overlay.classList.remove('hidden');
    }
  );
}

function closeSOS() {
  document.getElementById('sos-overlay').classList.add('hidden');
}
window.closeSOS = closeSOS;

function sendOkay() {
  const name = settings.myName || 'Me';
  const partner = settings.partnerName || 'partner';
  const phone = settings.partnerPhone;
  const msg = `💚 Hi! This is ${name}. I'm okay now. The anxiety has passed. Thank you for being there for me. Love you 🌿`;

  if (phone) {
    const url = `https://wa.me/${phone.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  }

  showNotif(`"I'm Okay" message prepared for ${partner} 💚`);
  sendDesktopNotification('Doing better 💚', `Message prepared for ${partner}`);
}

function shareLocation() {
  const statusEl = document.getElementById('location-status');
  if (statusEl) statusEl.textContent = '⏳ Getting your location...';

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const locationUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const phone = settings.partnerPhone;
      const name = settings.myName || 'Me';
      const partner = settings.partnerName || 'partner';
      const msg = `📍 Hi! ${name} is sharing their location with you: ${locationUrl}`;

      if (statusEl) statusEl.innerHTML = `✅ Location: <a href="${locationUrl}" target="_blank" style="color:var(--green-dark)">${lat.toFixed(4)}, ${lng.toFixed(4)}</a>`;

      if (phone) {
        const waUrl = `https://wa.me/${phone.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`;
        window.open(waUrl, '_blank');
      } else {
        showNotif('Add partner\'s phone in settings to share location 📱');
      }
    },
    (err) => {
      if (statusEl) statusEl.textContent = '❌ Location access denied. Please allow location in browser settings.';
    }
  );
}

function notifyPartnerExerciseStart(exerciseName) {
  const phone = settings.partnerPhone;
  const name = settings.myName || 'Your partner';
  const partner = settings.partnerName;

  // Silent — only send desktop notification to self
  sendDesktopNotification(`${name} started an exercise 🌿`, `${exerciseName} — they\'re taking care of themselves 💚`);
}

// ─── NOTIFICATIONS ───────────────────────────────────────────
function showNotif(text) {
  const popup = document.getElementById('notification-popup');
  const textEl = popup.querySelector('.notif-text');
  textEl.textContent = text;
  popup.classList.remove('hidden');
  popup.classList.add('show');
  setTimeout(() => {
    popup.classList.remove('show');
    setTimeout(() => popup.classList.add('hidden'), 400);
  }, 4000);
}

function closeNotif() {
  const popup = document.getElementById('notification-popup');
  popup.classList.remove('show');
  setTimeout(() => popup.classList.add('hidden'), 400);
}
window.closeNotif = closeNotif;

function requestNotifications() {
  const statusEl = document.getElementById('notif-status');
  if (!('Notification' in window)) {
    if (statusEl) statusEl.textContent = '❌ Notifications not supported on this device.';
    return;
  }
  Notification.requestPermission().then(perm => {
    notifPermission = perm;
    if (perm === 'granted') {
      if (statusEl) statusEl.textContent = '✅ Notifications enabled!';
      new Notification('Calm Together 🌿', { body: 'Notifications are on. We\'re here for you.', icon: 'icons/icon-192.png' });
    } else {
      if (statusEl) statusEl.textContent = '❌ Notifications blocked. Please allow in browser settings.';
    }
  });
}

function sendDesktopNotification(title, body) {
  if (Notification.permission === 'granted') {
    new Notification(title, { body, icon: 'icons/icon-192.png' });
  }
}

// ─── SETTINGS MODAL ──────────────────────────────────────────
function openSettings() {
  const tpl = document.getElementById('settings-tpl');
  const content = document.getElementById('modal-content');
  content.innerHTML = tpl.innerHTML;

  // Fill in saved values
  const myNameEl = document.getElementById('my-name');
  const pnEl = document.getElementById('s-partner-name');
  const ppEl = document.getElementById('s-partner-phone');
  if (myNameEl) myNameEl.value = settings.myName || '';
  if (pnEl) pnEl.value = settings.partnerName || '';
  if (ppEl) ppEl.value = settings.partnerPhone || '';

  document.getElementById('modal').classList.remove('hidden');
}

function closeModal() {
  saveSettings();
  syncSettingsToUI();
  document.getElementById('modal').classList.add('hidden');
}
window.closeModal = closeModal;
window.openSettings = openSettings;
window.saveSettings = saveSettings;

// Click outside modal to close
document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// ─── SERVICE WORKER ──────────────────────────────────────────
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').then(() => {
      console.log('SW registered ✅');
    }).catch(e => console.log('SW error', e));
  }
}

// ─── EXPOSE GLOBALS ──────────────────────────────────────────
window.showPage = showPage;
window.openExercise = openExercise;
window.triggerSOS = triggerSOS;
window.sendOkay = sendOkay;
window.shareLocation = shareLocation;
window.requestNotifications = requestNotifications;
