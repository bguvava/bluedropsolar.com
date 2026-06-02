/* ========================================
   MAIN JAVASCRIPT - BLUEDROP SOLAR
   ======================================== */

// Initialize GSAP and ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ============ LOADING SCREEN ============
window.addEventListener('load', () => {
  const loadingScreen = document.getElementById('loading-screen');
  
  setTimeout(() => {
    loadingScreen.classList.add('hidden');
    
    setTimeout(() => {
      loadingScreen.remove();
    }, 500);
  }, 1500);
});

// ============ THEME TOGGLE ============
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
  const icon = themeToggle.querySelector('i');
  if (theme === 'dark') {
    icon.className = 'ph ph-sun';
  } else {
    icon.className = 'ph ph-moon';
  }
}

// ============ NAVBAR SCROLL BEHAVIOR ============
const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  // Add solid background after scrolling down
  if (scrollTop > 100) {
    navbar.classList.remove('transparent');
    navbar.classList.add('solid');
  } else {
    navbar.classList.remove('solid');
    navbar.classList.add('transparent');
  }
  
  lastScrollTop = scrollTop;
});

// ============ MOBILE MENU TOGGLE ============
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const navbarMenu = document.getElementById('navbar-menu');

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');
  });
  
  // Close mobile menu when clicking on a link (except dropdown toggles)
  const navLinks = navbarMenu.querySelectorAll('a:not(.dropdown-toggle)');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuToggle.classList.remove('active');
      navbarMenu.classList.remove('active');
    });
  });
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      mobileMenuToggle.classList.remove('active');
      navbarMenu.classList.remove('active');
    }
  });
}

// ============ MOBILE DROPDOWN TOGGLE ============
const dropdowns = document.querySelectorAll('.dropdown');
dropdowns.forEach(dropdown => {
  const toggle = dropdown.querySelector('.dropdown-toggle');
  if (toggle) {
    toggle.addEventListener('click', (e) => {
      // Only prevent default and toggle on mobile
      if (window.innerWidth <= 768) {
        e.preventDefault();
        dropdown.classList.toggle('active');
      }
    });
  }
});

// ============ SCROLL PROGRESS BAR ============
const scrollProgress = document.getElementById('scroll-progress');

if (scrollProgress) {
  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollProgress.style.width = `${scrolled}%`;
  });
}

// ============ SCROLL TO TOP BUTTON ============
const scrollToTopBtn = document.getElementById('scroll-to-top');

if (scrollToTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollToTopBtn.style.opacity = '1';
      scrollToTopBtn.style.visibility = 'visible';
    } else {
      scrollToTopBtn.style.opacity = '0';
      scrollToTopBtn.style.visibility = 'hidden';
    }
  });
  
  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ============ STATS COUNTER ANIMATION ============
const statNumbers = document.querySelectorAll('.stat-number[data-count]');

const observerOptions = {
  threshold: 0.5,
  rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target;
      const endValue = parseInt(target.getAttribute('data-count'));
      const duration = 2000; // 2 seconds
      const startTime = performance.now();
      
      const updateCounter = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const currentValue = Math.floor(progress * endValue);
        
        target.textContent = currentValue + (target.textContent.includes('%') || endValue === 100 ? '%' : '+');
        
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          target.textContent = endValue + (endValue === 100 ? '%' : '+');
        }
      };
      
      requestAnimationFrame(updateCounter);
      statsObserver.unobserve(target);
    }
  });
}, observerOptions);

statNumbers.forEach(stat => {
  statsObserver.observe(stat);
});

// ============ AOS (Animate On Scroll) ============
const aosElements = document.querySelectorAll('[data-aos]');

const aosObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('aos-animate');
      aosObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
});

aosElements.forEach(el => {
  aosObserver.observe(el);
});

// ============ THREE.JS HERO ANIMATION ============
const initThreeJS = () => {
  const canvas = document.getElementById('three-canvas');
  if (!canvas) return;
  
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  
  // Create water droplet particles
  const particleCount = 150;
  const particlesGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const velocities = new Float32Array(particleCount * 3);
  
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 1] = Math.random() * 50 - 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
    
    velocities[i * 3] = (Math.random() - 0.5) * 0.02;
    velocities[i * 3 + 1] = -Math.random() * 0.1 - 0.05;
    velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
  }
  
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  
  const particlesMaterial = new THREE.PointsMaterial({
    color: 0x1E9FD8,
    size: 0.3,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
  });
  
  const particles = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particles);
  
  // Add some gradient spheres in the background
  const sphereGeometry = new THREE.SphereGeometry(2, 32, 32);
  const sphereMaterial = new THREE.MeshBasicMaterial({
    color: 0x4CBB3C,
    transparent: true,
    opacity: 0.15
  });
  
  const sphere1 = new THREE.Mesh(sphereGeometry, sphereMaterial);
  sphere1.position.set(-15, 5, -20);
  scene.add(sphere1);
  
  const sphere2 = new THREE.Mesh(sphereGeometry, sphereMaterial.clone());
  sphere2.material.color.setHex(0x1E9FD8);
  sphere2.position.set(18, -8, -25);
  sphere2.scale.set(1.5, 1.5, 1.5);
  scene.add(sphere2);
  
  camera.position.z = 20;
  
  // Animation loop
  const animate = () => {
    requestAnimationFrame(animate);
    
    // Update particle positions
    const positions = particlesGeometry.attributes.position.array;
    
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] += velocities[i * 3];
      positions[i * 3 + 1] += velocities[i * 3 + 1];
      positions[i * 3 + 2] += velocities[i * 3 + 2];
      
      // Reset particles that fall below
      if (positions[i * 3 + 1] < -25) {
        positions[i * 3 + 1] = 25;
        positions[i * 3] = (Math.random() - 0.5) * 50;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
      }
    }
    
    particlesGeometry.attributes.position.needsUpdate = true;
    
    // Rotate spheres
    sphere1.rotation.x += 0.001;
    sphere1.rotation.y += 0.002;
    sphere2.rotation.x -= 0.001;
    sphere2.rotation.y -= 0.002;
    
    // Rotate entire particle system
    particles.rotation.y += 0.0005;
    
    renderer.render(scene, camera);
  };
  
  animate();
  
  // Handle window resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
};

