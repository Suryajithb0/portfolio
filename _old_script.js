document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Mouse Glow Effect & Card Lighting
  const mouseGlow = document.getElementById('mouse-glow');
  const cards = document.querySelectorAll('.portfolio-card');
  
  document.addEventListener('mousemove', (e) => {
    // Position background mouse glow
    if (mouseGlow) {
      mouseGlow.style.opacity = '1';
      mouseGlow.style.left = `${e.clientX}px`;
      mouseGlow.style.top = `${e.clientY}px`;
    }
  });

  document.addEventListener('mouseleave', () => {
    if (mouseGlow) {
      mouseGlow.style.opacity = '0';
    }
  });

  // Calculate local coordinates for the grid cards hover lighting
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // 2. Header Scroll Effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 3. Mobile Navigation Menu Toggle
  const menuBtn = document.getElementById('menu-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = navMenu.querySelectorAll('a');

  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // 4. Portfolio Filter System
  const filterBtns = document.querySelectorAll('.filter-btn');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from other buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active to clicked button
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.classList.remove('fade-out');
          setTimeout(() => {
            card.classList.add('fade-in');
          }, 50);
        } else {
          card.classList.remove('fade-in');
          card.classList.add('fade-out');
        }
      });
    });
  });

  // 5. Scroll Reveal Intersection Observer
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Once revealed, we don't need to observe it anymore
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 6. Immersive Lightbox Modal Viewer
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-caption-title');
  const lightboxDesc = document.getElementById('lightbox-caption-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  
  // Store details of current visible active cards for navigation
  let activeCards = [...cards];
  let currentIndex = 0;

  function updateLightboxData(index) {
    if (activeCards.length === 0) return;
    
    // Safety check boundaries
    if (index >= activeCards.length) index = 0;
    if (index < 0) index = activeCards.length - 1;
    
    currentIndex = index;
    const targetCard = activeCards[currentIndex];
    
    const imgElement = targetCard.querySelector('img');
    const titleText = targetCard.querySelector('.card-overlay h3').textContent;
    const descText = targetCard.querySelector('.card-overlay p').textContent;
    
    lightboxImg.src = imgElement.src;
    lightboxImg.alt = imgElement.alt;
    lightboxTitle.textContent = titleText;
    lightboxDesc.textContent = descText;
  }

  // Open Lightbox on card click
  cards.forEach(card => {
    card.addEventListener('click', () => {
      // Find current visible list of filtered cards
      activeCards = Array.from(cards).filter(c => !c.classList.contains('fade-out'));
      
      const cardIndex = activeCards.indexOf(card);
      updateLightboxData(cardIndex);
      
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop page scroll
    });
  });

  // Close Lightbox
  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore page scroll
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Navigations
  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    updateLightboxData(currentIndex - 1);
  });

  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    updateLightboxData(currentIndex + 1);
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      updateLightboxData(currentIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      updateLightboxData(currentIndex - 1);
    }
  });

  // 7. Contact Form Simulation
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const successMsg = document.getElementById('form-success-msg');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate API submission transition
    submitBtn.style.opacity = '0.5';
    submitBtn.innerHTML = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      // Hide all child input group elements
      const groups = contactForm.querySelectorAll('.form-group, .submit-btn');
      groups.forEach(g => g.style.display = 'none');
      
      // Show success container
      successMsg.style.display = 'block';
    }, 1500);
  });
});
