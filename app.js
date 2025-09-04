// Explore India Website JavaScript

// Application data
const appData = {
  "hero_images": [
    {"id": "image:26", "title": "Taj Mahal, Agra", "description": "An eternal symbol of love, the Taj Mahal stands majestically by the Yamuna River", "location": "Uttar Pradesh"},
    {"id": "image:32", "title": "Kerala Backwaters", "description": "Serene houseboats gliding through palm-fringed waterways in God's Own Country", "location": "Kerala"},
    {"id": "image:24", "title": "Hawa Mahal, Jaipur", "description": "The Palace of Winds showcases the architectural grandeur of the Pink City", "location": "Rajasthan"},
    {"id": "image:31", "title": "Goa Beach Sunset", "description": "Golden sunsets and swaying palms create paradise on India's western coast", "location": "Goa"},
    {"id": "image:28", "title": "Holi Festival", "description": "The vibrant Festival of Colors celebrates joy and unity across India", "location": "Pan India"}
  ],
  "states": [
    {
      "name": "Rajasthan", 
      "nickname": "Land of Kings", 
      "capital": "Jaipur", 
      "region": "Western India", 
      "attractions": [
        {"name": "Jaipur", "type": "Heritage", "description": "The Pink City with magnificent palaces and forts"},
        {"name": "Udaipur", "type": "Heritage", "description": "City of Lakes with romantic palaces"},
        {"name": "Jaisalmer", "type": "Adventure", "description": "Golden City in the heart of Thar Desert"},
        {"name": "Jodhpur", "type": "Heritage", "description": "Blue City with imposing Mehrangarh Fort"},
        {"name": "Ranthambore National Park", "type": "Wildlife", "description": "Famous tiger reserve with ancient ruins"}
      ], 
      "cuisine": ["Dal Bati Churma - Traditional lentils with baked wheat balls", "Laal Maas - Spicy red meat curry", "Ker Sangri - Desert beans and berries curry", "Ghewar - Sweet honeycomb dessert"], 
      "festivals": [
        {"name": "Gangaur", "description": "Celebrates marital bliss and fertility"},
        {"name": "Teej", "description": "Monsoon festival honoring Parvati"},
        {"name": "Desert Festival", "description": "Cultural extravaganza in Jaisalmer"},
        {"name": "Pushkar Camel Fair", "description": "World's largest camel trading fair"}
      ], 
      "culture": "Rich Rajput heritage with colorful folk dances, music, and handicrafts"
    },
    {
      "name": "Kerala", 
      "nickname": "God's Own Country", 
      "capital": "Thiruvananthapuram", 
      "region": "Southern India", 
      "attractions": [
        {"name": "Munnar", "type": "Hill Station", "description": "Misty mountains and tea plantations"},
        {"name": "Alleppey", "type": "Backwaters", "description": "Venice of the East with houseboat cruises"},
        {"name": "Kochi", "type": "Heritage", "description": "Historic port city with colonial architecture"},
        {"name": "Thekkady", "type": "Wildlife", "description": "Periyar National Park with elephant rides"},
        {"name": "Kovalam", "type": "Beach", "description": "Pristine beaches with lighthouse views"}
      ], 
      "cuisine": ["Sadya - Traditional feast served on banana leaf", "Puttu Kadala - Steamed rice cake with chickpea curry", "Fish Curry - Coconut-based spicy fish preparation", "Payasam - Sweet rice pudding dessert"], 
      "festivals": [
        {"name": "Onam", "description": "Harvest festival celebrating King Mahabali"},
        {"name": "Vishu", "description": "Malayalam New Year with auspicious sightings"},
        {"name": "Thrissur Pooram", "description": "Temple festival with decorated elephants"},
        {"name": "Theyyam", "description": "Ritualistic dance-drama performances"}
      ], 
      "culture": "Rich tradition of classical dance, Ayurveda, and spice cultivation"
    },
    {
      "name": "Goa", 
      "nickname": "Pearl of the Orient", 
      "capital": "Panaji", 
      "region": "Western India", 
      "attractions": [
        {"name": "Baga Beach", "type": "Beach", "description": "Vibrant beach with water sports and nightlife"},
        {"name": "Old Goa", "type": "Heritage", "description": "UNESCO churches and colonial architecture"},
        {"name": "Dudhsagar Falls", "type": "Adventure", "description": "Spectacular four-tiered waterfall"},
        {"name": "Anjuna Beach", "type": "Beach", "description": "Bohemian vibes with flea markets"},
        {"name": "Basilica of Bom Jesus", "type": "Heritage", "description": "16th century church with St. Francis Xavier"}
      ], 
      "cuisine": ["Vindaloo - Spicy Portuguese-influenced curry", "Fish Curry Rice - Coconut-based curry with rice", "Bebinca - Traditional layered dessert", "Xacuti - Aromatic chicken curry with coconut"], 
      "festivals": [
        {"name": "Carnival", "description": "Colorful street parade before Lent"},
        {"name": "Shigmo", "description": "Spring festival with folk performances"},
        {"name": "Feast of St. Francis Xavier", "description": "Religious celebration honoring patron saint"},
        {"name": "Sunburn Festival", "description": "Electronic dance music festival"}
      ], 
      "culture": "Unique blend of Indian and Portuguese influences with laid-back lifestyle"
    },
    {
      "name": "Uttar Pradesh", 
      "nickname": "Heartland of India", 
      "capital": "Lucknow", 
      "region": "Northern India", 
      "attractions": [
        {"name": "Taj Mahal, Agra", "type": "Heritage", "description": "UNESCO World Heritage marble mausoleum"},
        {"name": "Varanasi", "type": "Spiritual", "description": "Ancient holy city on the Ganges"},
        {"name": "Fatehpur Sikri", "type": "Heritage", "description": "Deserted Mughal capital near Agra"},
        {"name": "Ayodhya", "type": "Spiritual", "description": "Birthplace of Lord Rama"},
        {"name": "Sarnath", "type": "Buddhist", "description": "Where Buddha gave first sermon"}
      ], 
      "cuisine": ["Lucknowi Biryani - Fragrant rice with tender meat", "Tunday Kabab - Melt-in-mouth spiced kebabs", "Bedmi Puri - Lentil-stuffed fried bread", "Petha - Translucent sweet from Agra"], 
      "festivals": [
        {"name": "Kumbh Mela", "description": "World's largest religious gathering"},
        {"name": "Ram Navami", "description": "Celebration of Lord Rama's birth"},
        {"name": "Ganga Aarti", "description": "Daily river worship ceremony in Varanasi"},
        {"name": "Taj Mahotsav", "description": "Cultural festival near Taj Mahal"}
      ], 
      "culture": "Center of Hindu and Mughal civilization with classical music and dance"
    },
    {
      "name": "Tamil Nadu", 
      "nickname": "Land of Temples", 
      "capital": "Chennai", 
      "region": "Southern India", 
      "attractions": [
        {"name": "Madurai", "type": "Heritage", "description": "Ancient city with Meenakshi Temple"},
        {"name": "Kodaikanal", "type": "Hill Station", "description": "Princess of Hill Stations with lakes"},
        {"name": "Mahabalipuram", "type": "Heritage", "description": "UNESCO rock-cut temples by the sea"},
        {"name": "Rameshwaram", "type": "Spiritual", "description": "Sacred island temple town"},
        {"name": "Ooty", "type": "Hill Station", "description": "Queen of Hill Stations with toy train"}
      ], 
      "cuisine": ["Idli Sambar - Steamed rice cakes with lentil curry", "Chettinad Chicken - Fiery spiced chicken curry", "Dosa - Crispy fermented crepe with coconut chutney", "Payasam - Sweet milk rice pudding"], 
      "festivals": [
        {"name": "Pongal", "description": "Harvest festival thanking Sun God"},
        {"name": "Thaipusam", "description": "Hindu festival honoring Lord Murugan"},
        {"name": "Natyanjali Festival", "description": "Classical dance festival at Chidambaram"},
        {"name": "Karthigai Deepam", "description": "Festival of lights on Tiruvannamalai hill"}
      ], 
      "culture": "Ancient Dravidian culture with classical music, dance, and temple architecture"
    },
    {
      "name": "Himachal Pradesh", 
      "nickname": "Land of Gods", 
      "capital": "Shimla", 
      "region": "Northern India", 
      "attractions": [
        {"name": "Shimla", "type": "Hill Station", "description": "Former British summer capital with colonial charm"},
        {"name": "Manali", "type": "Adventure", "description": "Adventure hub with snow-capped mountains"},
        {"name": "Dharamshala", "type": "Spiritual", "description": "Home of Dalai Lama with Tibetan culture"},
        {"name": "Spiti Valley", "type": "Adventure", "description": "High-altitude desert with ancient monasteries"},
        {"name": "Kasauli", "type": "Hill Station", "description": "Quaint cantonment town with mountain views"}
      ], 
      "cuisine": ["Dham - Traditional feast served on special occasions", "Sidu - Steamed wheat bread stuffed with poppy seeds", "Chana Madra - Chickpeas in yogurt-based curry", "Babru - Black gram dumplings in tamarind sauce"], 
      "festivals": [
        {"name": "Dussehra", "description": "Victory of good over evil celebrated uniquely"},
        {"name": "Losar", "description": "Tibetan New Year in Buddhist regions"},
        {"name": "Minjar Fair", "description": "Harvest festival in Chamba"},
        {"name": "Ice Skating Carnival", "description": "Winter sports celebration in Shimla"}
      ], 
      "culture": "Mountain culture blending Hindu traditions with Tibetan Buddhism"
    }
  ],
  "hidden_gems": [
    {"name": "Ziro Valley, Arunachal Pradesh", "description": "UNESCO World Heritage site with Apatani tribe culture and music festival", "category": "Cultural Heritage", "best_time": "September-November, March-May"},
    {"name": "Orchha, Madhya Pradesh", "description": "Medieval town with 16th-century palaces frozen in time", "category": "Heritage", "best_time": "October-March"},
    {"name": "Tirthan Valley, Himachal Pradesh", "description": "Gateway to Great Himalayan National Park with pristine nature", "category": "Nature", "best_time": "March-June, October-November"},
    {"name": "Mawlynnong, Meghalaya", "description": "Asia's cleanest village with living root bridges", "category": "Eco-tourism", "best_time": "September-May"},
    {"name": "Dholavira, Gujarat", "description": "Ancient Indus Valley Civilization site in the Rann of Kutch", "category": "Archaeological", "best_time": "November-February"},
    {"name": "Chanderi, Madhya Pradesh", "description": "Historic town famous for handloom silk and medieval architecture", "category": "Heritage Crafts", "best_time": "October-March"}
  ],
  "travel_categories": [
    {"name": "Heritage", "description": "Explore ancient monuments, palaces, and historical sites", "icon": "🏛️"},
    {"name": "Adventure", "description": "Trekking, rafting, and thrilling outdoor activities", "icon": "🏔️"},
    {"name": "Wildlife", "description": "National parks, tiger reserves, and bird sanctuaries", "icon": "🐅"},
    {"name": "Spiritual", "description": "Temples, monasteries, and pilgrimage destinations", "icon": "🕉️"},
    {"name": "Beach", "description": "Coastal destinations with pristine beaches", "icon": "🏖️"},
    {"name": "Hill Station", "description": "Mountain retreats with cool climate and scenic beauty", "icon": "⛰️"}
  ]
};

