/**
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Initialize AOS (Animate On Scroll)
    // ==========================================
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50,
    });
  
    // ==========================================
    // 2. Typewriter Effect (Hero Section)
    // ==========================================
    const texts = [
      "Software Engineer",
      "Full-Stack Developer",
      "Tech Educator",
      "UI/UX Enthusiast",
      "Problem Solver"
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typewriterElement = document.getElementById('typewriter');
    
    function typeWriter() {
      const currentText = texts[textIndex];
      
      if (isDeleting) {
        typewriterElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typewriterElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
      }
      
      let typingSpeed = isDeleting ? 50 : 100;
      
      if (!isDeleting && charIndex === currentText.length) {
        typingSpeed = 2000; // Pause at end of word
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typingSpeed = 500; // Pause before next word
      }
      
      setTimeout(typeWriter, typingSpeed);
    }
    
    // Start typewriter
    if (typewriterElement) {
      setTimeout(typeWriter, 1000);
    }
  
    // ==========================================
    // 3. Navbar Scroll Effect & ScrollSpy
    // ==========================================
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    window.addEventListener('scroll', () => {
      // Navbar background on scroll
      if (window.scrollY > 50) {
        navbar.classList.add('nav-scrolled');
      } else {
        navbar.classList.remove('nav-scrolled');
      }
      
      // ScrollSpy functionality
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
          current = section.getAttribute('id');
        }
      });
  
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
          link.classList.add('active');
        }
      });
      
      mobileNavLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
          link.classList.add('active');
        }
      });
    });
  
    // ==========================================
    // 4. Mobile Menu Toggle
    // ==========================================
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburgerIcon = document.getElementById('hamburger-icon');
    
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => {
        const isClosed = mobileMenu.classList.contains('mobile-menu-closed');
        
        if (isClosed) {
          mobileMenu.classList.remove('mobile-menu-closed');
          hamburgerIcon.classList.remove('fa-bars');
          hamburgerIcon.classList.add('fa-xmark');
        } else {
          mobileMenu.classList.add('mobile-menu-closed');
          hamburgerIcon.classList.remove('fa-xmark');
          hamburgerIcon.classList.add('fa-bars');
        }
      });
  
      // Close mobile menu when a link is clicked
      mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('mobile-menu-closed');
          hamburgerIcon.classList.remove('fa-xmark');
          hamburgerIcon.classList.add('fa-bars');
        });
      });
    }
  
    // ==========================================
    // 5. Dark/Light Mode Toggle
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;
    
    // Check local storage for theme
    const savedTheme = localStorage.getItem('theme') || 'dark'; // Default to dark
    
    function applyTheme(theme) {
      if (theme === 'light') {
        htmlElement.classList.add('light'); 
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
      } else {
        htmlElement.classList.remove('light');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
      }
      localStorage.setItem('theme', theme);
    }
    
    // Apply saved theme on load
    applyTheme(savedTheme);
    
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        // Toggle animation
        themeToggle.style.transform = 'rotate(180deg)';
        setTimeout(() => themeToggle.style.transform = '', 300);
        
        const currentTheme = htmlElement.classList.contains('light') ? 'light' : 'dark';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(newTheme);
      });
    }
  });
  
  // ==========================================
  // 6. Contact Form Handling
  // ==========================================
  function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitBtn = document.getElementById('submit-btn');
    const statusDiv = document.getElementById('form-status');
    
    // Visual feedback
    const originalBtnHTML = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="ri-loader-4-line animate-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
      form.reset();
      
      statusDiv.textContent = 'Message sent successfully! I will get back to you soon.';
      statusDiv.className = 'text-sm rounded-xl px-4 py-3 mb-4 bg-green-500/10 border border-green-500/30 text-green-400 block';
      
      submitBtn.innerHTML = '<i class="ri-check-line"></i> Sent';
      submitBtn.classList.replace('bg-primary-600', 'bg-green-500');
      submitBtn.classList.replace('hover:bg-primary-500', 'hover:bg-green-600');
      
      setTimeout(() => {
        statusDiv.classList.add('hidden');
        submitBtn.innerHTML = originalBtnHTML;
        submitBtn.disabled = false;
        submitBtn.classList.replace('bg-green-500', 'bg-primary-600');
        submitBtn.classList.replace('hover:bg-green-600', 'hover:bg-primary-500');
      }, 5000);
      
    }, 1500);
  }
