document.addEventListener('DOMContentLoaded', function () {

  // ===== NAVBAR SCROLL =====
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const handleScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // ===== MOBILE MENU =====
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = mobileBtn.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans.forEach(s => {
          s.style.transform = '';
          s.style.opacity = '';
        });
      }
    });

    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileBtn.querySelectorAll('span').forEach(s => {
          s.style.transform = '';
          s.style.opacity = '';
        });
      });
    });
  }

  // ===== CHATBOT =====
  const chatbotToggle = document.querySelector('.chatbot-toggle');
  const chatbotWindow = document.querySelector('.chatbot-window');
  const chatbotClose = document.querySelector('.chatbot-close');
  const chatMessages = document.querySelector('.chatbot-messages');
  const chatInput = document.querySelector('.chatbot-input');
  const chatSend = document.querySelector('.chatbot-send');
  const quickReplies = document.querySelectorAll('.quick-reply-btn');

  let chatOpen = false;
  let hasGreeted = false;

  const botResponses = {
    'emergency': {
      text: "🚨 We handle ALL plumbing emergencies 24/7! Our licensed plumbers typically arrive within 45-60 minutes.\n\nCall us NOW at (555) 247-3748 or use our Emergency Booking form. What's the emergency?",
      quick: ['Burst pipe', 'No hot water', 'Sewer backup', 'Gas leak']
    },
    'burst pipe': {
      text: "A burst pipe is critical! Please:\n1. Shut off your main water valve immediately\n2. Turn off your water heater\n3. Call us NOW at (555) 247-3748\n\nWe'll dispatch a plumber within the hour!",
      quick: ['Call now', 'Book online', 'Pricing info']
    },
    'no hot water': {
      text: "No hot water can be caused by a failed water heater, pilot light issue, or thermostat problem.\n\nWe specialize in same-day water heater repairs and replacements. Shall I book a technician for you?",
      quick: ['Book same-day', 'Get a quote', 'Pricing info']
    },
    'sewer backup': {
      text: "A sewer backup is a health hazard — please don't use any drains until we arrive! 🚨\n\nWe offer emergency sewer line services and hydro-jetting. Call (555) 247-3748 for immediate dispatch.",
      quick: ['Call now', 'What to do?', 'Service areas']
    },
    'gas leak': {
      text: "⚠️ GAS LEAK — PLEASE EVACUATE IMMEDIATELY! \n\n1. Leave your home now\n2. Don't use any switches or phones inside\n3. Call 911, then call your gas company\n4. Call us at (555) 247-3748 after you're safe\n\nWe are certified gas line plumbers.",
      quick: ['I am safe, need help', 'Service areas']
    },
    'pricing': {
      text: "Our pricing is always transparent — no surprise fees! 💰\n\n• Service call: FREE with repair\n• Drain cleaning: From $89\n• Water heater repair: From $150\n• Emergency (nights/weekends): $25 extra\n\nAll work comes with our 100% satisfaction guarantee!",
      quick: ['Get free quote', 'Book service', 'Emergency help']
    },
    'pricing info': {
      text: "Our pricing is always transparent — no surprise fees! 💰\n\n• Service call: FREE with repair\n• Drain cleaning: From $89\n• Water heater repair: From $150\n• Emergency (nights/weekends): $25 extra\n\nAll work comes with our 100% satisfaction guarantee!",
      quick: ['Get free quote', 'Book service', 'Emergency help']
    },
    'quote': {
      text: "I'd love to get you a FREE quote! For the fastest service, fill out our quote form on the Services page, or give us a call at (555) 247-3748.\n\nMost quotes are provided within 30 minutes! What service do you need?",
      quick: ['Drain cleaning', 'Water heater', 'Leak repair', 'Sewer service']
    },
    'get free quote': {
      text: "Getting a free quote is easy! Visit our Services page and fill out the quick quote form, or call us directly at (555) 247-3748.\n\nWe'll have a plumber contact you within 30 minutes!",
      quick: ['Book service', 'Pricing info', 'Emergency help']
    },
    'hours': {
      text: "🕐 Our hours:\n\n• Mon–Fri: 7:00 AM – 7:00 PM\n• Saturday: 8:00 AM – 5:00 PM\n• Sunday: By appointment\n• EMERGENCY: 24 hours / 7 days a week\n\nFor after-hours emergencies, we have an on-call plumber ready!",
      quick: ['Book service', 'Emergency help', 'Pricing info']
    },
    'service areas': {
      text: "📍 We proudly serve the greater Columbus, OH area including:\n\n• Columbus • Dublin • Powell\n• Westerville • Gahanna • Grove City\n• Hilliard • Upper Arlington\n\nNot sure if we cover your area? Call us at (555) 247-3748!",
      quick: ['Book service', 'Emergency help', 'Get free quote']
    },
    'drain cleaning': {
      text: "We offer professional drain cleaning starting at just $89! 🔧\n\nWe use high-powered hydro-jetting and snake tools to clear:\n• Kitchen drains • Bathroom drains\n• Main sewer lines • Storm drains\n\nSame-day service available! Want to book now?",
      quick: ['Book same-day', 'Get a quote', 'Pricing info']
    },
    'water heater': {
      text: "We install, repair, and replace all major water heater brands! 🔥\n\n• Tank water heaters\n• Tankless (on-demand) systems\n• Heat pump water heaters\n\nAsk about our energy-efficient tankless upgrades — they can save you up to 40% on energy bills!",
      quick: ['Get a quote', 'Book service', 'Pricing info']
    },
    'leak repair': {
      text: "We fix ALL types of leaks, big or small:\n\n• Pipe leaks & burst pipes\n• Faucet & fixture leaks\n• Slab leaks (non-invasive detection)\n• Roof/exterior pipe leaks\n\nDon't let a small leak become a big problem! Shall I book a plumber?",
      quick: ['Book service', 'Emergency help', 'Get a quote']
    },
    'sewer service': {
      text: "Our sewer services include:\n\n• Video camera inspection\n• Hydro-jetting\n• Sewer line repair\n• Trenchless sewer replacement\n\nWe can diagnose your sewer issue WITHOUT digging up your yard! Want a free inspection?",
      quick: ['Book inspection', 'Get a quote', 'Pricing info']
    },
    'book': {
      text: "Great choice! You can book in multiple ways:\n\n📞 Call: (555) 247-3748\n🚨 Emergency: (555) 247-3748\n💻 Online: Fill out our contact form\n\nOr I can help you right here! What service do you need?",
      quick: ['Drain cleaning', 'Water heater', 'Leak repair', 'Emergency help']
    },
    'book service': {
      text: "Ready to book? Call us at (555) 247-3748 or fill out the contact form on our Contact page. We'll confirm your appointment within 15 minutes!\n\nAvailable 7 days a week.",
      quick: ['Emergency help', 'Pricing info', 'Service areas']
    },
    'book same-day': {
      text: "Same-day service is available when you call before 2 PM! 📅\n\nCall us now: (555) 247-3748\n\nOur team will get you scheduled for the next available slot — often within 2–4 hours!",
      quick: ['Pricing info', 'Service areas', 'Emergency help']
    },
    'book inspection': {
      text: "We'll send a plumber with a sewer camera to inspect your line FREE with any sewer service! 📹\n\nCall (555) 247-3748 or fill out our contact form. We'll have a plumber out typically the same day or next morning.",
      quick: ['Pricing info', 'Service areas', 'Emergency help']
    },
    'what to do?': {
      text: "While you wait for our plumber:\n\n1. Turn off the main water shut-off valve\n2. Avoid using toilets, sinks, or drains\n3. Take photos of visible damage\n4. Keep children and pets away from the affected area\n\nWe'll be there as soon as possible!",
      quick: ['Call now', 'Book service', 'Service areas']
    },
    'call now': {
      text: "📞 Please call us immediately at:\n\n(555) 247-3748\n\nOur 24/7 emergency line is always staffed. A plumber is ready to be dispatched to your location!",
      quick: ['Service areas', 'Pricing info', 'Book service']
    },
    'i am safe, need help': {
      text: "Glad you're safe! Once the gas company has confirmed it's safe to re-enter, give us a call at (555) 247-3748.\n\nWe're certified gas line plumbers and can inspect, repair, and re-pressurize your gas system.",
      quick: ['Call now', 'Service areas', 'Pricing info']
    }
  };

  function addMessage(text, isUser = false) {
    if (!chatMessages) return;
    const msg = document.createElement('div');
    msg.className = `chat-message ${isUser ? 'user' : 'bot'}`;
    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.innerHTML = isUser ? '<i class="fas fa-user"></i>' : '<i class="fas fa-wrench"></i>';
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.style.whiteSpace = 'pre-line';
    bubble.textContent = text;
    msg.appendChild(avatar);
    msg.appendChild(bubble);
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function setQuickReplies(options) {
    const container = document.querySelector('.chatbot-quick-replies');
    if (!container) return;
    container.innerHTML = '';
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'quick-reply-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => handleUserMessage(opt));
      container.appendChild(btn);
    });
  }

  function getBotResponse(input) {
    const lc = input.toLowerCase().trim();
    for (const key of Object.keys(botResponses)) {
      if (lc.includes(key)) {
        return botResponses[key];
      }
    }
    return {
      text: "Thanks for reaching out! I can help with:\n\n• Emergency plumbing issues\n• Service pricing & quotes\n• Booking appointments\n• Hours & service areas\n\nOr call us directly: (555) 247-3748",
      quick: ['Emergency help', 'Pricing info', 'Book service', 'Service areas']
    };
  }

  function handleUserMessage(text) {
    addMessage(text, true);
    if (chatInput) chatInput.value = '';
    setTimeout(() => {
      const response = getBotResponse(text);
      addMessage(response.text);
      setQuickReplies(response.quick);
    }, 600);
  }

  if (chatbotToggle) {
    chatbotToggle.addEventListener('click', () => {
      chatOpen = !chatOpen;
      chatbotWindow.classList.toggle('open', chatOpen);
      const notification = chatbotToggle.querySelector('.chat-notification');
      if (notification) notification.style.display = 'none';
      if (chatOpen && !hasGreeted) {
        hasGreeted = true;
        setTimeout(() => {
          addMessage("👋 Hi there! I'm Sarah, Smith Plumbing's 24/7 virtual assistant.\n\nHow can I help you today? Whether it's an emergency or a routine service, we're here for you!");
          setQuickReplies(['Emergency help', 'Get a quote', 'Pricing info', 'Hours & location']);
        }, 300);
      }
    });
  }

  if (chatbotClose) {
    chatbotClose.addEventListener('click', () => {
      chatOpen = false;
      chatbotWindow.classList.remove('open');
    });
  }

  if (chatSend) {
    chatSend.addEventListener('click', () => {
      const text = chatInput?.value.trim();
      if (text) handleUserMessage(text);
    });
  }

  if (chatInput) {
    chatInput.addEventListener('keydown', e => {
      if (e.key === 'Enter' && chatInput.value.trim()) {
        handleUserMessage(chatInput.value.trim());
      }
    });
  }

  // Show notification bubble after 3 seconds
  setTimeout(() => {
    const notification = document.querySelector('.chat-notification');
    if (notification && !chatOpen) {
      notification.style.display = 'flex';
    }
  }, 3000);

  // ===== MODALS =====
  function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  // ===== LEAD FORM (Contact Page) =====
  const leadForm = document.getElementById('lead-form');
  if (leadForm) {
    leadForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = this.querySelector('[name="name"]')?.value || 'Customer';
      const service = this.querySelector('[name="service"]')?.value || 'General Inquiry';
      const phone = this.querySelector('[name="phone"]')?.value || '';

      const modal = document.getElementById('lead-success-modal');
      if (modal) {
        const nameEl = modal.querySelector('.customer-name');
        const serviceEl = modal.querySelector('.service-type');
        const phoneEl = modal.querySelector('.customer-phone');
        if (nameEl) nameEl.textContent = name;
        if (serviceEl) serviceEl.textContent = service;
        if (phoneEl) phoneEl.textContent = phone;
        openModal('lead-success-modal');
      }
      this.reset();
    });
  }

  // ===== QUOTE FORM (Services Page) =====
  const quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      openModal('quote-success-modal');
      this.reset();
    });
  }

  // ===== EMERGENCY FORM =====
  const emergencyForm = document.getElementById('emergency-form');
  if (emergencyForm) {
    emergencyForm.addEventListener('submit', function (e) {
      e.preventDefault();
      openModal('emergency-success-modal');
      this.reset();
    });
  }

  // ===== GOOGLE REVIEW BUTTON =====
  const reviewBtn = document.getElementById('google-review-btn');
  if (reviewBtn) {
    reviewBtn.addEventListener('click', () => {
      openModal('review-modal');
    });
  }

  const reviewConfirmBtn = document.getElementById('review-confirm-btn');
  if (reviewConfirmBtn) {
    reviewConfirmBtn.addEventListener('click', () => {
      closeModal('review-modal');
      openModal('review-thanks-modal');
    });
  }

  // ===== SCROLL ANIMATIONS =====
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.service-card, .team-card, .cert-card, .testimonial-card, .why-feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  document.addEventListener('animateIn', e => {});

  document.querySelectorAll('.service-card, .team-card, .cert-card, .testimonial-card, .why-feature').forEach(el => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    io.observe(el);
  });

  // ===== ACTIVE NAV LINK =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
});
