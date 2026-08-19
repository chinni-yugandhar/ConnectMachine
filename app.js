document.addEventListener('DOMContentLoaded', () => {

  /* --- Sticky Header scroll effect --- */
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('header--sticky');
    } else {
      header.classList.remove('header--sticky');
    }
  });


  /* --- Mobile Navbar toggle --- */
  const menuBtn = document.querySelector('.menu-btn');
  const mobileMenu = document.querySelector('#mobile-menu');

  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', !isExpanded);
    mobileMenu.hidden = isExpanded;
  });

  // Close mobile menu when clicking nav links
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    });
  });


  /* --- Desktop Nav Dropdown Toggle --- */
  const dropdownTrigger = document.querySelector('.nav__trigger');
  const dropdownMenu = document.querySelector('.nav__menu');

  if (dropdownTrigger && dropdownMenu) {
    dropdownTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = dropdownTrigger.getAttribute('aria-expanded') === 'true';
      dropdownTrigger.setAttribute('aria-expanded', !isExpanded);
      dropdownMenu.hidden = isExpanded;
    });

    document.addEventListener('click', () => {
      dropdownTrigger.setAttribute('aria-expanded', 'false');
      dropdownMenu.hidden = true;
    });
  }


  /* --- Pricing Billing Period Toggle --- */
  const toggleContainer = document.getElementById('pricing-billing-toggle');
  const toggleItems = toggleContainer.querySelectorAll('.toggle__item');
  const toggleThumb = toggleContainer.querySelector('.toggle__thumb');

  const individualPrice = document.getElementById('individual-price');
  const individualPeriod = document.getElementById('individual-period');
  const teamPrice = document.getElementById('team-price');
  const teamPeriod = document.getElementById('team-period');

  const updateTogglePosition = (activeBtn) => {
    toggleThumb.style.width = `${activeBtn.offsetWidth}px`;
    toggleThumb.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
  };

  // Set initial position
  const initialActive = toggleContainer.querySelector('.toggle__item--active');
  if (initialActive) {
    updateTogglePosition(initialActive);
  }

  toggleItems.forEach(item => {
    item.addEventListener('click', (e) => {
      // Toggle active states
      toggleItems.forEach(btn => {
        btn.classList.remove('toggle__item--active');
        btn.setAttribute('aria-pressed', 'false');
      });
      item.classList.add('toggle__item--active');
      item.setAttribute('aria-pressed', 'true');
      
      updateTogglePosition(item);

      const billingMode = item.getAttribute('data-billing');
      if (billingMode === 'yearly') {
        // Price values yearly (individual $4.99/mo, team $4.99/mo)
        individualPrice.textContent = '$4.99';
        individualPeriod.textContent = '/ Per month (billed yearly)';
        teamPrice.textContent = '$4.99';
        teamPeriod.textContent = '/ Seat / Per month (billed yearly)';
      } else {
        // Price values monthly
        individualPrice.textContent = '$5.99';
        individualPeriod.textContent = '/ Per month';
        teamPrice.textContent = '$5.99';
        teamPeriod.textContent = '/ Seat / Per month';
      }
    });
  });

  // Adjust toggle pill on window resize to ensure correct width
  window.addEventListener('resize', () => {
    const active = toggleContainer.querySelector('.toggle__item--active');
    if (active) {
      updateTogglePosition(active);
    }
  });


  /* --- Testimonials Carousel Data & Logic --- */
  const testimonials = [
    {
      name: "Sarah Jenkins",
      title: "Tech Recruiter @ Innovate",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80",
      text: "ConnectMachine has completely changed how I network at conferences. Scan a card and immediately tag with AI notes. Love it!",
      stars: 5
    },
    {
      name: "Alex Rivera",
      title: "Real Estate Agent",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80",
      text: "The Apple Wallet integration is seamless. My clients love scanning my QR code, and I get their contact info instantly.",
      stars: 5
    },
    {
      name: "Michael Chen",
      title: "Strategy Consultant",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80",
      text: "Being GDPR compliant and secure is huge for my clients. Plus, the automated email follow-ups are a game changer.",
      stars: 5
    },
    {
      name: "Elena Rostova",
      title: "Sales Director @ CloudFlow",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80",
      text: "We moved our whole sales team to the Team plan. Central billing and admin branding controls work flawlessly.",
      stars: 5
    },
    {
      name: "David Kim",
      title: "Startup Founder",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&h=100&q=80",
      text: "The business card scanning is the most accurate I've ever seen. The AI extractor gets everything right.",
      stars: 5
    },
    {
      name: "Jessica Taylor",
      title: "Creative Director",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80",
      text: "Having multiple cards for different contexts is so smart. I keep a business card and a personal card separately.",
      stars: 5
    }
  ];

  const carouselTrack = document.querySelector('[data-testimonials-track]');
  const prevBtn = document.querySelector('[data-testimonials-prev]');
  const nextBtn = document.querySelector('[data-testimonials-next]');
  const paginationContainer = document.querySelector('[data-testimonials-pagination]');

  // Inject Testimonial Cards
  testimonials.forEach(t => {
    const card = document.createElement('div');
    card.className = 'testimonial-card';
    
    // Create stars HTML
    let starsHtml = '';
    for (let i = 0; i < t.stars; i++) {
      starsHtml += '⭐';
    }

    card.innerHTML = `
      <div class="testimonial-card__stars">${starsHtml}</div>
      <p class="testimonial-card__text">"${t.text}"</p>
      <div class="testimonial-card__author">
        <div class="testimonial-card__avatar">
          <img src="${t.avatar}" alt="${t.name}" loading="lazy">
        </div>
        <div class="testimonial-card__author-info">
          <span class="testimonial-card__name">${t.name}</span>
          <span class="testimonial-card__title">${t.title}</span>
        </div>
      </div>
    `;
    carouselTrack.appendChild(card);
  });

  // Carousel slider state variables
  let currentIndex = 0;
  let maxIndex = testimonials.length - 1;
  let visibleCards = 3;

  const calculateMaxIndex = () => {
    const width = window.innerWidth;
    if (width >= 1024) {
      visibleCards = 3;
    } else if (width >= 768) {
      visibleCards = 2;
    } else {
      visibleCards = 1;
    }
    maxIndex = testimonials.length - visibleCards;
    if (currentIndex > maxIndex) {
      currentIndex = maxIndex;
    }
    createPagination();
    updateSlider();
  };

  const createPagination = () => {
    paginationContainer.innerHTML = '';
    const numPages = testimonials.length - visibleCards + 1;
    
    for (let i = 0; i < numPages; i++) {
      const dot = document.createElement('button');
      dot.className = `testimonials__dot ${i === currentIndex ? 'testimonials__dot--active' : ''}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
      dot.setAttribute('aria-label', `Go to review ${i + 1}`);
      
      dot.addEventListener('click', () => {
        currentIndex = i;
        updateSlider();
      });
      paginationContainer.appendChild(dot);
    }
  };

  const updateSlider = () => {
    if (carouselTrack.children.length === 0) return;
    
    const card = carouselTrack.firstElementChild;
    const cardWidth = card.getBoundingClientRect().width;
    const style = window.getComputedStyle(carouselTrack);
    const gap = parseFloat(style.gap) || 24;

    const translateOffset = currentIndex * (cardWidth + gap);
    carouselTrack.style.transform = `translateX(-${translateOffset}px)`;
    
    // Update pagination active dots
    const dots = paginationContainer.querySelectorAll('.testimonials__dot');
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add('testimonials__dot--active');
        dot.setAttribute('aria-selected', 'true');
      } else {
        dot.classList.remove('testimonials__dot--active');
        dot.setAttribute('aria-selected', 'false');
      }
    });

    // Disable/enable arrows
    if (prevBtn && nextBtn) {
      prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
      prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
      nextBtn.style.opacity = currentIndex === maxIndex ? '0.5' : '1';
      nextBtn.style.pointerEvents = currentIndex === maxIndex ? 'none' : 'auto';
    }
  };

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      }
    });

    nextBtn.addEventListener('click', () => {
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlider();
      }
    });
  }

  // Initialize and listen to resize
  calculateMaxIndex();
  window.addEventListener('resize', calculateMaxIndex);


  /* --- FAQ Accordion Single-Open behavior --- */
  const faqs = document.querySelectorAll('.qa');
  
  faqs.forEach(qa => {
    qa.addEventListener('toggle', (e) => {
      if (qa.open) {
        // Close all other FAQs
        faqs.forEach(otherQa => {
          if (otherQa !== qa && otherQa.open) {
            otherQa.removeAttribute('open');
          }
        });
      }
    });
  });

});