// State icons mapping
const stateIcons = {
  "Rajasthan": "🏰",
  "Kerala": "🌴",
  "Goa": "🏖️",
  "Uttar Pradesh": "🕌",
  "Tamil Nadu": "🛕",
  "Himachal Pradesh": "⛰️"
};

// Hero background images mapping
const heroBgImages = {
  0: "https://pplx-res.cloudinary.com/image/upload/v1756907345/pplx_project_search_images/97b2d100d36238ef63df547fd094ee7bbb860a97.png",
  1: "https://pplx-res.cloudinary.com/image/upload/v1754725163/pplx_project_search_images/5635cf2e3ee7d24949f26a2fc9ce4963fa029675.png",
  2: "https://pplx-res.cloudinary.com/image/upload/v1754899282/pplx_project_search_images/6a33bb9066441675e58684eee9d743342af8cac0.png",
  3: "https://pplx-res.cloudinary.com/image/upload/v1754740778/pplx_project_search_images/ae2bb0fc879690439c6d45570e1cee62ad7d265c.png",
  4: "https://pplx-res.cloudinary.com/image/upload/v1754852407/pplx_project_search_images/9818959178b333b10cfe068b28a67a8acef92675.png"
};

// Global variables
let currentSlide = 0;
let slideInterval;
let filteredStates = [...appData.states];
let allStateCards = []; // Store reference to all state cards

