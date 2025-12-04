const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});


// === Slider Functionality ===
const slides = document.querySelectorAll('.slide');
let index = 0;
let autoSlide;
let isPaused = false;

function showSlide(i) {
  slides.forEach(s => s.classList.remove('active', 'prev'));
  slides[i].classList.add('active');
  const prev = (i - 1 + slides.length) % slides.length;
  slides[prev].classList.add('prev');
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

function startAuto() {
  autoSlide = setInterval(nextSlide, 5000);
}

function stopAuto() {
  clearInterval(autoSlide);
}

// Next / Prev buttons
document.getElementById('next').onclick = () => {
  stopAuto();
  nextSlide();
  startAuto();
};

document.getElementById('prev').onclick = () => {
  stopAuto();
  prevSlide();
  startAuto();
};

startAuto();
showSlide(index); // Initial display

// === Show Review Form ===
const showFormBtn = document.getElementById('show-form');
const reviewFormSection = document.getElementById('submit-review');

showFormBtn.addEventListener('click', () => {
  reviewFormSection.style.display = 'block';
  reviewFormSection.scrollIntoView({ behavior: 'smooth' });
});

// === Handle Review Form Submission ===
const form = document.getElementById('review-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert("Thank you! Your review has been submitted.");
  form.reset();
  reviewFormSection.scrollIntoView({ behavior: 'smooth' });
});

// === Fade-in Animation for Soap Cards ===
window.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll(".soap-card");
  cards.forEach((card, i) => {
    setTimeout(() => {
      card.classList.add("show");
    }, i * 150); // stagger effect
  });
});

// === Horizontal Scroll for Results Section ===
const resultsContainer = document.getElementById('results-container');
const leftBtn = document.getElementById('results-left');
const rightBtn = document.getElementById('results-right');

leftBtn.addEventListener('click', () => {
  resultsContainer.scrollBy({ left: -320, behavior: 'smooth' });
});

