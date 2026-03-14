// ===== Custom Cursor =====
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});
function animateCursor() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top = ringY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();
document.querySelectorAll('a, button, .cursor-hover-target, input, textarea, select, .style-card, .gallery-item, .usecase-card, .pricing-card').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// ===== Scroll Progress & Navbar & Back to Top =====
const progressBar = document.getElementById('progress-bar');
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('back-to-top');

// Add visible class immediately to trigger animation
setTimeout(() => navbar.classList.add('visible'), 100);

window.addEventListener('scroll', () => {
  let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  progressBar.style.width = (winScroll / height) * 100 + "%";
  if (winScroll > 50) {
    navbar.style.background = 'rgba(7, 12, 24, 0.95)';
    navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
  } else {
    navbar.style.background = 'rgba(7, 12, 24, 0.88)';
    navbar.style.boxShadow = 'none';
  }
  if (winScroll > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({top: 0, behavior: 'smooth'});
});

// ===== Announcement Bar Close =====
const announceBar = document.getElementById('announce-bar');
const announceClose = document.getElementById('announce-close');
if(announceClose) {
    announceClose.addEventListener('click', () => {
    announceBar.style.display = 'none';
    });
}

// ===== Mobile Menu Toggle =====
const mobileToggle = document.getElementById('mobile-toggle');
const mobileMenu = document.getElementById('mobile-menu');
if(mobileToggle){
    mobileToggle.addEventListener('click', () => {
        if(mobileMenu.style.display === 'block'){
            mobileMenu.style.display = 'none';
        } else {
            mobileMenu.style.display = 'block';
        }
    });
}
document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.style.display = 'none');
});

// ===== Scroll Reveal Animation =====
const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);
document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

// ===== Number Counter Animation =====
const statsObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target;
      const endVal = parseInt(target.getAttribute('data-target'));
      const duration = 2000;
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        target.innerText = Math.floor(progress * endVal) + (target.id === 'stat3' ? 'M+' : '+');
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
      observer.unobserve(target);
    }
  });
}, observerOptions);
document.querySelectorAll('.hero-stat-num').forEach(el => statsObserver.observe(el));

// ===== FAQ Accordion =====
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
    if (!isActive) item.classList.add('active');
  });
});

// ===== Pricing Toggle =====
const toggleSwitch = document.getElementById('pricing-toggle-switch');
const labelMonthly = document.getElementById('label-monthly');
const labelAnnual = document.getElementById('label-annual');
const pricePro = document.getElementById('price-pro');
const priceStudio = document.getElementById('price-studio');
const periodLabels = document.querySelectorAll('.price-period');

if(toggleSwitch) {
    toggleSwitch.addEventListener('click', () => {
    toggleSwitch.classList.toggle('on');
    const isAnnual = toggleSwitch.classList.contains('on');
    if (isAnnual) {
        labelAnnual.classList.add('active');
        labelMonthly.classList.remove('active');
        pricePro.innerText = '$19';
        priceStudio.innerText = '$49';
        periodLabels.forEach(l => l.innerText = '/mo, billed annually');
    } else {
        labelMonthly.classList.add('active');
        labelAnnual.classList.remove('active');
        pricePro.innerText = '$29';
        priceStudio.innerText = '$79';
        periodLabels.forEach(l => l.innerText = '/mo');
    }
    });
}

// ===== Interactive Demo logic =====
const demoInput = document.getElementById('demo-text-input');
const demoType = document.getElementById('demo-type-select');
const demoOutput = document.getElementById('demo-output-text');
const demoSpinner = document.getElementById('demo-spinner');
const demoResult = document.getElementById('demo-result-panel');
const demoInitialText = document.getElementById('demo-initial-text');
const styleTabs = document.querySelectorAll('.style-tab');

let currentStyle = 'shonen';
styleTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    styleTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentStyle = tab.getAttribute('data-style');
    updateDemoUI();
  });
});

if(demoInput) {
    demoInput.addEventListener('input', () => {
    if(demoInput.value.trim() !== '') updateDemoUI();
    });
}

if(demoType) {
    demoType.addEventListener('change', updateDemoUI);
}

function updateDemoUI() {
  const text = demoInput.value.trim();
  if(!text) {
    demoInitialText.style.display = 'block';
    demoSpinner.style.display = 'none';
    demoResult.style.display = 'none';
    return;
  }
  demoInitialText.style.display = 'none';
  demoResult.style.display = 'none';
  demoSpinner.style.display = 'block';
  setTimeout(() => {
    demoSpinner.style.display = 'none';
    demoResult.style.display = 'block';
    demoOutput.innerText = text;
    const styleFontMap = {
      'shonen': "'Bangers', cursive",
      'shojo': "'Dancing Script', cursive", // Just an illusion for demo
      'seinen': "'DM Sans', sans-serif"
    };
    demoOutput.style.fontFamily = styleFontMap[currentStyle] || "'Bangers', cursive";
  }, 600);
}

// ===== Toast Notification System =====
const toastContainer = document.getElementById('toast-container');
function showToast(message, icon = 'check-circle') {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i data-lucide="${icon}" class="toast-icon"></i> <span>${message}</span>`;
  toastContainer.appendChild(toast);
  lucide.createIcons();
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// Intercept forms for demo
document.getElementById('cta-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Thanks! We will be in touch shortly.');
  e.target.reset();
});
document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Subscribed successfully!');
  e.target.reset();
});

// ===== Modal Logic =====
const modal = document.getElementById('checkout-modal');
const closeBtns = document.querySelectorAll('.modal-close, .close-modal-btn');
const getStartedBtns = document.querySelectorAll('.pricing-card .btn');

getStartedBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const planName = btn.closest('.pricing-card').querySelector('.pricing-name').innerText;
    const planPrice = btn.closest('.pricing-card').querySelector('.price-num').innerText;
    document.getElementById('modal-plan-name').innerText = planName + ' Plan';
    document.getElementById('modal-plan-price').innerText = planPrice + (document.getElementById('pricing-toggle-switch')?.classList.contains('on') ? '/mo (billed annually)' : '/mo');
    document.getElementById('modal-total').innerText = planPrice;
    modal.classList.add('active');
  });
});

closeBtns.forEach(btn => {
  btn.addEventListener('click', () => modal.classList.remove('active'));
});

// Initialize Lucide icons
lucide.createIcons();