// DOM elements
const elements = {
  loadingScreen: null,
  navbar: null,
  navToggle: null,
  navMenu: null,
  heroSlides: null,
  heroDots: null,
  heroNext: null,
  heroPrev: null,
  statesGrid: null,
  stateSearch: null,
  filterButtons: null,
  categoryCards: null,
  galleryItems: null,
  galleryFilters: null,
  modal: null,
  modalClose: null,
  lightbox: null,
  lightboxClose: null
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  initializeElements();
  initializeLoadingScreen();
  initializeNavigation();
  initializeHeroCarousel();
  initializeStatesSection();
  initializeCategoryCards();
  initializeGallery();
  initializeModal();
  initializeLightbox();
  initializeScrollAnimations();
  initializeSmoothScrolling();
});

// Initialize DOM elements
function initializeElements() {
  elements.loadingScreen = document.getElementById('loading-screen');
  elements.navbar = document.getElementById('navbar');
  elements.navToggle = document.getElementById('nav-toggle');
  elements.navMenu = document.getElementById('nav-menu');
  elements.heroSlides = document.querySelectorAll('.hero-slide');
  elements.heroDots = document.querySelectorAll('.dot');
  elements.heroNext = document.getElementById('hero-next');
  elements.heroPrev = document.getElementById('hero-prev');
  elements.statesGrid = document.getElementById('states-grid');
  elements.stateSearch = document.getElementById('state-search');
  elements.filterButtons = document.querySelectorAll('.filter-btn');
  elements.categoryCards = document.querySelectorAll('.category-card');
  elements.galleryItems = document.querySelectorAll('.gallery-item');
  elements.galleryFilters = document.querySelectorAll('.gallery-filter');
  elements.modal = document.getElementById('state-modal');
  elements.modalClose = document.getElementById('modal-close');
  elements.lightbox = document.getElementById('lightbox');
  elements.lightboxClose = document.querySelector('.lightbox-close');
}