rightBtn.addEventListener('click', () => {
  resultsContainer.scrollBy({ left: 320, behavior: 'smooth' });
});
document.addEventListener("DOMContentLoaded", () => {
  const productCards = document.querySelectorAll(".product-card");

  productCards.forEach((card) => {
    const qtyInput = card.querySelector(".qty-input");
    const minusBtn = card.querySelector(".qty-btn:first-child");
    const plusBtn = card.querySelector(".qty-btn:last-child");

    minusBtn.addEventListener("click", () => {
      let qty = parseInt(qtyInput.value) || 1;
      qtyInput.value = Math.max(qty - 1, 1);
    });

    plusBtn.addEventListener("click", () => {
      let qty = parseInt(qtyInput.value) || 1;
      qtyInput.value = qty + 1;
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const productCards = document.querySelectorAll(".product-card");

  productCards.forEach((card) => {
    const qtyInput = card.querySelector(".qty-input");
    const minusBtn = card.querySelector(".qty-btn:first-child");
    const plusBtn = card.querySelector(".qty-btn:last-child");

    minusBtn.addEventListener("click", () => {
      let qty = parseInt(qtyInput.value) || 1;
      qtyInput.value = Math.max(qty - 1, 1);
    });

    plusBtn.addEventListener("click", () => {
      let qty = parseInt(qtyInput.value) || 1;
      qtyInput.value = qty + 1;
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const cartList = document.getElementById("cart-list");
  const totalDisplay = document.querySelector(".total-price");

  let cart = JSON.parse(localStorage.getItem("mallikaCart")) || [];

  function renderCart() {
    cartList.innerHTML = "";

    cart.forEach((item, index) => {
      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";
      cartItem.innerHTML = `
        <img src="${item.img}" alt="${item.name}" />
        <div class="item-details">
          <h3>${item.name}</h3>
          <p class="price">$${item.price}</p>
          <div class="quantity-selector">
            <button class="qty-btn">−</button>
            <input type="text" value="${item.qty}" class="qty-input" />
            <button class="qty-btn">+</button>
          </div>
        </div>
      `;
      cartList.appendChild(cartItem);
    });

    attachQuantityListeners();
    updateTotal();
  }

  function attachQuantityListeners() {
    const cartItems = document.querySelectorAll(".cart-item");

    cartItems.forEach((item, index) => {
      const qtyInput = item.querySelector(".qty-input");
      const minusBtn = item.querySelector(".qty-btn:first-child");
      const plusBtn = item.querySelector(".qty-btn:last-child");

      minusBtn.addEventListener("click", () => {
        let qty = parseInt(qtyInput.value) || 1;
        qty = Math.max(qty - 1, 1);
        qtyInput.value = qty;
        cart[index].qty = qty;
        localStorage.setItem("mallikaCart", JSON.stringify(cart));
        updateTotal();
      });

      plusBtn.addEventListener("click", () => {
        let qty = parseInt(qtyInput.value) || 1;
        qtyInput.value = qty + 1;
        cart[index].qty = qty + 1;
        localStorage.setItem("mallikaCart", JSON.stringify(cart));
        updateTotal();
      });

      qtyInput.addEventListener("input", () => {
        let value = parseInt(qtyInput.value);
        if (isNaN(value) || value < 1) {
          qtyInput.value = 1;
          value = 1;
        }
        cart[index].qty = value;
        localStorage.setItem("mallikaCart", JSON.stringify(cart));
        updateTotal();
      });
    });
  }

  function updateTotal() {
    let total = 0;
    cart.forEach((item) => {
      total += item.qty * item.price;
    });
    totalDisplay.textContent = `$${total.toFixed(2)}`;
  }

  renderCart();
});
document.addEventListener("DOMContentLoaded", () => {
  const cartList = document.getElementById("cart-list");
  const totalDisplay = document.querySelector(".total-price");

  let cart = JSON.parse(localStorage.getItem("mallikaCart")) || [];

  function renderCart() {
    cartList.innerHTML = "";

    cart.forEach((item, index) => {
      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";
      cartItem.innerHTML = `
        <img src="${item.img}" alt="${item.name}" />
        <div class="item-details">
          <h3>${item.name}</h3>
          <p class="price">$${item.price}</p>
          <div class="quantity-selector">
            <button class="qty-btn">−</button>
            <input type="text" value="${item.qty}" class="qty-input" />
            <button class="qty-btn">+</button>
          </div>
        </div>
      `;
      cartList.appendChild(cartItem);
    });

    attachQuantityListeners();
    updateTotal();
  }

  function attachQuantityListeners() {
    const cartItems = document.querySelectorAll(".cart-item");

    cartItems.forEach((item, index) => {
      const qtyInput = item.querySelector(".qty-input");
      const minusBtn = item.querySelector(".qty-btn:first-child");
      const plusBtn = item.querySelector(".qty-btn:last-child");

      minusBtn.addEventListener("click", () => {
        let qty = parseInt(qtyInput.value) || 1;
        qty = Math.max(qty - 1, 1);
        qtyInput.value = qty;
        cart[index].qty = qty;
        localStorage.setItem("mallikaCart", JSON.stringify(cart));
        updateTotal();
      });

      plusBtn.addEventListener("click", () => {
        let qty = parseInt(qtyInput.value) || 1;
        qtyInput.value = qty + 1;
        cart[index].qty = qty + 1;
        localStorage.setItem("mallikaCart", JSON.stringify(cart));
        updateTotal();
      });

      qtyInput.addEventListener("input", () => {
        let value = parseInt(qtyInput.value);
        if (isNaN(value) || value < 1) {
          qtyInput.value = 1;
          value = 1;
        }
        cart[index].qty = value;
        localStorage.setItem("mallikaCart", JSON.stringify(cart));
        updateTotal();
      });
    });
  }

  function updateTotal() {
    let total = 0;
    cart.forEach((item) => {
      total += item.qty * item.price;
    });
    totalDisplay.textContent = `$${total.toFixed(2)}`;
  }

  renderCart();
});

  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
      const active = document.querySelector(".faq-question.active");
      if (active && active !== question) {
        active.classList.remove("active");
        active.nextElementSibling.style.maxHeight = null;
        active.nextElementSibling.style.padding = "0 20px";
      }

      question.classList.toggle("active");
      const answer = question.nextElementSibling;
      if (question.classList.contains("active")) {
        answer.style.maxHeight = answer.scrollHeight + "px";
        answer.style.padding = "15px 20px";
      } else {
        answer.style.maxHeight = null;
        answer.style.padding = "0 20px";
      }
    });
  });

