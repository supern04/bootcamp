// Initialize Lucide Icons
lucide.createIcons();

// Sticky Header Logic
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('bg-spaceNavy/80', 'backdrop-blur-md', 'py-4', 'border-b', 'border-white/5', 'shadow-lg');
    navbar.classList.remove('py-6');
  } else {
    navbar.classList.remove('bg-spaceNavy/80', 'backdrop-blur-md', 'py-4', 'border-b', 'border-white/5', 'shadow-lg');
    navbar.classList.add('py-6');
  }
});

// 1. Hero Typing Animation
const titleText = "결과가 증명하는 반도체 실무 교육의 완성";
const typingSpan = document.getElementById('typing-title');
const heroDesc = document.getElementById('hero-desc');
const metricsDashboard = document.getElementById('metrics-dashboard');
let typeIndex = 0;

function typeTitle() {
  if (typeIndex < titleText.length) {
    typingSpan.textContent += titleText.charAt(typeIndex);
    typeIndex++;
    setTimeout(typeTitle, 100);
  } else {
    // Typing done: remove cursor blink class, show description, dashboard, and start count-ups
    typingSpan.classList.remove('typing-cursor');
    heroDesc.classList.remove('opacity-0');
    metricsDashboard.classList.remove('opacity-0', 'translate-y-10');
    startMetricsCountUp();
  }
}

// Start typing on window load
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(typeTitle, 500);
});

// 2. Metrics CountUp Logic
let countUpsStarted = false;
function startMetricsCountUp() {
  if (countUpsStarted) return;
  countUpsStarted = true;

  const elements = document.querySelectorAll('.countup');
  elements.forEach(el => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000;
    let start = 0;
    const incrementTime = Math.floor(duration / target);

    const timer = setInterval(() => {
      start += 1;
      el.textContent = start;
      if (start === target) {
        clearInterval(timer);
      }
    }, incrementTime);
  });
}

// 3. Interactive MBTI Quiz Engine
let userMajor = '';
let userInterest = '';

const step1El = document.getElementById('quiz-step-1');
const step2El = document.getElementById('quiz-step-2');
const step3El = document.getElementById('quiz-step-3');
const progressBar = document.getElementById('quiz-progress');

function selectMajor(majorVal) {
  userMajor = majorVal;
  
  // Transition out Step 1 -> show Step 2
  step1El.classList.add('fade-out');
  setTimeout(() => {
    step1El.classList.add('hidden');
    step1El.classList.remove('fade-out');

    step2El.classList.remove('hidden');
    setTimeout(() => {
      step2El.classList.add('fade-in');
      step2El.classList.remove('opacity-0', 'translate-x-10');
    }, 50);

    progressBar.style.width = '66.6%';
  }, 400);
}

function selectInterest(interestVal) {
  userInterest = interestVal;

  // Transition out Step 2 -> show Recommendation Card
  step2El.classList.add('fade-out');
  setTimeout(() => {
    step2El.classList.add('hidden');
    step2El.classList.remove('fade-out');

    generateRecommendation();

    step3El.classList.remove('hidden');
    setTimeout(() => {
      step3El.classList.add('fade-in');
      step3El.classList.remove('opacity-0', 'scale-95');
    }, 50);

    progressBar.style.width = '100%';
  }, 400);
}

function prevStep(stepNum) {
  if (stepNum === 1) {
    step2El.classList.add('fade-out');
    setTimeout(() => {
      step2El.classList.add('hidden');
      step2El.classList.remove('fade-out', 'fade-in');
      step2El.classList.add('opacity-0', 'translate-x-10');

      step1El.classList.remove('hidden');
      setTimeout(() => {
        step1El.classList.add('fade-in');
      }, 50);

      progressBar.style.width = '33.3%';
    }, 400);
  }
}

function resetQuiz() {
  userMajor = '';
  userInterest = '';
  
  step3El.classList.add('fade-out');
  setTimeout(() => {
    step3El.classList.add('hidden');
    step3El.classList.remove('fade-out', 'fade-in');
    step3El.classList.add('opacity-0', 'scale-95');

    step1El.classList.remove('hidden');
    setTimeout(() => {
      step1El.classList.add('fade-in');
    }, 50);

    progressBar.style.width = '33.3%';
  }, 400);
}