// Loading screen
function initializeLoadingScreen() {
  if (elements.loadingScreen) {
    setTimeout(() => {
      elements.loadingScreen.classList.add('hidden');
    }, 2000);
  }
}

// Navigation
function initializeNavigation() {
  // Mobile navigation toggle
  if (elements.navToggle && elements.navMenu) {
    elements.navToggle.addEventListener('click', () => {
      elements.navToggle.classList.toggle('active');
      elements.navMenu.classList.toggle('active');
    });
  }

  // Close mobile menu when clicking on nav links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      elements.navToggle?.classList.remove('active');
      elements.navMenu?.classList.remove('active');
      
      // Handle smooth scrolling
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const navbarHeight = elements.navbar ? elements.navbar.offsetHeight : 0;
        const targetPosition = targetSection.offsetTop - navbarHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    if (elements.navbar) {
      if (window.scrollY > 100) {
        elements.navbar.classList.add('scrolled');
      } else {
        elements.navbar.classList.remove('scrolled');
      }
    }
  });
}

// Hero carousel
function initializeHeroCarousel() {
  if (!elements.heroSlides.length) return;

  // Set background images
  elements.heroSlides.forEach((slide, index) => {
    if (heroBgImages[index]) {
      slide.style.backgroundImage = `url('${heroBgImages[index]}')`;
    }
  });

  // Auto advance slides
  function startSlideShow() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function stopSlideShow() {
    clearInterval(slideInterval);
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % elements.heroSlides.length;
    updateSlide();
  }

  function prevSlide() {
    currentSlide = currentSlide === 0 ? elements.heroSlides.length - 1 : currentSlide - 1;
    updateSlide();
  }

  function updateSlide() {
    // Update slides
    elements.heroSlides.forEach((slide, index) => {
      slide.classList.toggle('active', index === currentSlide);
    });

    // Update dots
    elements.heroDots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentSlide);
    });
  }

  // Navigation buttons
  if (elements.heroNext) {
    elements.heroNext.addEventListener('click', () => {
      stopSlideShow();
      nextSlide();
      startSlideShow();
    });
  }

  if (elements.heroPrev) {
    elements.heroPrev.addEventListener('click', () => {
      stopSlideShow();
      prevSlide();
      startSlideShow();
    });
  }

  // Dots navigation
  elements.heroDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      stopSlideShow();
      currentSlide = index;
      updateSlide();
      startSlideShow();
    });
  });

  // Pause on hover
  const heroCarousel = document.querySelector('.hero-carousel');
  if (heroCarousel) {
    heroCarousel.addEventListener('mouseenter', stopSlideShow);
    heroCarousel.addEventListener('mouseleave', startSlideShow);
  }

  // Start slideshow
  startSlideShow();
}