// Initialize Three.js if on home page
if (document.getElementById('three-canvas')) {
  initThreeJS();
}

// ============ SCROLL INDICATOR ============
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
  scrollIndicator.addEventListener('click', () => {
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
      statsSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// ============ GSAP ANIMATIONS ============

// Animate hero content
gsap.from('.hero-title', {
  duration: 1,
  y: 50,
  opacity: 0,
  ease: 'power3.out',
  delay: 0.5
});

gsap.from('.hero-subtitle', {
  duration: 1,
  y: 30,
  opacity: 0,
  ease: 'power3.out',
  delay: 0.8
});

gsap.from('.hero-buttons', {
  duration: 1,
  y: 30,
  opacity: 0,
  ease: 'power3.out',
  delay: 1.1
});

// Stagger animation for service cards
if (document.querySelectorAll('.service-card').length > 0) {
  gsap.from('.service-card', {
    scrollTrigger: {
      trigger: '.services-overview',
      start: 'top 80%'
    },
    duration: 0.8,
    y: 50,
    opacity: 0,
    stagger: 0.2,
    ease: 'power3.out'
  });
}

// Stagger animation for why-choose-us cards
if (document.querySelectorAll('.why-choose-us .card').length > 0) {
  gsap.from('.why-choose-us .card', {
    scrollTrigger: {
      trigger: '.why-choose-us',
      start: 'top 80%'
    },
    duration: 0.8,
    scale: 0.9,
    opacity: 0,
    stagger: 0.15,
    ease: 'back.out(1.7)'
  });
}

// ============ PORTFOLIO FILTER ============
const initPortfolioFilter = () => {
  const filterButtons = document.querySelectorAll('.portfolio-filter button');
  const portfolioItems = document.querySelectorAll('.portfolio-card');
  
  if (filterButtons.length === 0) return;
  
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');
      
      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // Filter items
      portfolioItems.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
          gsap.to(item, {
            duration: 0.5,
            scale: 1,
            opacity: 1,
            display: 'block',
            ease: 'power2.out'
          });
        } else {
          gsap.to(item, {
            duration: 0.3,
            scale: 0.8,
            opacity: 0,
            ease: 'power2.in',
            onComplete: () => {
              item.style.display = 'none';
            }
          });
        }
      });
    });
  });
};

initPortfolioFilter();

// ============ FORM SUBMISSION ============
const initContactForm = () => {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;
  
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const messageContainer = document.getElementById('form-message');
    const btnText = submitButton.querySelector('.btn-text');
    const btnLoading = submitButton.querySelector('.btn-loading');
    
    // Check honeypot
    if (formData.get('website') !== '') {
      return false; // Bot detected
    }
    
    // Disable submit button and show loading state
    submitButton.disabled = true;
    if (btnText && btnLoading) {
      btnText.style.display = 'none';
      btnLoading.style.display = 'inline-flex';
    } else {
      submitButton.innerHTML = '<i class="ph ph-circle-notch spinner"></i> Sending...';
    }
    
    try {
      const response = await fetch('php/send_form.php', {
        method: 'POST',
        body: formData
      });
      
      const result = await response.json();
      
      if (result.success) {
        messageContainer.className = 'form-message success';
        messageContainer.textContent = result.message || 'Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.';
        contactForm.reset();
        
        // Remove floating labels active state
        const formGroups = contactForm.querySelectorAll('.form-group-modern');
        formGroups.forEach(group => {
          const input = group.querySelector('input, textarea, select');
          if (input) {
            input.value = '';
          }
        });
      } else {
        messageContainer.className = 'form-message error';
        messageContainer.textContent = result.message || 'An error occurred. Please try again.';
      }
    } catch (error) {
      messageContainer.className = 'form-message error';
      messageContainer.textContent = 'Network error. Please check your connection and try again.';
      console.error('Form submission error:', error);
    } finally {
      // Re-enable submit button and restore original state
      submitButton.disabled = false;
      if (btnText && btnLoading) {
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
      } else {
        submitButton.innerHTML = '<span class="btn-text">Send Message</span> <i class="ph ph-paper-plane-tilt"></i>';
      }
      
      // Hide message after 8 seconds
      setTimeout(() => {
        messageContainer.textContent = '';
        messageContainer.className = 'form-message';
      }, 8000);
    }
  });
};

initContactForm();

