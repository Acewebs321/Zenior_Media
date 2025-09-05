document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  mobileMenuBtn.addEventListener('click', function() {
    navLinks.classList.toggle('active');
  });
  
  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  });
  
  // Enhanced Scroll animations with IntersectionObserver
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add animation classes when element enters viewport
        if (entry.target.classList.contains('animate-on-scroll')) {
          entry.target.classList.add('animated');
        } else {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0) translateX(0) scale(1) rotate(0)';
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Animate elements when they enter viewport
  function setupAnimations() {
    // Reset animations that we want to trigger on scroll
    document.querySelectorAll('.feature-card, .service-card, .contact-info, .contact-form-container, .about-text, .about-image, .stats-container, .section-header, .animate-on-scroll').forEach(el => {
      if (window.innerWidth > 768) {
        observer.observe(el);
      } else {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0) translateX(0) scale(1) rotate(0)';
      }
    });
  }
  
  // Create staggered animations for list items
  const serviceFeatures = document.querySelectorAll('.service-features li');
  serviceFeatures.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(20px)';
    item.style.transition = `all 0.3s ease ${0.1 + (index * 0.1)}s`;
  });
  
  // Create observer for staggered animations
  const staggerObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const listItems = entry.target.querySelectorAll('li');
        listItems.forEach(item => {
          item.style.opacity = '1';
          item.style.transform = 'translateX(0)';
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  // Observe lists that need staggered animations
  document.querySelectorAll('.service-features').forEach(el => {
    staggerObserver.observe(el);
  });
  
  // Parallax effect for service section
  const servicesSection = document.getElementById('services');
  window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    const sectionTop = servicesSection.offsetTop;
    const sectionHeight = servicesSection.offsetHeight;
    
    if (scrollPosition > sectionTop - window.innerHeight && 
        scrollPosition < sectionTop + sectionHeight) {
      const yValue = (scrollPosition - sectionTop) * 0.1;
      servicesSection.style.backgroundPosition = `center ${-yValue}px`;
    }
  });
  
  // Add hover effects for service cards
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.querySelectorAll('.service-features li').forEach((item, index) => {
        item.style.transform = 'translateX(5px)';
        item.style.transition = `transform 0.3s ease ${0.05 * index}s`;
      });
    });
    
    card.addEventListener('mouseleave', function() {
      this.querySelectorAll('.service-features li').forEach(item => {
        item.style.transform = 'translateX(0)';
      });
    });
  });
  
  // Setup animations on load
  setupAnimations();
  
  // Recalculate on resize
  window.addEventListener('resize', setupAnimations);
  
  // // Form submission handling
  // const contactForm = document.getElementById('contactForm');
  // if (contactForm) {
  //   contactForm.addEventListener('submit', function(e) {
  //     e.preventDefault();
      
  //     // Get form values
  //     const name = document.getElementById('name').value;
  //     const email = document.getElementById('email').value;
  //     const subject = document.getElementById('subject').value;
  //     const message = document.getElementById('message').value;
      
  //     // Simple form validation
  //     if (!name || !email || !message) {
  //       showFormMessage('Please fill in all required fields.', 'error');
  //       return;
  //     }
      
  //     // In a real application, you would send this data to a server
  //     // For demo purposes, we'll just show a success message
  //     showFormMessage('Thank you! Your message has been sent.', 'success');
  //     contactForm.reset();
  //   });
  // }
  
  // const newsletterForm = document.getElementById('newsletterForm');
  // if (newsletterForm) {
  //   newsletterForm.addEventListener('submit', function(e) {
  //     e.preventDefault();
      
  //     // Get the email value
  //     const email = this.querySelector('input[type="email"]').value;
      
  //     // Simple validation
  //     if (!email) {
  //       alert('Please enter your email address.');
  //       return;
  //     }
      
  //     // Show success message (in a real app, you would send this to a server)
  //     alert('Thank you for subscribing to our newsletter!');
  //     newsletterForm.reset();
  //   });
  // }
  
  // // Function to show form messages
  // function showFormMessage(message, type) {
  //   // Check if message div already exists
  //   let messageDiv = document.querySelector('.form-message');
    
  //   if (!messageDiv) {
  //     // Create message div if it doesn't exist
  //     messageDiv = document.createElement('div');
  //     messageDiv.className = 'form-message';
  //     contactForm.appendChild(messageDiv);
  //   }
    
  //   // Set message content and style
  //   messageDiv.textContent = message;
  //   messageDiv.className = 'form-message ' + type;
    
  //   // Style the message
  //   messageDiv.style.padding = '10px 15px';
  //   messageDiv.style.marginTop = '15px';
  //   messageDiv.style.borderRadius = '5px';
    
  //   if (type === 'success') {
  //     messageDiv.style.backgroundColor = '#d1fae5';
  //     messageDiv.style.color = '#065f46';
  //     messageDiv.style.border = '1px solid #a7f3d0';
  //   } else {
  //     messageDiv.style.backgroundColor = '#fee2e2';
  //     messageDiv.style.color = '#b91c1c';
  //     messageDiv.style.border = '1px solid #fecaca';
  //   }
    
  //   // Remove the message after 5 seconds
  //   setTimeout(() => {
  //     messageDiv.remove();
  //   }, 5000);
  // }
  
  // Smooth scroll for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Close mobile menu if open
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
      }
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const navbarHeight = navbar.offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Add active class to navigation links based on scroll position
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navbarHeight = navbar.offsetHeight;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - navbarHeight - 100;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-links a').forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  
  // Update active nav link on scroll
  window.addEventListener('scroll', updateActiveNavLink);
  
  // Call once on load to set initial active state
  updateActiveNavLink();
  
  // Initialize section reveal animations
  const revealSections = () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (sectionTop < windowHeight * 0.75) {
        section.classList.add('revealed');
      }
    });
  };
  

  
  // Call once on load and then on scroll
  revealSections();
  window.addEventListener('scroll', revealSections);



     // Create WhatsApp message
      const whatsappMessage = `Hi! I'm ${name}. I'm interested in the ${packageType} package. 
      
Contact Details:
Email: ${email}
Phone: ${phone}

Message: ${message}`;
      
      // Open WhatsApp with pre-filled message
      const whatsappURL = `https://wa.me/919400972137?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappURL, '_blank');
      
      // Reset form
      this.reset();

  
});