// States section
function initializeStatesSection() {
  if (elements.statesGrid) {
    populateStatesGrid();
  }

  // Search functionality - fixed with proper event binding
  if (elements.stateSearch) {
    elements.stateSearch.addEventListener('input', debounce(handleStateSearch, 300));
  }

  // Filter buttons - fixed with proper event binding
  elements.filterButtons.forEach(button => {
    button.addEventListener('click', handleRegionFilter);
  });
}

function populateStatesGrid() {
  if (!elements.statesGrid) return;
  
  elements.statesGrid.innerHTML = '';
  allStateCards = []; // Reset the cards array
  
  filteredStates.forEach((state, index) => {
    const stateCard = createStateCard(state, index);
    elements.statesGrid.appendChild(stateCard);
    allStateCards.push({element: stateCard, state: state}); // Store both element and state data
  });
}

function createStateCard(state, index) {
  const card = document.createElement('div');
  card.className = 'state-card';
  card.dataset.stateIndex = index; // Add data attribute for proper mapping
  
  // Fixed click handler - use the state parameter directly
  card.addEventListener('click', () => openStateModal(state));
  
  const icon = stateIcons[state.name] || '🏛️';
  const attractionCount = state.attractions.length;
  
  card.innerHTML = `
    <div class="state-image">
      ${icon}
    </div>
    <div class="state-content">
      <h3 class="state-name">${state.name}</h3>
      <div class="state-nickname">${state.nickname}</div>
      <div class="state-details">
        <span>📍 ${state.capital}</span>
        <span>🌏 ${state.region}</span>
      </div>
      <p class="state-preview">${attractionCount} attractions • Rich culture • Local cuisine • Vibrant festivals</p>
    </div>
  `;
  
  return card;
}