function generateRecommendation() {
  const iconContainer = document.getElementById('result-icon-container');
  const badge = document.getElementById('result-badge');
  const title = document.getElementById('result-title');
  const subtitle = document.getElementById('result-subtitle');
  const target = document.getElementById('result-target');
  const desc = document.getElementById('result-desc');
  const duration = document.getElementById('result-duration');
  const skillsContainer = document.getElementById('result-skills');

  skillsContainer.innerHTML = ''; // Clear prior skill tags

  if (userMajor === 'stem') {
    if (userInterest === 'design') {
      // Immersive Circuit Design
      iconContainer.innerHTML = '<i data-lucide="cpu" class="w-8 h-8 text-neonCyan"></i>';
      badge.textContent = '이공계 설계 추천';
      badge.className = "px-3 py-1 rounded-full bg-neonCyan/15 border border-neonCyan/30 text-neonCyan text-xs font-semibold tracking-wider uppercase font-tech";
      title.textContent = '반도체 회로 설계 몰입형 실무 Track';
      subtitle.textContent = '회로 시뮬레이션부터 칩 레이아웃 검증까지';
      target.textContent = '반도체 소자 및 설계 분야 R&D 취업을 희망하는 이공계 전공자';
      desc.textContent = 'EDA 툴을 활용한 직접 설계 실습 및 국내 Top-tier 설계 연구원 출신 강사진의 밀착 멘토링을 통해 실무 투입 가능한 수준의 회로 설계 엔지니어를 양성합니다.';
      duration.textContent = '6개월 (주 5일, 몰입형)';
      
      const skills = ['Cadence Virtuoso', 'Verilog/VHDL', 'Spice Simulation', 'Layout LVS/DRC'];
      skills.forEach(skill => {
        const span = document.createElement('span');
        span.className = "text-xs px-2.5 py-1 rounded bg-spaceNavy border border-white/5 text-gray-400 font-tech";
        span.textContent = skill;
        skillsContainer.appendChild(span);
      });
    } else {
      // Immersive Equipment
      iconContainer.innerHTML = '<i data-lucide="layers" class="w-8 h-8 text-electricBlue"></i>';
      badge.textContent = '이공계 장비 추천';
      badge.className = "px-3 py-1 rounded-full bg-electricBlue/15 border border-electricBlue/30 text-electricBlue text-xs font-semibold tracking-wider uppercase font-tech";
      title.textContent = '반도체 장비 엔지니어링 몰입형 실무 Track';
      subtitle.textContent = 'FAB 클린룸 실습과 핵심 장비 셋업 기술 습득';
      target.textContent = '반도체 장비사 및 대기업 인프라 엔지니어를 목표로 하는 이공계 인재';
      desc.textContent = '대학 내 고성능 Cleanroom을 활용해 실제 8인치/12인치 반도체 공정 장비를 유지 보수하고 분해 조립하는 실습 위주의 커리큘럼입니다. 글로벌 장비사 협약 과정.';
      duration.textContent = '6개월 (주 5일, FAB 실습 포함)';
      
      const skills = ['Vacuum System', 'Plasma Etch/CVD', 'Photo Lithography', 'PLC & Sensor Control'];
      skills.forEach(skill => {
        const span = document.createElement('span');
        span.className = "text-xs px-2.5 py-1 rounded bg-spaceNavy border border-white/5 text-gray-400 font-tech";
        span.textContent = skill;
        skillsContainer.appendChild(span);
      });
    }
  } else {
    // Non-STEM: Microdegree
    iconContainer.innerHTML = '<i data-lucide="book-open" class="w-8 h-8 text-purple-400"></i>';
    badge.textContent = '비이공계 최적화';
    badge.className = "px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-400 text-xs font-semibold tracking-wider uppercase font-tech";
    title.textContent = '반도체 마이크로디그리 (기초/실무 연계) Track';
    subtitle.textContent = '비전공자 맞춤형 반도체 기초부터 실무 프로젝트까지';
    target.textContent = '반도체 산업으로의 직무 전환 및 기술 영업/PM 취업을 희망하는 비이공계 대학생';
    desc.textContent = '수학/물리 기초가 부족해도 걱정 없습니다. 반도체 8대 공정의 이론적 배경부터 시작하여 공정 시뮬레이터를 통한 가상 실습, 비즈니스 기술 협업 역량을 단계별로 쌓아 올립니다.';
    duration.textContent = '4개월 (온/오프라인 하이브리드)';
    
    const skills = ['반도체 8대 공정 기초', '반도체 시장 & 밸류체인', '가상 공정 시뮬레이터', 'IT/반도체 협업 프로젝트'];
    skills.forEach(skill => {
      const span = document.createElement('span');
      span.className = "text-xs px-2.5 py-1 rounded bg-spaceNavy border border-white/5 text-gray-400 font-tech";
      span.textContent = skill;
      skillsContainer.appendChild(span);
    });
  }

  // Re-create lucide icons in the result container
  lucide.createIcons();
}

// 4. Parallax Scroll displacement engine
window.addEventListener('scroll', () => {
  const parallaxImgs = document.querySelectorAll('.parallax-img');
  
  parallaxImgs.forEach(img => {
    const parentRect = img.parentElement.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    
    // Calculate offset only when image box is on the screen
    if (parentRect.top < viewportHeight && parentRect.bottom > 0) {
      // Range: -50px to 50px translation
      const pctScrolled = (parentRect.top + parentRect.height) / (viewportHeight + parentRect.height);
      const yOffset = (pctScrolled - 0.5) * 100;
      img.style.transform = `scale(1.15) translateY(${yOffset}px)`;
    }
  });
});

// 5. Registration Modal Management
const modalEl = document.getElementById('apply-modal');
const modalPanel = modalEl.querySelector('.neon-glow-cyan');
const formView = document.getElementById('modal-form-view');
const successView = document.getElementById('modal-success-view');
const formElement = document.getElementById('bootcamp-form');

function openModal() {
  modalEl.classList.remove('hidden');
  setTimeout(() => {
    modalPanel.classList.remove('scale-95', 'opacity-0');
    modalPanel.classList.add('scale-100', 'opacity-100');
  }, 50);
}

function closeModal() {
  modalPanel.classList.add('scale-95', 'opacity-0');
  modalPanel.classList.remove('scale-100', 'opacity-100');
  setTimeout(() => {
    modalEl.classList.add('hidden');
    // Reset states
    formView.classList.remove('hidden');
    successView.classList.add('hidden');
    formElement.reset();
  }, 300);
}

function submitForm(e) {
  e.preventDefault();
  // Simulate form submission animation transition
  const submitBtn = formElement.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.innerHTML = '제출하는 중... <i data-lucide="refresh-cw" class="w-4 h-4 animate-spin"></i>';
  lucide.createIcons();

  setTimeout(() => {
    // Success
    formView.classList.add('hidden');
    successView.classList.remove('hidden');
    submitBtn.disabled = false;
    submitBtn.innerHTML = '지원서 제출하기 <i data-lucide="send" class="w-4 h-4"></i>';
    lucide.createIcons();
  }, 1000);
}
