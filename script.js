// JavaScript for Strangers Coffee website

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize all functionality
  initSmoothScrolling();
  initActiveNav();
  initImageModal();
  initShowMoreReviews();
});

// Smooth scrolling for navigation links
function initSmoothScrolling() {
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Add active state to current section in navigation
function initActiveNav() {
  window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');
    
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (scrollY >= (sectionTop - 100)) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// Image modal functionality
function initImageModal() {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  const closeModal = document.querySelector('.close-modal');
  
  // Add click event to all gallery and menu images
  document.querySelectorAll('.gallery-img, .menu-food-img').forEach(img => {
    img.addEventListener('click', function() {
      modal.style.display = 'flex';
      modalImg.src = this.src;
      modalImg.alt = this.alt;
    });
  });
  
  // Close modal when clicking X
  closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
  });
  
  // Close modal when clicking outside image
  modal.addEventListener('click', function(e) {
    if (e.target === this) {
      this.style.display = 'none';
    }
  });
  
  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      modal.style.display = 'none';
    }
  });
}

// Show more reviews functionality
function initShowMoreReviews() {
  const showMoreBtn = document.getElementById('showMoreReviewsBtn');
  
  if (!showMoreBtn) return;
  
  showMoreBtn.addEventListener('click', function() {
    showMoreReviews();
  });
}

// Function to show more reviews in a modal
function showMoreReviews() {
  const reviews = [
    {
      text: "The chocolate brownies are to die for! Moist, rich, and perfect with an espresso. I come here every weekend.",
      name: "James P.",
      rating: "★★★★★",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
      date: "2 months ago"
    },
    {
      text: "Great spot for remote work. Fast Wi-Fi, excellent coffee, and friendly staff. The outdoor seating is perfect.",
      name: "Nomusa D.",
      rating: "★★★★☆",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
      date: "3 months ago"
    },
    {
      text: "Loved the outdoor seating area. Perfect for a sunny Durban day with great coffee. Will definitely return!",
      name: "Mike S.",
      rating: "★★★★★",
      img: "https://randomuser.me/api/portraits/men/22.jpg",
      date: "1 month ago"
    },
    {
      text: "Consistently good food and coffee. My go-to place in Berea for meetings. The lasagna is a must-try!",
      name: "Priya R.",
      rating: "★★★★★",
      img: "https://randomuser.me/api/portraits/women/28.jpg",
      date: "2 weeks ago"
    },
    {
      text: "The chai latte here is the best I've had in Durban. Perfectly spiced and not too sweet. Highly recommended!",
      name: "Thabo M.",
      rating: "★★★★★",
      img: "https://randomuser.me/api/portraits/men/65.jpg",
      date: "1 week ago"
    },
    {
      text: "Perfect place for a Sunday brunch. The waffles are amazing and the coffee is always on point. Great service too!",
      name: "Emma L.",
      rating: "★★★★☆",
      img: "https://randomuser.me/api/portraits/women/56.jpg",
      date: "3 days ago"
    }
  ];
  
  // Create a modal to show more reviews
  const modal = document.createElement('div');
  modal.className = 'reviews-modal';
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.85);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    padding: 20px;
  `;
  
  let reviewsHTML = `
    <div class="reviews-modal-content" style="
      background: white;
      padding: 40px;
      border-radius: 15px;
      max-width: 800px;
      width: 90%;
      max-height: 80vh;
      overflow-y: auto;
      position: relative;
    ">
      <h2 style="color: #2f2a26; margin-bottom: 30px; text-align: center;">
        <i class="fas fa-star" style="color: #c49a6c;"></i> More Customer Reviews
      </h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 20px;">
  `;
  
  reviews.forEach(review => {
    reviewsHTML += `
      <div style="
        padding: 20px;
        border-radius: 10px;
        border-left: 5px solid #c49a6c;
        background-color: #f9f9f9;
        box-shadow: 0 4px 8px rgba(0,0,0,0.05);
      ">
        <p style="font-style: italic; margin-bottom: 15px; line-height: 1.6;">"${review.text}"</p>
        <div style="display: flex; align-items: center; gap: 15px;">
          <img src="${review.img}" alt="${review.name}" style="width: 50px; height: 50px; border-radius: 50%; border: 2px solid #c49a6c;">
          <div>
            <div style="font-weight: bold; color: #2f2a26;">${review.name}</div>
            <div style="color: #ffc107;">${review.rating}</div>
            <div style="font-size: 0.9rem; color: #666;">${review.date}</div>
          </div>
        </div>
      </div>
    `;
  });
  
  reviewsHTML += `
      </div>
      <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
        <p style="font-size: 1.3rem; color: #2f2a26;">
          ⭐ Overall Rating: <strong>4.5/5</strong> from 356 customers
        </p>
        <button id="closeReviewsModal" style="
          background: #2f2a26;
          color: white;
          border: none;
          padding: 14px 30px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1.1rem;
          margin-top: 20px;
          transition: all 0.3s ease;
        ">
          <i class="fas fa-times"></i> Close Reviews
        </button>
      </div>
    </div>
  `;
  
  modal.innerHTML = reviewsHTML;
  document.body.appendChild(modal);
  
  // Close modal when clicking the close button
  modal.querySelector('#closeReviewsModal').addEventListener('click', function() {
    document.body.removeChild(modal);
  });
  
  // Close modal when clicking outside content
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      document.body.removeChild(modal);
    }
  });
  
  // Close modal with Escape key
  document.addEventListener('keydown', function closeOnEscape(e) {
    if (e.key === 'Escape' && document.body.contains(modal)) {
      document.body.removeChild(modal);
      document.removeEventListener('keydown', closeOnEscape);
    }
  });
}

// Add hover effect to gallery images
document.querySelectorAll('.gallery-item, .menu-food-img').forEach(item => {
  item.addEventListener('mouseenter', function() {
    this.style.cursor = 'pointer';
  });
});