function handleStateSearch(e) {
  const searchTerm = e.target.value.toLowerCase().trim();
  
  if (searchTerm === '') {
    // If search is empty, show all states
    filteredStates = [...appData.states];
  } else {
    // Filter states based on search term
    filteredStates = appData.states.filter(state => {
      const matchesName = state.name.toLowerCase().includes(searchTerm);
      const matchesCapital = state.capital.toLowerCase().includes(searchTerm);
      const matchesRegion = state.region.toLowerCase().includes(searchTerm);
      const matchesNickname = state.nickname.toLowerCase().includes(searchTerm);
      const matchesAttractions = state.attractions.some(attraction => 
        attraction.name.toLowerCase().includes(searchTerm) ||
        attraction.type.toLowerCase().includes(searchTerm)
      );
      
      return matchesName || matchesCapital || matchesRegion || matchesNickname || matchesAttractions;
    });
  }
  
  populateStatesGrid();
}

function handleRegionFilter(e) {
  const region = e.target.dataset.region;
  
  // Update active button
  elements.filterButtons.forEach(btn => btn.classList.remove('active'));
  e.target.classList.add('active');
  
  // Clear search when filtering
  if (elements.stateSearch) {
    elements.stateSearch.value = '';
  }
  
  // Filter states based on region
  if (region === 'all') {
    filteredStates = [...appData.states];
  } else {
    filteredStates = appData.states.filter(state => state.region === region);
  }
  
  populateStatesGrid();
}

// Category cards
function initializeCategoryCards() {
  elements.categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      const category = card.dataset.category;
      filterStatesByCategory(category);
      
      // Scroll to states section
      document.getElementById('states').scrollIntoView({ 
        behavior: 'smooth' 
      });
    });
  });
}

function filterStatesByCategory(category) {
  // Reset region filter to 'all'
  elements.filterButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.region === 'all');
  });
  
  // Clear search
  if (elements.stateSearch) {
    elements.stateSearch.value = '';
    elements.stateSearch.placeholder = `Search ${category.toLowerCase()} destinations...`;
  }
  
  // Filter states that have attractions of the selected category
  filteredStates = appData.states.filter(state => {
    return state.attractions.some(attraction => 
      attraction.type === category
    );
  });
  
  populateStatesGrid();
}

// Gallery
function initializeGallery() {
  // Gallery filters
  elements.galleryFilters.forEach(filter => {
    filter.addEventListener('click', (e) => {
      const category = e.target.dataset.filter;
      
      // Update active filter
      elements.galleryFilters.forEach(f => f.classList.remove('active'));
      e.target.classList.add('active');
      
      // Filter gallery items
      elements.galleryItems.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
          item.style.display = 'block';
          item.style.animation = 'fadeInUp 0.5s ease-out';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Gallery lightbox
  elements.galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-overlay h4')?.textContent || '';
      const description = item.querySelector('.gallery-overlay p')?.textContent || '';
      
      openLightbox(img.src, title, description);
    });
  });
}

// Modal functionality
function initializeModal() {
  if (elements.modalClose) {
    elements.modalClose.addEventListener('click', closeModal);
  }

  if (elements.modal) {
    elements.modal.addEventListener('click', (e) => {
      if (e.target === elements.modal) {
        closeModal();
      }
    });
  }

  // Tab functionality - Fixed to properly switch content
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const tabName = e.target.dataset.tab;
      switchTab(tabName);
    });
  });

  // Escape key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeLightbox();
    }
  });
}

