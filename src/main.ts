// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close mobile menu when a link is clicked
  const links = navLinks.querySelectorAll('a');
  for (const link of links) {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  }
}

// Smooth scroll behavior for all anchor links
const anchorLinks = document.querySelectorAll('a[href^="#"]');
for (const anchor of anchorLinks) {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = (e.currentTarget as HTMLAnchorElement).getAttribute('href');
    if (targetId === '#' || !targetId) return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
}

// Add active class to navigation links based on scroll position
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const navLinksArray = document.querySelectorAll('.nav-links a');

  let current = '';

  for (const section of sections) {
    const sectionTop = section.offsetTop;
    if (window.pageYOffset >= sectionTop - 100) {
      current = section.getAttribute('id') || '';
    }
  }

  for (const link of navLinksArray) {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  }
});

// Add scroll effect to header
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    header?.classList.add('scrolled');
  } else {
    header?.classList.remove('scrolled');
  }
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');

      // For grid items, add staggered animation
      if (entry.target.classList.contains('values-grid') ||
          entry.target.classList.contains('programs-grid') ||
          entry.target.classList.contains('involvement-grid') ||
          entry.target.classList.contains('image-gallery')) {
        const children = entry.target.children;
        for (let i = 0; i < children.length; i++) {
          const child = children[i] as HTMLElement;
          child.classList.add('animate-on-scroll');
          child.style.animationDelay = `${i * 0.15}s`;
          setTimeout(() => {
            child.classList.add('animated');
          }, 50);
        }
      }
    }
  }
}, observerOptions);

// Add animation classes to elements
function setupAnimations() {
  // Section titles
  const sectionTitles = document.querySelectorAll('.section-title');
  for (const title of sectionTitles) {
    title.classList.add('animate-on-scroll');
    observer.observe(title);
  }

  // Value cards
  const valueCards = document.querySelectorAll('.value-card');
  for (let i = 0; i < valueCards.length; i++) {
    const card = valueCards[i];
    card.classList.add('animate-on-scroll');
    (card as HTMLElement).style.animationDelay = `${i * 0.1}s`;
    observer.observe(card);
  }

  // Program cards
  const programCards = document.querySelectorAll('.program-card');
  for (let i = 0; i < programCards.length; i++) {
    const card = programCards[i];
    card.classList.add('animate-on-scroll');
    (card as HTMLElement).style.animationDelay = `${i * 0.2}s`;
    observer.observe(card);
  }

  // Involvement cards
  const involvementCards = document.querySelectorAll('.involvement-card');
  for (let i = 0; i < involvementCards.length; i++) {
    const card = involvementCards[i];
    card.classList.add('animate-on-scroll');
    (card as HTMLElement).style.animationDelay = `${i * 0.15}s`;
    observer.observe(card);
  }

  // Gallery items
  const galleryItems = document.querySelectorAll('.gallery-item');
  for (let i = 0; i < galleryItems.length; i++) {
    const item = galleryItems[i];
    item.classList.add('animate-on-scroll');
    (item as HTMLElement).style.animationDelay = `${i * 0.2}s`;
    observer.observe(item);
  }

  // Mission/Vision cards
  const missionCards = document.querySelectorAll('.mission-vision-card');
  for (let i = 0; i < missionCards.length; i++) {
    const card = missionCards[i];
    card.classList.add('animate-on-scroll');
    (card as HTMLElement).style.animationDelay = `${i * 0.2}s`;
    observer.observe(card);
  }

  // About and Story content
  const contentSections = document.querySelectorAll('.about-content, .story-content');
  for (const content of contentSections) {
    content.classList.add('animate-on-scroll');
    observer.observe(content);
  }

  // Founder photo
  const founderPhoto = document.querySelector('.founder-photo');
  if (founderPhoto) {
    founderPhoto.classList.add('animate-on-scroll');
    observer.observe(founderPhoto);
  }

  // Contact items
  const contactItems = document.querySelectorAll('.contact-item');
  for (let i = 0; i < contactItems.length; i++) {
    const item = contactItems[i];
    item.classList.add('animate-on-scroll');
    (item as HTMLElement).style.animationDelay = `${i * 0.2}s`;
    observer.observe(item);
  }

  // Coming soon section
  const comingSoon = document.querySelector('.coming-soon');
  if (comingSoon) {
    comingSoon.classList.add('animate-on-scroll');
    observer.observe(comingSoon);
  }
}

// Initialize animations when DOM is ready
setupAnimations();

// Form Handling
const donateFormElement = document.getElementById('donateForm');
const partnerFormElement = document.getElementById('partnerForm');
const volunteerFormElement = document.getElementById('volunteerForm');

// Function to show a form section
function showFormSection(sectionId: string) {
  const section = document.getElementById(sectionId);
  if (section) {
    // Hide all form sections first
    const allFormSections = document.querySelectorAll('.form-section');
    for (const formSection of allFormSections) {
      formSection.classList.remove('active');
    }

    // Show the requested section
    section.classList.add('active');

    // Scroll to the form
    setTimeout(() => {
      const headerOffset = 100;
      const elementPosition = section.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }, 100);
  }
}

// Function to hide a form section
function hideFormSection(sectionId: string) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.classList.remove('active');

    // Scroll back to Get Involved section
    const getInvolvedSection = document.getElementById('get-involved');
    if (getInvolvedSection) {
      const headerOffset = 100;
      const elementPosition = getInvolvedSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }
}

// Add click listeners to action buttons
const actionButtons = document.querySelectorAll('.action-button');
for (const button of actionButtons) {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href');
    if (href) {
      const sectionId = href.replace('#', '');
      showFormSection(sectionId);
    }
  });
}

// Add click listeners to close buttons
const closeButtons = document.querySelectorAll('.close-form-btn');
for (const button of closeButtons) {
  button.addEventListener('click', () => {
    const sectionId = (button as HTMLButtonElement).getAttribute('data-close');
    if (sectionId) {
      hideFormSection(sectionId);
    }
  });
}

function handleFormSubmit(event: Event, formType: string, sectionId: string) {
  event.preventDefault();

  // Get form data
  const form = event.target as HTMLFormElement;
  // FormData would be used here to send to a server
  // const formData = new FormData(form);

  // Here you would typically send the data to a server
  // For now, we'll just show a success message

  alert(`Thank you for your ${formType} inquiry! We have received your information and will contact you soon.`);

  // Reset the form
  form.reset();

  // Hide the form section
  hideFormSection(sectionId);
}

if (donateFormElement) {
  donateFormElement.addEventListener('submit', (e) => handleFormSubmit(e, 'donation', 'donate-form'));
}

if (partnerFormElement) {
  partnerFormElement.addEventListener('submit', (e) => handleFormSubmit(e, 'partnership', 'partner-form'));
}

if (volunteerFormElement) {
  volunteerFormElement.addEventListener('submit', (e) => handleFormSubmit(e, 'volunteer', 'volunteer-form'));
}