// ============ RIPPLE EFFECT ============
const initRippleEffect = () => {
  const rippleContainers = document.querySelectorAll('.ripple-container');
  
  rippleContainers.forEach(container => {
    container.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
};

initRippleEffect();

// ============ ACTIVE PAGE NAVIGATION ============
const setActiveNavLink = () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar-nav a');
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
};

setActiveNavLink();

// ============ PREFERS REDUCED MOTION ============
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
  // Disable all animations
  gsap.globalTimeline.pause();
  
  // Remove all AOS attributes
  document.querySelectorAll('[data-aos]').forEach(el => {
    el.removeAttribute('data-aos');
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
}
// ============ PORTFOLIO MODALS ============
const initPortfolioModals = () => {
  // Portfolio project data
  const projects = {
    'Commercial Rooftop Solar': {
      category: 'Solar Energy',
      description: 'A comprehensive 10kVA solar power system installed for a busy office complex in central Harare, designed to eliminate dependency on the unreliable national grid. This complete off-grid solution features premium lithium-ion battery backup, high-efficiency monocrystalline panels, and an advanced MPPT inverter system ensuring uninterrupted 24/7 power supply. The installation was completed within 5 days with minimal disruption to office operations, and the system has been delivering consistent performance with over 98% uptime.',
      location: 'Harare, Zimbabwe',
      date: 'March 2024',
      size: '10kVA',
      images: [
        'assets/projects/roof-solar-panels1.JPG',
        'assets/projects/roof-solar-panels2.JPG',
        'assets/projects/roof-solar-panels3).jpg'
      ]
    },
    'Residential Solar Setup': {
      category: 'Solar Energy',
      description: 'A modern 5kVA home solar installation serving a family residence in Bulawayo, providing complete energy independence during load-shedding hours. The system features high-efficiency monocrystalline solar panels optimally positioned for maximum sunlight capture, paired with a smart MPPT inverter that harvests every available watt of solar energy. The integrated battery bank ensures the home maintains power through the night and during extended cloudy periods, with enough capacity to run essential appliances, lighting, and entertainment systems without interruption.',
      location: 'Bulawayo, Zimbabwe',
      date: 'January 2024',
      size: '5kVA',
      images: [
        'assets/projects/roof-solar-panels4).JPG',
        'assets/projects/roof-solar-panels (5).JPG',
        'assets/projects/roof-solar-panels (6).JPG'
      ]
    },
    'Farm Borehole Project': {
      category: 'Borehole Drilling',
      description: 'Professional drilling operation that successfully reached water at 80 meters depth on a commercial farm in Chiredzi district, providing a reliable water source for irrigation and livestock needs. The borehole features a solar-powered submersible pump system, eliminating ongoing electricity costs while ensuring consistent water supply even during power outages. Our comprehensive solution includes proper casing, screening, and sanitary sealing to protect the water quality, with the solar pumping system designed to deliver optimal flow rates throughout the day.',
      location: 'Chiredzi, Zimbabwe',
      date: 'November 2023',
      depth: '80 meters',
      images: [
        'assets/projects/drilling (1).jpeg',
        'assets/projects/drilling (2).jpeg',
        'assets/projects/IMG_1228 (1).JPG'
      ]
    },
    'Elevated Water Tank': {
      category: 'Water Systems',
      description: 'A complete water storage and distribution system featuring a 5,000-liter elevated tank mounted on a professionally fabricated steel stand, designed to serve a small farming community in Zvishavane. The gravity-fed system ensures consistent water pressure throughout the distribution network without requiring electricity for pumping, making it both cost-effective and reliable. The installation includes corrosion-resistant piping, multiple outlet points, and a ball valve system for efficient water management across the property.',
      location: 'Zvishavane, Zimbabwe',
      date: 'December 2023',
      capacity: '5,000 Liters',
      images: [
        'assets/projects/water_tank_stands (1).jpeg',
        'assets/projects/water_tank_stands (2).jpeg',
        'assets/projects/water_tank_stands (3).jpg'
      ]
    },
    'Complete Solar System': {
      category: 'Solar Energy',
      description: 'A large-scale 15kVA industrial solar installation serving a manufacturing facility in Mutare with high daily power demands from machinery and equipment. The system incorporates advanced real-time monitoring capabilities allowing facility managers to track power generation, consumption patterns, and system performance from any internet-connected device. Engineered for heavy-duty operation, this installation features commercial-grade inverters, optimized panel arrays, and a robust battery bank capable of sustaining operations during extended periods of cloud cover or at night.',
      location: 'Mutare, Zimbabwe',
      date: 'February 2024',
      size: '15kVA',
      images: [
        'assets/projects/solar-setup (1).JPG',
        'assets/projects/solar-setup (2).JPG',
        'assets/projects/solar-setup (3).jpg'
      ]
    },
    'Borehole Drilling Operation': {
      category: 'Borehole Drilling',
      description: 'A critical water supply project for a mining operation in Gweru, where we successfully drilled to 120 meters to reach a high-yield aquifer capable of supporting the mine\'s substantial water requirements. Using modern percussion drilling equipment operated by experienced technicians, we completed the project efficiently while adhering to strict safety and environmental protocols. The borehole was equipped with appropriate casing and screen systems designed for the local geological conditions, ensuring long-term water quality and sustainable extraction rates.',
      location: 'Gweru, Zimbabwe',
      date: 'October 2023',
      depth: '120 meters',
      images: [
        'assets/projects/drilling (1).jpeg',
        'assets/projects/drilling (2).jpeg'
      ]
    },
    'Ground-Mounted Solar Array': {
      category: 'Solar Energy',
      description: 'An agricultural solar pumping system installed for a farm in Masvingo district, providing a completely off-grid irrigation solution that has eliminated ongoing electricity costs. This 7.5kVA ground-mounted installation powers submersible pumps that deliver water from a borehole to crop fields, with the system sized to meet peak irrigation demands during the growing season. The panels are mounted on galvanized steel structures positioned to maximize daily sunlight exposure, ensuring optimal pumping performance when water is needed most.',
      location: 'Masvingo, Zimbabwe',
      date: 'August 2023',
      size: '7.5kVA',
      images: [
        'assets/projects/roof-solar-panels (7).JPG',
        'assets/projects/roof-solar-panels (8).JPG',
        'assets/projects/roof-solar-panels (9).JPG'
      ]
    },
    'Community Water Storage': {
      category: 'Water Systems',
      description: 'A transformative community water project in Chinhoyi featuring a 10,000-liter elevated storage tank that now serves more than 50 families with reliable access to clean water. The distribution network includes strategically placed communal taps designed for equitable access, with durable PVC piping buried underground to protect the infrastructure from weather and tampering. The elevated tank design uses gravity to maintain consistent water pressure without electricity, ensuring uninterrupted service even during power outages that are common in the area.',
      location: 'Chinhoyi, Zimbabwe',
      date: 'September 2023',
      capacity: '10,000 Liters',
      images: [
        'assets/projects/water_tank_stands (4).jpg',
        'assets/projects/water_tank_stands (5).jpg',
        'assets/projects/water_tank_stands (6).jpg'
      ]
    },
    'Hybrid Solar System': {
      category: 'Solar Energy',
      description: 'An intelligent 8kVA hybrid solar system installed at a business in Kwekwe, combining the reliability of grid power with the cost savings and independence of solar energy. The system features smart automatic switching that prioritizes solar power when available and seamlessly transitions to grid power during extended periods of low sunshine or high demand. This hybrid approach provides the best of both worlds: reduced electricity bills during the day when solar is abundant, and the security of grid backup when solar capacity is insufficient.',
      location: 'Kwekwe, Zimbabwe',
      date: 'May 2023',
      size: '8kVA',
      images: [
        'assets/projects/solar-setup (4).jpg',
        'assets/projects/IMG_1875.jpg'
      ]
    }
  };
  
  // Create modal container if it doesn't exist
  let modal = document.getElementById('portfolio-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'portfolio-modal';
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3 id="modal-title"></h3>
          <button class="modal-close" id="modal-close">
            <i class="ph ph-x"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="modal-info">
            <div class="modal-info-item">
              <strong>Category</strong>
              <span id="modal-category"></span>
            </div>
            <div class="modal-info-item">
              <strong>Location</strong>
              <span id="modal-location"></span>
            </div>
            <div class="modal-info-item">
              <strong>Date</strong>
              <span id="modal-date"></span>
            </div>
            <div class="modal-info-item">
              <strong>Specification</strong>
              <span id="modal-spec"></span>
            </div>
          </div>
          <p id="modal-description" style="margin-bottom: var(--space-lg);"></p>
          <div class="modal-images" id="modal-images"></div>
          <div style="text-align: center; margin-top: var(--space-xl);">
            <a href="contact.html" class="btn btn-primary btn-lg">
              Request Similar Project <i class="ph ph-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }
  
  // Add click handlers to portfolio cards
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  portfolioCards.forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const title = card.querySelector('h3').textContent;
      const projectData = projects[title];
      
      if (projectData) {
        // Populate modal
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-category').textContent = projectData.category;
        document.getElementById('modal-location').textContent = projectData.location;
        document.getElementById('modal-date').textContent = projectData.date;
        document.getElementById('modal-spec').textContent = projectData.size || projectData.depth || projectData.capacity || 'N/A';
        document.getElementById('modal-description').textContent = projectData.description;
        
        // Add images
        const imagesContainer = document.getElementById('modal-images');
        imagesContainer.innerHTML = '';
        projectData.images.forEach(imgSrc => {
          const img = document.createElement('img');
          img.src = imgSrc;
          img.alt = title;
          img.loading = 'lazy';
          imagesContainer.appendChild(img);
        });
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });
  
  // Close modal handlers
  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };
  
  document.getElementById('modal-close').addEventListener('click', closeModal);
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
};

initPortfolioModals();
// ============ SMOOTH SCROLL FOR ANCHOR LINKS ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ============ SOLAR CALCULATOR ============
const SolarCalculator = {
  rowCount: 0,
  selectedVoltage: 12,
  
  init() {
    // Check if calculator exists on page
    const calculatorContainer = document.getElementById('appliance-rows-container');
    if (!calculatorContainer) return;

    this.setupEventListeners();
    this.calculateAll(); // Initial calculation
  },

  setupEventListeners() {
    // Add appliance button
    const addBtn = document.getElementById('add-appliance-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => this.addApplianceRow());
    }

    // Battery voltage selector
    const voltageButtons = document.querySelectorAll('.voltage-btn');
    voltageButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        voltageButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        this.selectedVoltage = parseInt(e.target.dataset.voltage);
        this.calculateAll();
      });
    });

    // WhatsApp quote button
    const whatsappBtn = document.getElementById('whatsapp-quote-btn');
    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', () => this.sendWhatsAppQuote());
    }

    // Setup listeners for existing first row
    this.setupRowListeners(0);
  },

  setupRowListeners(rowIndex) {
    const applianceSelect = document.querySelector(`.appliance-select[data-row="${rowIndex}"]`);
    const quantityInput = document.querySelector(`.quantity-input[data-row="${rowIndex}"]`);
    const wattageInput = document.querySelector(`.wattage-input[data-row="${rowIndex}"]`);
    const hoursInput = document.querySelector(`.hours-input[data-row="${rowIndex}"]`);
    const removeBtn = document.querySelector(`.remove-row-btn[data-row="${rowIndex}"]`);

    if (applianceSelect) {
      applianceSelect.addEventListener('change', (e) => {
        const selectedOption = e.target.selectedOptions[0];
        const value = selectedOption.value;
        
        if (value && value !== 'Custom') {
          const [name, wattage] = value.split('|');
          wattageInput.value = wattage;
          wattageInput.readOnly = true;
        } else if (value === 'Custom') {
          wattageInput.value = '';
          wattageInput.readOnly = false;
          wattageInput.focus();
        } else {
          wattageInput.value = '';
          wattageInput.readOnly = true;
        }
        
        this.calculateRow(rowIndex);
      });
    }

    [quantityInput, wattageInput, hoursInput].forEach(input => {
      if (input) {
        input.addEventListener('input', () => this.calculateRow(rowIndex));
      }
    });

    if (removeBtn) {
      removeBtn.addEventListener('click', () => this.removeApplianceRow(rowIndex));
    }
  },

  addApplianceRow() {
    this.rowCount++;
    const container = document.getElementById('appliance-rows-container');
    const newRow = container.querySelector('.appliance-row').cloneNode(true);
    
    // Update row number
    const rowNumber = newRow.querySelector('.appliance-row-number');
    rowNumber.textContent = this.rowCount + 1;
    
    // Update data-row attributes
    newRow.querySelectorAll('[data-row]').forEach(element => {
      element.setAttribute('data-row', this.rowCount);
    });
    
    // Reset values
    const select = newRow.querySelector('.appliance-select');
    const quantityInput = newRow.querySelector('.quantity-input');
    const wattageInput = newRow.querySelector('.wattage-input');
    const hoursInput = newRow.querySelector('.hours-input');
    const dailyWh = newRow.querySelector('.daily-wh');
    const removeBtn = newRow.querySelector('.remove-row-btn');
    
    select.value = '';
    quantityInput.value = 1;
    wattageInput.value = '';
    wattageInput.readOnly = true;
    hoursInput.value = 4;
    dailyWh.value = '';
    removeBtn.style.display = 'flex';
    
    container.appendChild(newRow);
    this.setupRowListeners(this.rowCount);
    this.updateRowNumbers();
  },

  removeApplianceRow(rowIndex) {
    const row = document.querySelector(`.appliance-row .appliance-select[data-row="${rowIndex}"]`)?.closest('.appliance-row');
    if (row) {
      row.remove();
      this.calculateAll();
      this.updateRowNumbers();
    }
  },

  updateRowNumbers() {
    const rows = document.querySelectorAll('.appliance-row');
    rows.forEach((row, index) => {
      const rowNumber = row.querySelector('.appliance-row-number');
      rowNumber.textContent = index + 1;
      
      // Show/hide remove button
      const removeBtn = row.querySelector('.remove-row-btn');
      if (removeBtn) {
        removeBtn.style.display = index === 0 && rows.length === 1 ? 'none' : 'flex';
      }
    });
  },

  calculateRow(rowIndex) {
    const quantityInput = document.querySelector(`.quantity-input[data-row="${rowIndex}"]`);
    const wattageInput = document.querySelector(`.wattage-input[data-row="${rowIndex}"]`);
    const hoursInput = document.querySelector(`.hours-input[data-row="${rowIndex}"]`);
    const dailyWh = document.querySelector(`.daily-wh[data-row="${rowIndex}"]`);
    
    const quantity = parseFloat(quantityInput?.value) || 0;
    const wattage = parseFloat(wattageInput?.value) || 0;
    const hours = parseFloat(hoursInput?.value) || 0;
    
    const dailyWattHours = quantity * wattage * hours;
    
    if (dailyWh) {
      dailyWh.value = dailyWattHours > 0 ? `${dailyWattHours.toFixed(0)} Wh` : '';
    }
    
    this.calculateAll();
  },

  calculateAll() {
    let totalWh = 0;
    
    // Sum all rows
    const rows = document.querySelectorAll('.appliance-row');
    rows.forEach((row, index) => {
      const quantityInput = row.querySelector('.quantity-input');
      const wattageInput = row.querySelector('.wattage-input');
      const hoursInput = row.querySelector('.hours-input');
      
      const quantity = parseFloat(quantityInput?.value) || 0;
      const wattage = parseFloat(wattageInput?.value) || 0;
      const hours = parseFloat(hoursInput?.value) || 0;
      
      totalWh += quantity * wattage * hours;
    });
    
    // Calculate recommendations
    const totalKwh = totalWh / 1000;
    
    // Solar panel sizing (assume 4 peak sun hours, add 25% safety factor)
    const panelSize = Math.ceil((totalWh / 4) * 1.25);
    
    // Battery capacity (2 days autonomy, 50% DOD, efficiency 85%)
    const batteryAh = Math.ceil((totalWh * 2) / (this.selectedVoltage * 0.5 * 0.85));
    
    // Inverter sizing (peak load + 25% safety factor)
    let peakLoad = 0;
    rows.forEach((row) => {
      const quantityInput = row.querySelector('.quantity-input');
      const wattageInput = row.querySelector('.wattage-input');
      
      const quantity = parseFloat(quantityInput?.value) || 0;
      const wattage = parseFloat(wattageInput?.value) || 0;
      
      peakLoad += quantity * wattage;
    });
    const inverterSize = Math.ceil(peakLoad * 1.25);
    
    // Update display
    this.updateResults({
      totalWh,
      totalKwh,
      panelSize,
      batteryAh,
      inverterSize
    });
  },

  updateResults(results) {
    const totalWhEl = document.getElementById('total-wh');
    const totalKwhEl = document.getElementById('total-kwh');
    const panelSizeEl = document.getElementById('panel-size');
    const batteryCapacityEl = document.getElementById('battery-capacity');
    const inverterSizeEl = document.getElementById('inverter-size');
    
    if (totalWhEl) totalWhEl.textContent = `${results.totalWh.toFixed(0)} Wh`;
    if (totalKwhEl) totalKwhEl.textContent = `${results.totalKwh.toFixed(2)} kWh/day`;
    if (panelSizeEl) panelSizeEl.textContent = `${results.panelSize}W`;
    if (batteryCapacityEl) batteryCapacityEl.textContent = `${results.batteryAh} Ah`;
    if (inverterSizeEl) inverterSizeEl.textContent = `${results.inverterSize}W`;
  },

  sendWhatsAppQuote() {
    const rows = document.querySelectorAll('.appliance-row');
    let appliancesList = '';
    let hasAppliances = false;
    
    rows.forEach((row, index) => {
      const select = row.querySelector('.appliance-select');
      const quantityInput = row.querySelector('.quantity-input');
      const wattageInput = row.querySelector('.wattage-input');
      const hoursInput = row.querySelector('.hours-input');
      const dailyWh = row.querySelector('.daily-wh');
      
      const applianceName = select?.selectedOptions[0]?.text || '';
      const quantity = quantityInput?.value || '';
      const wattage = wattageInput?.value || '';
      const hours = hoursInput?.value || '';
      const daily = dailyWh?.value || '';
      
      if (applianceName && wattage && quantity) {
        hasAppliances = true;
        appliancesList += `${index + 1}. ${applianceName}\n   Qty: ${quantity} | ${wattage}W | ${hours}hrs/day | ${daily}\n`;
      }
    });
    
    if (!hasAppliances) {
      alert('Please add at least one appliance to calculate your solar system requirements.');
      return;
    }
    
    const totalWhEl = document.getElementById('total-wh');
    const totalKwhEl = document.getElementById('total-kwh');
    const panelSizeEl = document.getElementById('panel-size');
    const batteryCapacityEl = document.getElementById('battery-capacity');
    const inverterSizeEl = document.getElementById('inverter-size');
    
    const message = `🔆 *SOLAR SYSTEM QUOTE REQUEST*\n` +
      `━━━━━━━━━━━━━━━━━━━━━━\n\n` +
      `*MY APPLIANCES:*\n${appliancesList}\n` +
      `*CALCULATED REQUIREMENTS:*\n` +
      `⚡ Daily Energy: ${totalWhEl?.textContent || 'N/A'} (${totalKwhEl?.textContent || 'N/A'})\n` +
      `☀️ Solar Panels: ${panelSizeEl?.textContent || 'N/A'}\n` +
      `🔋 Battery: ${batteryCapacityEl?.textContent || 'N/A'} @ ${this.selectedVoltage}V\n` +
      `🔌 Inverter: ${inverterSizeEl?.textContent || 'N/A'}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━━━\n` +
      `I would like to get a detailed quotation for a solar system based on these requirements.\n\n` +
      `Thank you! 🙏`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/263779695961?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  }
};