function openStateModal(state) {
  if (!elements.modal) return;

  // Set modal content
  document.getElementById('modal-state-name').textContent = state.name;
  document.getElementById('modal-state-subtitle').textContent = `${state.nickname} • ${state.capital}, ${state.region}`;

  // Populate attractions tab
  const attractionsList = document.getElementById('attractions-list');
  attractionsList.innerHTML = state.attractions.map(attraction => `
    <div class="attraction-item">
      <h4>${attraction.name} <span class="attraction-type">${attraction.type}</span></h4>
      <p>${attraction.description}</p>
    </div>
  `).join('');

  // Populate culture tab
  const cultureContent = document.getElementById('culture-content');
  cultureContent.innerHTML = `<p>${state.culture}</p>`;

  // Populate food tab
  const foodList = document.getElementById('food-list');
  foodList.innerHTML = state.cuisine.map(food => `
    <div class="food-item">
      <h4>${food.split(' - ')[0]}</h4>
      <p>${food.split(' - ')[1] || food}</p>
    </div>
  `).join('');

  // Populate festivals tab
  const festivalsList = document.getElementById('festivals-list');
  festivalsList.innerHTML = state.festivals.map(festival => `
    <div class="festival-item">
      <h4>${festival.name}</h4>
      <p>${festival.description}</p>
    </div>
  `).join('');

  // Reset to first tab
  switchTab('attractions');

  // Show modal
  elements.modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (elements.modal) {
    elements.modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function switchTab(tabName) {
  // Update active tab button
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });

  // Update active tab content - Fixed to properly show/hide content
  const tabContents = document.querySelectorAll('.tab-content');
  tabContents.forEach(content => {
    if (content.id === `${tabName}-tab`) {
      content.classList.add('active');
      content.style.display = 'block';
    } else {
      content.classList.remove('active');
      content.style.display = 'none';
    }
  });
}

// Lightbox functionality
function initializeLightbox() {
  if (elements.lightboxClose) {
    elements.lightboxClose.addEventListener('click', closeLightbox);
  }

  if (elements.lightbox) {
    elements.lightbox.addEventListener('click', (e) => {
      if (e.target === elements.lightbox) {
        closeLightbox();
      }
    });
  }
}

function openLightbox(src, title, description) {
  if (!elements.lightbox) return;

  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDescription = document.getElementById('lightbox-description');

  lightboxImage.src = src;
  lightboxImage.alt = title;
  lightboxTitle.textContent = title;
  lightboxDescription.textContent = description;

  elements.lightbox.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (elements.lightbox) {
    elements.lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// Scroll animations
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animatedElements = document.querySelectorAll('.category-card, .state-card, .gem-card, .festival-card, .gallery-item');
  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease-out ${index * 0.1}s, transform 0.6s ease-out ${index * 0.1}s`;
    observer.observe(el);
  });
}

// Smooth scrolling for navigation links - Fixed implementation
function initializeSmoothScrolling() {
  // This is now handled in the navigation initialization
  // Hero CTA button
  const heroCTABtn = document.querySelector('.hero-cta-btn');
  if (heroCTABtn) {
    heroCTABtn.addEventListener('click', () => {
      document.getElementById('categories').scrollIntoView({ 
        behavior: 'smooth' 
      });
    });
  }
}

// Utility functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Newsletter subscription
document.addEventListener('DOMContentLoaded', () => {
  const newsletterBtn = document.querySelector('.newsletter button');
  if (newsletterBtn) {
    newsletterBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const emailInput = document.querySelector('.newsletter input');
      const email = emailInput.value;
      if (email && email.includes('@')) {
        alert('Thank you for subscribing to our newsletter!');
        emailInput.value = '';
      } else {
        alert('Please enter a valid email address.');
      }
    });
  }
});

// Lazy loading for images
function initializeLazyLoading() {
  const images = document.querySelectorAll('img[loading="lazy"]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const image = entry.target;
          image.src = image.dataset.src || image.src;
          image.classList.remove('lazy');
          observer.unobserve(image);
        }
      });
    });

    images.forEach(image => imageObserver.observe(image));
  }
}

// Initialize lazy loading when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeLazyLoading);
} else {
  initializeLazyLoading();
}

// Error handling for images
document.addEventListener('error', (e) => {
  if (e.target.tagName === 'IMG') {
    e.target.style.display = 'none';
    console.warn('Failed to load image:', e.target.src);
  }
}, true);