
  // ================= HEADER HIDE / SHOW =================
  let lastScroll = 0;
  const header = document.querySelector(".header");

  window.addEventListener("scroll", () => {
    let currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll) {
      header.style.top = "-90px"; // hide header on scroll down
    } else {
      header.style.top = "0"; // show header on scroll up
    }
    lastScroll = currentScroll;
  });

  // ================= SCROLL ANIMATIONS =================
  const animatedElements = document.querySelectorAll(
    ".animate-left, .animate-right, .animate-up"
  );

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.2 }
  );

  animatedElements.forEach(el => observer.observe(el));

  // ================= PRODUCT CARD ZOOM ON SCROLL =================
  const cards = document.querySelectorAll('.product-cards .card');

  const cardObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    },
    { threshold: 0.2 }
  );

  cards.forEach(card => cardObserver.observe(card));

  // ================= BACKGROUND CHANGE ON SCROLL =================
  const hero = document.querySelector(".hero");
  const products = document.querySelector(".products");

  window.addEventListener("scroll", () => {
    if (window.scrollY > products.offsetTop - 200) {
      hero.style.backgroundImage = "url('image copy 2.png')";
    } else {
      hero.style.backgroundImage = "url('image copy 3.png')";
    }
  });

  // ================= MENU TOGGLE =================
  function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
  }

  // ================= CATEGORY SCROLL =================
  const categoryItems = document.querySelectorAll('.category-item');

  categoryItems.forEach(item => {
    item.addEventListener('click', () => {
      const productSection = document.getElementById('products');
      productSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("show");
}

const productCards = document.querySelectorAll('.product-card');
const modal = document.getElementById('productModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalCategory = document.getElementById('modalCategory');
const closeBtn = document.querySelector('.close');

// Open modal with clicked product info
productCards.forEach(card => {
  card.addEventListener('click', () => {
    const img = card.getAttribute('data-img');
    const title = card.getAttribute('data-title');
    const desc = card.getAttribute('data-desc');
    const category = card.getAttribute('data-category');

    modalImg.src = img;
    modalTitle.innerText = title;
    modalDesc.innerText = desc;
    modalCategory.innerText = category;

    modal.style.display = 'block';
  });
});

// Close modal
closeBtn.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', e => {
  if(e.target === modal) modal.style.display = 'none';
});

const modalComposition = document.getElementById('modalComposition');
const modalBenefits = document.getElementById('modalBenefits');
const modalDosage = document.getElementById('modalDosage');
const modalStorage = document.getElementById('modalStorage');
const modalPresentation = document.getElementById('modalPresentation');
;

productCards.forEach(card => {
  card.addEventListener('click', () => {
    modalImg.src = card.dataset.img;
    modalTitle.innerText = card.dataset.title;
    modalComposition.innerText = card.dataset.composition;
    modalBenefits.innerText = card.dataset.benefits;
    modalDosage.innerText = card.dataset.dosage;
    modalStorage.innerText = card.dataset.storage;
    modalPresentation.innerText = card.dataset.presentation;
    modal.style.display = 'block';
  });
});

// Close modal
closeBtn.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', e => {
  if(e.target === modal) modal.style.display = 'none';
});


const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;

function showProduct(index) {
  const card = productCards[index];
  modalImg.src = card.dataset.img;
  modalTitle.innerText = card.dataset.title;
  modalComposition.innerText = card.dataset.composition;
  modalBenefits.innerText = card.dataset.benefits;
  modalDosage.innerText = card.dataset.dosage;
  modalStorage.innerText = card.dataset.storage;
  modalPresentation.innerText = card.dataset.presentation;
  modal.style.display = 'block';
  currentIndex = index;
}

productCards.forEach((card, index) => {
  card.addEventListener('click', () => showProduct(index));
});

closeBtn.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', e => { if(e.target === modal) modal.style.display = 'none'; });

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex === 0) ? productCards.length - 1 : currentIndex - 1;
  showProduct(currentIndex);
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex === productCards.length - 1) ? 0 : currentIndex + 1;
  showProduct(currentIndex);
});



// Tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.dataset.tab;
    tabContents.forEach(c => c.classList.remove('active'));
    document.getElementById(tab).classList.add('active');
  });
});

// Open modal on product click
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('click', () => {
    modal.style.display = 'block';
    modalImg.src = card.dataset.img;
    modalTitle.textContent = card.dataset.title;
    modalDescription.textContent = card.dataset.short || card.dataset.benefits;
    modalComposition.textContent = card.dataset.composition;
    modalBenefits.textContent = card.dataset.benefits;

    // Optional: populate thumbnails if multiple images
    thumbnails.innerHTML = `<img src="${card.dataset.img}" alt="thumb">`;
  });
});

// Close modal
closeBtn.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', e => { if(e.target === modal) modal.style.display = 'none'; });

// Thumbnail click
thumbnails.addEventListener('click', e => {
  if(e.target.tagName === 'IMG') modalImg.src = e.target.src;
});