// Initialize calculator when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => SolarCalculator.init());
} else {
  SolarCalculator.init();
}

// ============ BOREHOLE COST CALCULATOR ============
const BoreholeCalculator = {
  // Pricing structure (USD$)
  pricing: {
    drillingPerMeter: {
      harare: 20,
      bulawayo: 22,
      rural: 24,
      farm: 26
    },
    casing: {
      upvc: 8,
      steel: 12,
      galvanized: 15
    },
    pumps: {
      submersible: { min: 300, max: 800, avg: 550 },
      surface: { min: 200, max: 400, avg: 300 },
      solar: { min: 500, max: 1200, avg: 850 }
    },
    tanks: {
      0: 0,
      200: 120,
      500: 180,
      1000: 280,
      2000: 450,
      5000: 900
    },
    locationMultiplier: {
      harare: 1.0,
      bulawayo: 1.1,
      rural: 1.2,
      farm: 1.3
    }
  },

  init() {
    // Check if we're on the borehole page
    if (!document.querySelector('.borehole-calculator-section')) return;

    this.cacheElements();
    this.attachEventListeners();
    this.calculate(); // Initial calculation
  },

  cacheElements() {
    // Input elements
    this.depthInput = document.getElementById('boreholeDepth');
    this.depthValue = document.getElementById('depthValue');
    this.casingType = document.getElementById('casingType');
    this.pumpType = document.getElementById('pumpType');
    this.location = document.getElementById('location');
    this.tankSize = document.getElementById('tankSize');
    
    // Checkboxes
    this.waterTesting = document.getElementById('waterTesting');
    this.councilPermit = document.getElementById('councilPermit');
    this.pressureTank = document.getElementById('pressureTank');
    this.electricalConnection = document.getElementById('electricalConnection');
    
    // Customer info
    this.customerName = document.getElementById('customerName');
    this.customerPhone = document.getElementById('customerPhone');
    this.customerEmail = document.getElementById('customerEmail');
    this.customerLocation = document.getElementById('customerLocation');
    
    // Display elements
    this.drillingCost = document.getElementById('drillingCost');
    this.casingCost = document.getElementById('casingCost');
    this.pumpCost = document.getElementById('pumpCost');
    this.tankCost = document.getElementById('tankCost');
    this.additionalCost = document.getElementById('additionalCost');
    this.locationMultiplier = document.getElementById('locationMultiplier');
    this.totalCost = document.getElementById('totalCost');
    
    // Rows
    this.tankCostRow = document.getElementById('tankCostRow');
    this.additionalCostRow = document.getElementById('additionalCostRow');
    
    // Action buttons
    this.whatsappBtn = document.getElementById('whatsappQuote');
    this.pdfBtn = document.getElementById('downloadPDF');
  },

  attachEventListeners() {
    // Real-time calculation on any input change
    this.depthInput.addEventListener('input', () => {
      this.depthValue.textContent = this.depthInput.value;
      this.calculate();
    });
    
    this.casingType.addEventListener('change', () => this.calculate());
    this.pumpType.addEventListener('change', () => this.calculate());
    this.location.addEventListener('change', () => this.calculate());
    this.tankSize.addEventListener('change', () => this.calculate());
    
    // Checkboxes
    [this.waterTesting, this.councilPermit, this.pressureTank, this.electricalConnection]
      .forEach(checkbox => checkbox.addEventListener('change', () => this.calculate()));
    
    // Action buttons
    this.whatsappBtn.addEventListener('click', () => this.sendWhatsAppQuote());
    this.pdfBtn.addEventListener('click', () => this.generatePDF());
  },

  calculate() {
    const depth = parseInt(this.depthInput.value);
    const casingType = this.casingType.value;
    const pumpType = this.pumpType.value;
    const location = this.location.value;
    const tankSize = parseInt(this.tankSize.value);
    
    // Calculate base drilling cost
    const drillingRate = this.pricing.drillingPerMeter[location];
    const drillingCost = depth * drillingRate;
    
    // Calculate casing cost
    const casingRate = this.pricing.casing[casingType];
    const casingCost = depth * casingRate;
    
    // Calculate pump cost (use average)
    const pumpCost = this.pricing.pumps[pumpType].avg;
    
    // Calculate tank cost
    const tankCost = this.pricing.tanks[tankSize];
    
    // Calculate additional services
    let additionalServices = 0;
    if (this.waterTesting.checked) additionalServices += parseInt(this.waterTesting.value);
    if (this.councilPermit.checked) additionalServices += parseInt(this.councilPermit.value);
    if (this.pressureTank.checked) additionalServices += parseInt(this.pressureTank.value);
    if (this.electricalConnection.checked) additionalServices += parseInt(this.electricalConnection.value);
    
    // Calculate subtotal before location multiplier
    const subtotal = drillingCost + casingCost + pumpCost + tankCost + additionalServices;
    
    // Apply location multiplier
    const multiplier = this.pricing.locationMultiplier[location];
    const total = Math.round(subtotal * multiplier);
    
    // Update display
    this.drillingCost.textContent = `$${drillingCost.toLocaleString()}`;
    this.casingCost.textContent = `$${casingCost.toLocaleString()}`;
    this.pumpCost.textContent = `$${pumpCost.toLocaleString()}`;
    
    // Show/hide tank cost row
    if (tankCost > 0) {
      this.tankCostRow.style.display = 'flex';
      this.tankCost.textContent = `$${tankCost.toLocaleString()}`;
    } else {
      this.tankCostRow.style.display = 'none';
    }
    
    // Show/hide additional services row
    if (additionalServices > 0) {
      this.additionalCostRow.style.display = 'flex';
      this.additionalCost.textContent = `$${additionalServices.toLocaleString()}`;
    } else {
      this.additionalCostRow.style.display = 'none';
    }
    
    this.locationMultiplier.textContent = `${multiplier.toFixed(1)}x`;
    this.totalCost.textContent = `$${total.toLocaleString()}`;
    
    // Store current values for WhatsApp and PDF
    this.currentCalculation = {
      depth,
      casingType,
      pumpType,
      location,
      tankSize,
      drillingCost,
      casingCost,
      pumpCost,
      tankCost,
      additionalServices,
      multiplier,
      total,
      services: {
        waterTesting: this.waterTesting.checked,
        councilPermit: this.councilPermit.checked,
        pressureTank: this.pressureTank.checked,
        electricalConnection: this.electricalConnection.checked
      }
    };
  },

  sendWhatsAppQuote() {
    const calc = this.currentCalculation;
    
    // Get customer info
    const name = this.customerName.value || 'Valued Customer';
    const phone = this.customerPhone.value || 'Not provided';
    const location = this.customerLocation.value || 'Not provided';
    
    // Format casing type name
    const casingNames = {
      upvc: 'uPVC',
      steel: 'Steel',
      galvanized: 'Galvanized'
    };
    
    // Format pump type name
    const pumpNames = {
      submersible: 'Submersible',
      surface: 'Surface',
      solar: 'Solar'
    };
    
    // Format location name
    const locationNames = {
      harare: 'Urban Harare',
      bulawayo: 'Urban Bulawayo',
      rural: 'Rural Area',
      farm: 'Farm/Commercial'
    };
    
    // Build additional services list
    let servicesList = '';
    if (calc.services.waterTesting) servicesList += '✓ Water Quality Testing ($50)\n';
    if (calc.services.councilPermit) servicesList += '✓ Council Permit Application ($75)\n';
    if (calc.services.pressureTank) servicesList += '✓ Pressure Tank System ($200)\n';
    if (calc.services.electricalConnection) servicesList += '✓ Electrical Connection ($150)\n';
    
    // Build WhatsApp message
    const message = 
      `🔵💧 *BOREHOLE DRILLING QUOTE REQUEST*\n` +
      `━━━━━━━━━━━━━━━━━━━━━━\n\n` +
      `*CUSTOMER DETAILS:*\n` +
      `👤 Name: ${name}\n` +
      `📱 Phone: ${phone}\n` +
      `📍 Location: ${location}\n\n` +
      `*PROJECT SPECIFICATIONS:*\n` +
      `⚒️ Borehole Depth: ${calc.depth} meters\n` +
      `🔧 Casing Type: ${casingNames[calc.casingType]}\n` +
      `⚡ Pump Type: ${pumpNames[calc.pumpType]}\n` +
      `📍 Project Location: ${locationNames[calc.location]}\n` +
      (calc.tankSize > 0 ? `💧 Water Tank: ${calc.tankSize}L\n` : '') +
      `\n*COST BREAKDOWN:*\n` +
      `━━━━━━━━━━━━━━━━━━━━━━\n` +
      `Drilling Cost: $${calc.drillingCost.toLocaleString()}\n` +
      `Casing Cost: $${calc.casingCost.toLocaleString()}\n` +
      `Pump Cost: $${calc.pumpCost.toLocaleString()}\n` +
      (calc.tankCost > 0 ? `Water Tank: $${calc.tankCost.toLocaleString()}\n` : '') +
      (calc.additionalServices > 0 ? `Additional Services: $${calc.additionalServices.toLocaleString()}\n` : '') +
      (servicesList ? `\n*Additional Services:*\n${servicesList}` : '') +
      `\nLocation Adjustment: ${calc.multiplier.toFixed(1)}x\n` +
      `━━━━━━━━━━━━━━━━━━━━━━\n` +
      `💰 *ESTIMATED TOTAL: $${calc.total.toLocaleString()} USD*\n\n` +
      `I would like to get a detailed quotation for this borehole drilling project.\n\n` +
      `Thank you! 🙏`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/263779695961?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  },

  generatePDF() {
    const calc = this.currentCalculation;
    
    // Get customer info
    const name = this.customerName.value || 'N/A';
    const phone = this.customerPhone.value || 'N/A';
    const email = this.customerEmail.value || 'N/A';
    const location = this.customerLocation.value || 'N/A';
    
    // Check if jsPDF is loaded
    if (typeof window.jspdf === 'undefined') {
      alert('PDF library is loading. Please try again in a moment.');
      return;
    }
    
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Colors
    const primaryColor = [30, 159, 216]; // #1E9FD8
    const secondaryColor = [76, 187, 60]; // #4CBB3C
    const darkColor = [10, 10, 10];
    const grayColor = [122, 138, 153];
    
    let yPos = 20;
    
    // Header with logo placeholder
    doc.setFillColor(...primaryColor);
    doc.rect(0, 0, 210, 35, 'F');
    
    // Company name
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('BLUEDROP SOLAR & IRRIGATION', 105, 15, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Professional Borehole Drilling Services', 105, 22, { align: 'center' });
    doc.text('Zimbabwe', 105, 28, { align: 'center' });
    
    yPos = 45;
    
    // Document title
    doc.setTextColor(...darkColor);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('BOREHOLE COST ESTIMATE', 105, yPos, { align: 'center' });
    
    yPos += 10;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...grayColor);
    doc.text(`Date: ${new Date().toLocaleDateString('en-GB')}`, 105, yPos, { align: 'center' });
    
    yPos += 15;
    
    // Customer Information Box
    doc.setFillColor(245, 249, 252);
    doc.rect(15, yPos, 180, 35, 'F');
    doc.setDrawColor(...primaryColor);
    doc.setLineWidth(0.5);
    doc.rect(15, yPos, 180, 35);
    
    doc.setTextColor(...darkColor);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('CUSTOMER DETAILS', 20, yPos + 7);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Name: ${name}`, 20, yPos + 15);
    doc.text(`Phone: ${phone}`, 20, yPos + 21);
    doc.text(`Email: ${email}`, 20, yPos + 27);
    doc.text(`Location: ${location}`, 20, yPos + 33);
    
    yPos += 45;
    
    // Project Specifications
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text('PROJECT SPECIFICATIONS', 15, yPos);
    
    yPos += 8;
    doc.setDrawColor(...grayColor);
    doc.setLineWidth(0.2);
    doc.line(15, yPos, 195, yPos);
    
    yPos += 8;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...darkColor);
    
    const casingNames = { upvc: 'uPVC', steel: 'Steel', galvanized: 'Galvanized' };
    const pumpNames = { submersible: 'Submersible', surface: 'Surface', solar: 'Solar' };
    const locationNames = { harare: 'Urban Harare', bulawayo: 'Urban Bulawayo', rural: 'Rural Area', farm: 'Farm/Commercial' };
    
    doc.text(`Borehole Depth: ${calc.depth} meters`, 20, yPos);
    yPos += 6;
    doc.text(`Casing Type: ${casingNames[calc.casingType]}`, 20, yPos);
    yPos += 6;
    doc.text(`Pump Type: ${pumpNames[calc.pumpType]}`, 20, yPos);
    yPos += 6;
    doc.text(`Project Location: ${locationNames[calc.location]}`, 20, yPos);
    yPos += 6;
    if (calc.tankSize > 0) {
      doc.text(`Water Tank: ${calc.tankSize}L with stand`, 20, yPos);
      yPos += 6;
    }
    
    yPos += 5;
    
    // Cost Breakdown Table
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text('COST BREAKDOWN', 15, yPos);
    
    yPos += 8;
    doc.setDrawColor(...grayColor);
    doc.line(15, yPos, 195, yPos);
    
    yPos += 8;
    
    // Table header
    doc.setFillColor(...primaryColor);
    doc.rect(15, yPos - 5, 180, 8, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('ITEM', 20, yPos);
    doc.text('AMOUNT (USD)', 170, yPos, { align: 'right' });
    
    yPos += 8;
    
    // Table rows
    doc.setTextColor(...darkColor);
    doc.setFont('helvetica', 'normal');
    
    const tableRows = [
      ['Drilling Cost', calc.drillingCost],
      ['Casing Cost', calc.casingCost],
      ['Pump Cost', calc.pumpCost]
    ];
    
    if (calc.tankCost > 0) {
      tableRows.push(['Water Tank & Stand', calc.tankCost]);
    }
    
    if (calc.additionalServices > 0) {
      tableRows.push(['Additional Services', calc.additionalServices]);
    }
    
    tableRows.forEach((row, index) => {
      if (index % 2 === 0) {
        doc.setFillColor(248, 249, 250);
        doc.rect(15, yPos - 5, 180, 7, 'F');
      }
      doc.text(row[0], 20, yPos);
      doc.text(`$${row[1].toLocaleString()}`, 190, yPos, { align: 'right' });
      yPos += 7;
    });
    
    // Location multiplier
    doc.setFillColor(245, 249, 252);
    doc.rect(15, yPos - 5, 180, 7, 'F');
    doc.setFont('helvetica', 'italic');
    doc.text(`Location Adjustment (${calc.multiplier.toFixed(1)}x)`, 20, yPos);
    doc.text('Applied', 190, yPos, { align: 'right' });
    yPos += 10;
    
    // Total
    doc.setDrawColor(...primaryColor);
    doc.setLineWidth(1);
    doc.line(15, yPos, 195, yPos);
    
    yPos += 8;
    doc.setFillColor(...secondaryColor);
    doc.rect(15, yPos - 6, 180, 10, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('ESTIMATED TOTAL', 20, yPos);
    doc.text(`$${calc.total.toLocaleString()} USD`, 190, yPos, { align: 'right' });
    
    yPos += 15;
    
    // Additional services details (if any)
    if (calc.additionalServices > 0) {
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...darkColor);
      doc.text('ADDITIONAL SERVICES INCLUDED:', 15, yPos);
      yPos += 7;
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      if (calc.services.waterTesting) {
        doc.text('• Water Quality Testing', 20, yPos);
        yPos += 5;
      }
      if (calc.services.councilPermit) {
        doc.text('• Council Permit Application', 20, yPos);
        yPos += 5;
      }
      if (calc.services.pressureTank) {
        doc.text('• Pressure Tank System', 20, yPos);
        yPos += 5;
      }
      if (calc.services.electricalConnection) {
        doc.text('• Electrical Connection', 20, yPos);
        yPos += 5;
      }
      yPos += 5;
    }
    
    // Terms and Conditions
    if (yPos > 240) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFillColor(255, 248, 230);
    doc.rect(15, yPos, 180, 25, 'F');
    doc.setDrawColor(...secondaryColor);
    doc.setLineWidth(0.5);
    doc.rect(15, yPos, 180, 25);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...darkColor);
    doc.text('IMPORTANT NOTES:', 20, yPos + 5);
    
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...grayColor);
    doc.text('• This is an estimate only. Final cost may vary based on site conditions and geological survey.', 20, yPos + 11);
    doc.text('• Price valid for 30 days from date of issue.', 20, yPos + 16);
    doc.text('• Free site assessment included.', 20, yPos + 21);
    
    yPos += 35;
    
    // Footer
    doc.setFillColor(...darkColor);
    doc.rect(0, 280, 210, 17, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('📞 +263 77 969 5961  |  +263 715 204 072', 105, 287, { align: 'center' });
    doc.text('📧 sales@bluedropsolar.com  |  🌐 www.bluedropsolar.com', 105, 292, { align: 'center' });
    
    // Save PDF
    doc.save(`Bluedrop-Borehole-Quote-${new Date().toISOString().split('T')[0]}.pdf`);
  }
};

// Initialize Borehole Calculator
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => BoreholeCalculator.init());
} else {
  BoreholeCalculator.init();
}

// ============ CLIENT CAROUSEL ============
// Initialize Swiper for Client Logos
document.addEventListener('DOMContentLoaded', () => {
  const clientsSwiper = document.querySelector('.clients-swiper');
  
  if (clientsSwiper && typeof Swiper !== 'undefined') {
    new Swiper('.clients-swiper', {
      // Core settings
      loop: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      speed: 600,
      
      // Responsive breakpoints
      breakpoints: {
        // Mobile (< 640px): 2 slides
        320: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        // Tablet (640px - 1024px): 4 slides
        640: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
        // Tablet landscape: 4 slides
        768: {
          slidesPerView: 4,
          spaceBetween: 30,
        },
        // Desktop (> 1024px): 6 slides
        1024: {
          slidesPerView: 5,
          spaceBetween: 40,
        },
        1280: {
          slidesPerView: 6,
          spaceBetween: 40,
        },
      },
      
      // Navigation
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      
      // Pagination
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      
      // Accessibility
      a11y: {
        prevSlideMessage: 'Previous client',
        nextSlideMessage: 'Next client',
      },
    });
  }
});

console.log('%c🔵 Bluedrop Solar & Irrigation', 'color: #1E9FD8; font-size: 24px; font-weight: bold;');
console.log('%c💧 Powered with ❤ by Blaxium (blaxium.com)', 'color: #4CBB3C; font-size: 14px;');
