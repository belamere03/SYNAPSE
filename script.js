/* ── LOADER ── */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    // Wait for bar animation (≈2.1s) then fade out
    setTimeout(() => loader.classList.add('hidden'), 2100);
  });
  // Fallback in case load fires late
  setTimeout(() => loader.classList.add('hidden'), 2800);

  /* ── NAV SCROLL SHADOW ── */
  const nav = document.getElementById('main-nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  /* ── ACADEMICS: bar animation on scroll ── */
  const academicsObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.cb-bar').forEach(bar => bar.classList.add('animated'));
        academicsObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.25 });
  const builder = document.querySelector('.curriculum-builder');
  if (builder) academicsObserver.observe(builder);

  /* ── ACADEMICS: tab switcher ── */
  const tabData = {
    cbse: {
      tracks: [
        { label:'STEM', w:'88%', pct:'88%' },
        { label:'Humanities', w:'72%', pct:'72%' },
        { label:'AI Literacy', w:'75%', pct:'75%' },
        { label:'Arts', w:'60%', pct:'60%' },
        { label:'Sports', w:'50%', pct:'50%' }
      ],
      subjects: ['Mathematics','Physics','Chemistry','Biology','Computer Science','English','History','Economics','AI & Data','Design Thinking','Ethics & Society','Robotics']
    },
    ib: {
      tracks: [
        { label:'Lang & Lit', w:'90%', pct:'90%' },
        { label:'Sciences', w:'82%', pct:'82%' },
        { label:'Maths', w:'85%', pct:'85%' },
        { label:'Arts', w:'78%', pct:'78%' },
        { label:'TOK', w:'65%', pct:'65%' }
      ],
      subjects: ['TOK','Extended Essay','Maths AA','Maths AI','Physics HL','Chemistry HL','Biology HL','English A','History HL','Visual Arts','Film Studies','Psychology']
    },
    ai: {
      tracks: [
        { label:'AI Literacy', w:'98%', pct:'98%' },
        { label:'STEM', w:'85%', pct:'85%' },
        { label:'Data Science', w:'90%', pct:'90%' },
        { label:'Humanities', w:'65%', pct:'65%' },
        { label:'Ethics', w:'80%', pct:'80%' }
      ],
      subjects: ['Prompt Engineering','Machine Learning','Python','Data Structures','LLM Foundations','AI Ethics','Neural Networks','Computer Vision','NLP','Statistics','Algorithms','Robotics']
    },
    stem: {
      tracks: [
        { label:'Mathematics', w:'95%', pct:'95%' },
        { label:'Engineering', w:'88%', pct:'88%' },
        { label:'Physics', w:'90%', pct:'90%' },
        { label:'Chemistry', w:'82%', pct:'82%' },
        { label:'Biology', w:'75%', pct:'75%' }
      ],
      subjects: ['Calculus','Linear Algebra','Mechanics','Thermodynamics','Organic Chem','Genetics','Electronics','CAD & Design','3D Printing','Coding','Astronomy','Environmental Sci']
    }
  };

  function switchTab(btn, key) {
    document.querySelectorAll('.curr-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    const data = tabData[key];

    // rebuild tracks
    const tracksEl = document.getElementById('cbTracks');
    const barClasses = ['cb-bar-a','cb-bar-b','cb-bar-c','cb-bar-d','cb-bar-e'];
    tracksEl.innerHTML = data.tracks.map((t,i) => `
      <div class="cb-track">
        <div class="cb-track-label">${t.label}</div>
        <div class="cb-bar-wrap"><div class="cb-bar ${barClasses[i]}" style="--target-w:${t.w}"></div></div>
        <div class="cb-pct">${t.pct}</div>
      </div>`).join('');
    setTimeout(() => tracksEl.querySelectorAll('.cb-bar').forEach(b => b.classList.add('animated')), 30);

    // rebuild subjects
    const subsEl = document.getElementById('cbSubjects');
    subsEl.innerHTML = data.subjects.map((s,i) => `<div class="cb-subject" style="animation-delay:${i*0.04}s">${s}</div>`).join('');
  }

  /* ── STUDENT DASHBOARD: animated chart bars ── */
  const dashObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.perf-bar-fill').forEach(b => b.classList.add('animated'));
        e.target.querySelectorAll('.radial-ring').forEach(r => r.classList.add('animated'));
        e.target.querySelectorAll('.spark-line').forEach(s => s.classList.add('animated'));
        dashObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  const dashSection = document.querySelector('#dashboard');
  if (dashSection) dashObserver.observe(dashSection);

  /* tab switching for dashboard */
  function switchDashTab(btn, subject) {
    document.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.dash-subject-pane').forEach(p => p.classList.remove('active'));
    const pane = document.getElementById('pane-' + subject);
    if (pane) pane.classList.add('active');
  }

  /* ══ EVENTS FILTER ══ */
  function filterEvents(btn, category) {
    document.querySelectorAll('.ev-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#events-grid .ev-card').forEach(card => {
      if (category === 'all' || card.dataset.category === category) {
        card.style.display = '';
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = 'fadeInUp 0.4s ease forwards';
      } else {
        card.style.display = 'none';
      }
    });
  }

  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));

  /* ══ LOGIN MODAL ══ */
  const USERS = { 'aryan.kapoor': 'student2040' };

  function openLoginModal() {
    const m = document.getElementById('login-modal');
    m.style.display = 'flex';
    m.style.alignItems = 'center';
    m.style.justifyContent = 'center';
    document.getElementById('login-error').style.display = 'none';
    document.getElementById('login-user').value = '';
    document.getElementById('login-pass').value = '';
    setTimeout(() => document.getElementById('login-user').focus(), 100);
  }
  function closeLoginModal(e) {
    if (e && e.target !== document.getElementById('login-modal')) return;
    document.getElementById('login-modal').style.display = 'none';
  }
  function doLogin() {
    const u = document.getElementById('login-user').value.trim();
    const p = document.getElementById('login-pass').value;
    if (USERS[u] && USERS[u] === p) {
      document.getElementById('login-modal').style.display = 'none';
      window.location.href = 'dashboard.html';
    } else {
      document.getElementById('login-error').style.display = 'block';
    }
  }
  function doLogout() {
    window.location.href = 'index.html';
  }

  /* ══ EVENTS FILTER ══ */
  function filterEvents(btn, category) {
    document.querySelectorAll('.ev-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#events-grid .ev-card').forEach(card => {
      const show = category === 'all' || card.dataset.category === category;
      card.style.display = show ? '' : 'none';
      if (show) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';
        requestAnimationFrame(() => {
          card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        });
      }
    });
  }
  /* ══════════════════════════════════════
     VIRTUAL TOUR ENGINE
  ══════════════════════════════════════ */
  const VT_STEPS = [
    {
      section: null,
      tag: 'Hello!',
      tagIcon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93V18h-2v1.93C7.06 19.44 4.56 16.94 4.07 14H6v-2H4.07C4.56 9.06 7.06 6.56 10 6.07V8h2V6.07c2.94.49 5.44 2.99 5.93 5.93H16v2h1.93c-.49 2.94-2.99 5.44-5.93 5.93z',
      message: "Hi there! I'm ARIA — the AI guide of Synapse. \n\nI'll be taking you on a quick virtual tour of everything our school has to offer. We'll visit 7 key sections and I'll share some amazing facts along the way.\n\nReady? Let's go! ",
      fact: null,
      scroll: 0,
    },
    {
      section: '#about',
      tag: 'About Us',
      tagIcon: 'M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z',
      message: "Welcome to Synapse — established to redefine what education means in the 21st century.\n\nWe were founded on one bold belief: that every child learns differently, and technology can make truly personalised education a reality for all.",
      fact: 'Fun Fact: We have <strong>2,500+ students</strong> across all grades, supported by <strong>200+ expert educators</strong> and <strong>15+ innovation labs</strong>.',
    },
    {
      section: '#how',
      tag: 'How It Works',
      tagIcon: 'M19.5 10c-2.483 0-4.5 2.015-4.5 4.5S17.017 19 19.5 19 24 16.985 24 14.5 21.983 10 19.5 10z',
      message: "Our learning model follows a 5-step journey: Understand → Personalise → Engage → Practice → Grow.\n\nNo two students follow the exact same path. AI analyses each learner and builds a unique roadmap just for them from day one.",
      fact: 'Did you know? Students using our AI-personalised model show <strong>34% faster concept mastery</strong> compared to traditional classrooms.',
    },
    {
      section: '#features',
      tag: 'Facilities',
      tagIcon: 'M21 3H3v18h18V3zm-2 16H5V5h14v14zM7 10h2v7H7v-7zm4-3h2v10h-2V7zm4 6h2v4h-2v-4z',
      message: "Our facilities are unlike any school you've seen before. From AI Learning Assistants available 24/7, to fully immersive AR/VR classrooms, a Robotics & Innovation Lab, and a dedicated Maker Space.\n\nEvery room is designed to spark curiosity.",
      fact: 'Fact: Our smart classrooms use <strong>voice-enabled sessions</strong> and <strong>real-time collaborative displays</strong> — every board is interactive.',
    },
    {
      section: '#beyond',
      tag: 'Beyond Class',
      tagIcon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
      message: "Education doesn't stop when the bell rings. Our Beyond Class programme includes sports, arts, music, entrepreneurship clubs, industry mentorship sessions, and real-world community projects.\n\nWe build well-rounded humans, not just exam toppers.",
      fact: 'Stat: <strong>92% of students</strong> participate in at least one extracurricular programme. Our teams have won <strong>40+ inter-school competitions</strong> this year alone.',
    },
    {
      section: '#academics',
      tag: 'Academics',
      tagIcon: 'M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z',
      message: "Our curriculum blends CBSE rigour with an AI-enhanced hybrid framework. Students can choose from four tracks: CBSE Core, IB, AI Hybrid, or STEM+.\n\nNo rote learning here — we measure mastery through projects, portfolios and AI-graded micro-assessments.",
      fact: 'Result: <strong>98% of our Grade 12 students</strong> score above 85% in board exams. <strong>76% go on to top-tier universities</strong> globally.',
    },
    {
      section: '#faculty',
      tag: 'Faculty',
      tagIcon: 'M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z',
      message: "Our educators aren't just teachers — they're empowered with real-time AI analytics, student performance dashboards and AI co-pilot tools.\n\nMeet faculty like Dr. Priya Mehta (IIT Delhi), Mr. Arjun Sharma (ex-ISRO), and Mr. Rohan Verma (ex-Google).",
      fact: 'Teacher Satisfaction: Our faculty hold an average <strong>96.5% student satisfaction rating</strong>. Every educator is trained in AI-assisted pedagogy.',
    },
    {
      section: '#events',
      tag: 'Events & News',
      tagIcon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
      message: "Our students don't just learn — they compete, achieve and build! From winning national hackathons to Science Olympiad gold medals and robotics championships.\n\nThis is just a glimpse of the amazing things happening at Synapse every single month.",
      fact: ' This year: <strong>3 National Olympiad Golds</strong>, a <strong>1st place at HackFuture 2040</strong>, and a student ranked <strong>Top 50 globally</strong> at the AI Youth Summit.',
    },
    {
      section: null,
      tag: ' Tour Complete',
      tagIcon: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
      message: "That's the end of our virtual tour! 🎉\n\nI hope you got a feel for what makes Synapse truly special. We're not just a school — we're a launchpad for the next generation of thinkers, creators and innovators.\n\nFeel free to explore the site on your own, or click 'Enroll Now' to take the next step! 🚀",
      fact: null,
      final: true,
    },
  ];

  let vtStep = 0;
  let vtTypingTimer = null;
  let vtAutoTimer = null;
  let vtPaused = false;
  let vtPrevHighlight = null;

  function startVirtualTour() {
    vtStep = 0;
    vtPaused = false;
    const overlay = document.getElementById('vt-overlay');
    overlay.style.display = 'block';
    overlay.style.animation = 'none';
    overlay.offsetHeight;
    overlay.style.animation = 'vtSlideIn 0.4s ease forwards';
    // build dots
    const dotsEl = document.getElementById('vt-dots');
    dotsEl.innerHTML = VT_STEPS.map((_,i) => `<div class="vt-dot" id="vt-dot-${i}"></div>`).join('');
    vtRunStep();
  }

  function vtRunStep() {
    const step = VT_STEPS[vtStep];

    // clear previous highlight
    if (vtPrevHighlight) {
      vtPrevHighlight.classList.remove('vt-highlight');
      vtPrevHighlight = null;
    }

    // update dots
    VT_STEPS.forEach((_, i) => {
      const d = document.getElementById('vt-dot-' + i);
      if (!d) return;
      d.className = 'vt-dot' + (i < vtStep ? ' done' : i === vtStep ? ' active' : '');
    });

    // update step label
    document.getElementById('vt-step-label').textContent = `${vtStep + 1} / ${VT_STEPS.length}`;

    // update tag with fade
    const tagEl = document.getElementById('vt-tag');
    tagEl.style.opacity = '0';
    setTimeout(() => {
      document.getElementById('vt-tag-text').textContent = step.tag;
      tagEl.style.transition = 'opacity 0.3s';
      tagEl.style.opacity = '1';
    }, 150);

    // hide fact
    const factEl = document.getElementById('vt-fact');
    factEl.style.display = 'none';
    factEl.innerHTML = '';

    // update next button
    const nextBtn = document.getElementById('vt-next-btn');
    nextBtn.disabled = true;
    if (step.final) {
      nextBtn.innerHTML = '🎉 Finish';
    } else {
      nextBtn.innerHTML = 'Next <svg viewBox="0 0 24 24" style="width:11px;fill:white;display:inline;vertical-align:middle;"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>';
    }

    // scroll to section
    if (step.section) {
      const target = document.querySelector(step.section);
      if (target) {
        setTimeout(() => {
          const offset = target.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: offset, behavior: 'smooth' });
          setTimeout(() => {
            target.classList.add('vt-highlight');
            vtPrevHighlight = target;
          }, 700);
        }, 200);
      }
    } else if (vtStep === 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // typewriter
    vtTypeMessage(step.message, () => {
      if (step.fact) {
        factEl.innerHTML = step.fact;
        factEl.style.display = 'block';
        factEl.style.opacity = '0';
        factEl.style.transition = 'opacity 0.5s';
        requestAnimationFrame(() => { factEl.style.opacity = '1'; });
      }
      nextBtn.disabled = false;
      if (!step.final) {
        vtAutoTimer = setTimeout(() => {
          if (!vtPaused) vtNext();
        }, 5500);
      }
    });
  }

  function vtTypeMessage(text, onDone) {
    clearTimeout(vtTypingTimer);
    const el = document.getElementById('vt-message');
    el.innerHTML = '<span class="vt-cursor"></span>';
    const lines = text.split('\n');
    let charIdx = 0;
    let lineIdx = 0;
    let lineCharIdx = 0;
    let fullText = '';

    function typeChar() {
      if (vtPaused) {
        vtTypingTimer = setTimeout(typeChar, 30);
        return;
      }
      const currentLine = lines[lineIdx];
      if (lineCharIdx < currentLine.length) {
        fullText += currentLine[lineCharIdx];
        lineCharIdx++;
      } else {
        lineIdx++;
        lineCharIdx = 0;
        if (lineIdx < lines.length) {
          fullText += '\n';
        } else {
          // done
          el.innerHTML = fullText.replace(/\n/g, '<br>');
          if (onDone) onDone();
          return;
        }
      }
      el.innerHTML = fullText.replace(/\n/g, '<br>') + '<span class="vt-cursor"></span>';
      vtTypingTimer = setTimeout(typeChar, fullText.length > 80 ? 14 : 22);
    }
    typeChar();
  }

  function vtNext() {
    clearTimeout(vtAutoTimer);
    clearTimeout(vtTypingTimer);
    if (VT_STEPS[vtStep].final) {
      vtClose();
      return;
    }
    vtStep++;
    if (vtStep >= VT_STEPS.length) { vtClose(); return; }
    vtRunStep();
  }

  function vtSkipStep() {
    clearTimeout(vtAutoTimer);
    clearTimeout(vtTypingTimer);
    const step = VT_STEPS[vtStep];
    // On final step, close the tour
    if (step.final) { vtClose(); return; }
    // Otherwise jump straight to the next step
    vtStep++;
    if (vtStep >= VT_STEPS.length) { vtClose(); return; }
    vtRunStep();
  }

  function vtTogglePause() {
    vtPaused = !vtPaused;
    const btn = document.getElementById('vt-pause-btn');
    if (vtPaused) {
      btn.textContent = '▶';
      btn.title = 'Resume';
      clearTimeout(vtAutoTimer);
    } else {
      btn.textContent = '⏸';
      btn.title = 'Pause';
      // re-schedule auto advance if message is done
      if (!document.querySelector('.vt-cursor')) {
        const step = VT_STEPS[vtStep];
        if (!step.final) {
          vtAutoTimer = setTimeout(() => vtNext(), 3000);
        }
      }
    }
  }

  function vtClose() {
    clearTimeout(vtAutoTimer);
    clearTimeout(vtTypingTimer);
    if (vtPrevHighlight) {
      vtPrevHighlight.classList.remove('vt-highlight');
      vtPrevHighlight = null;
    }
    const overlay = document.getElementById('vt-overlay');
    overlay.style.animation = 'vtSlideOut 0.35s ease forwards';
    setTimeout(() => { overlay.style.display = 'none'; }, 350);
  }
// ── About Carousel ──────────────────────────────────────
let aboutIdx = 0;
const ABOUT_TOTAL = 5;
let aboutAutoTimer = null;

function aboutCarousel(dir) {
  aboutGoTo((aboutIdx + dir + ABOUT_TOTAL) % ABOUT_TOTAL);
}

function aboutGoTo(idx) {
  aboutIdx = idx;
  const track = document.getElementById('aboutTrack');
  if (track) track.style.transform = `translateX(-${idx * 100}%)`;
  document.querySelectorAll('.about-dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
  });
  resetAboutAuto();
}

function resetAboutAuto() {
  clearTimeout(aboutAutoTimer);
  aboutAutoTimer = setTimeout(() => aboutCarousel(1), 4500);
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('aboutTrack')) resetAboutAuto();
});