// Tab switching
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.dataset.tab;
    tabContents.forEach(c => c.classList.remove('active'));
    document.getElementById(tab).classList.add('active');
  });
});

// Open modal on product click
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('click', () => {
    modal.style.display = 'block';
    modalTitle.textContent = card.dataset.title;
    modalCategory.textContent = card.dataset.category;
    modalDescription.textContent = card.dataset.description;
    modalComposition.textContent = card.dataset.composition;
    modalBenefits.textContent = card.dataset.benefits;
    modalDosage.textContent = card.dataset.dosage;
    modalStorage.textContent = card.dataset.storage;
    modalPresentation.textContent = card.dataset.presentation;

    // Thumbnails
    const images = JSON.parse(card.dataset.images);
    modalThumbnails.innerHTML = '';
    images.forEach((img, index) => {
      const thumb = document.createElement('img');
      thumb.src = img;
      thumb.alt = card.dataset.title + ' ' + (index+1);
      thumb.addEventListener('click', () => { modalImg.src = img; });
      modalThumbnails.appendChild(thumb);
    });
    modalImg.src = images[0];

    // Reset tabs
    tabBtns.forEach(b => b.classList.remove('active'));
    tabBtns[0].classList.add('active');
    tabContents.forEach(c => c.classList.remove('active'));
    document.getElementById('description').classList.add('active');
  });
});

// Close modal
closeBtn.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', e => { if(e.target === modal) modal.style.display = 'none'; });


const buttons = document.querySelectorAll(".category-btn");

buttons.forEach(btn => {
  btn.addEventListener("click", function(e) {
    e.preventDefault();

    const category = this.getAttribute("data-category");

    products.forEach(product => {
      if (product.getAttribute("data-category") === category) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });

    // Smooth scroll to product section
    document.querySelector(".product-list-section")
      .scrollIntoView({ behavior: "smooth" });
  });
});

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.getAttribute("data-category");

    products.forEach(product => {
      if(product.getAttribute("data-category") === category){
        product.style.display = "block";   // show selected
      } else {
        product.style.display = "none";    // hide others
      }
    });

    // Smooth scroll to products
    document.querySelector(".product-list-section")
      .scrollIntoView({ behavior: "smooth" });
  });
});

function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("show");
}

function toggleMenu() {
  const nav = document.getElementById("navMenu");
  nav.classList.toggle("show");

  if (nav.classList.contains("show")) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }
}

const navMenu = document.getElementById("navMenu");

window.addEventListener("scroll", () => {
  let currentScroll = window.pageYOffset;

  // If menu is open → do NOT hide header
  if (navMenu.classList.contains("show")) {
    return;
  }

  if (currentScroll > lastScroll) {
    header.style.top = "-90px";
  } else {
    header.style.top = "0";
  }

  lastScroll = currentScroll;
});

// Auto-popup WhatsApp after 5 seconds
window.addEventListener("load", () => {
  setTimeout(() => {
    const whatsappBtn = document.getElementById("whatsappButton");
    if(whatsappBtn){
      whatsappBtn.click(); // opens WhatsApp app/web
    }
  }, 5000);
});

// Auto-popup WhatsApp after 5 seconds
window.addEventListener("load", () => {
  setTimeout(() => {
    const whatsappBtn = document.getElementById("whatsappButton");
    if(whatsappBtn){
      whatsappBtn.click(); // opens WhatsApp app/web
    }
  }, 5000);
});


// ================= NAVBAR AUTO CLOSE ON OUTSIDE CLICK =================
document.addEventListener('click', function(e) {
  const navMenu = document.getElementById("navMenu");
  const menuToggle = document.querySelector(".menu-toggle");

  // If nav is open AND click is outside navMenu and menuToggle → close it
  if (navMenu.classList.contains("show") && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
    navMenu.classList.remove("show");
    document.body.style.overflow = "auto"; // restore scrolling
  }
});

function toggleProduct() {
  const product = document.getElementById("productSection");
  const btn = document.getElementById("toggleBtn");

  if (product.classList.contains("show")) {
    product.classList.remove("show");
    btn.innerText = "View All Products";
  } else {
    product.classList.add("show");
    btn.innerText = "View Less";
    product.scrollIntoView({ behavior: "smooth" });
  }
}



const backBtn = document.querySelector('.back-btn');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll && currentScroll > 100) {
    // Scrolling down → hide button
    backBtn.style.opacity = '0';
    backBtn.style.pointerEvents = 'none'; // disable clicks
  } else {
    // Scrolling up → show button
    backBtn.style.opacity = '1';
    backBtn.style.pointerEvents = 'auto';
  }

  lastScroll = currentScroll;
});


const form = document.querySelector('.contact-form');
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    const data = new FormData(form);
    const res = await fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      form.style.display = 'none';
      document.getElementById('formSuccess').style.display = 'block';
    } else {
      alert('Something went wrong. Please try again.');
    }
  });