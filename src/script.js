// Mobile menu drawer 
const menuOpenBtn = document.getElementById('menu-open-btn');
const menuCloseBtn = document.getElementById('menu-close-btn');
const mobileMenuBackdrop = document.getElementById('mobile-menu-backdrop');
const mobileDrawer = document.getElementById('mobile-drawer');
// Quantity increment/decrement
const qtyMinusBtn = document.getElementById('qty-minus-btn');
const qtyPlusBtn = document.getElementById('qty-plus-btn');
const qtyValue = document.getElementById('qty-value');
// cart 
const addToCartBtn = document.getElementById('add-to-cart-btn');
const cartBadge = document.getElementById('cart-badge');
// cart dropdown
const cartToggleBtn = document.getElementById('cart-toggle-btn');
const cartDropdown = document.getElementById('cart-dropdown');
// cart content
const cartContent = document.getElementById('cart-content');
const UNIT_PRICE = 125;


// navbar drawer functionality
function openMobileMenu() {
  mobileMenuBackdrop.classList.remove('opacity-0', 'pointer-events-none');
  mobileMenuBackdrop.classList.add('opacity-100');
  mobileDrawer.classList.remove('-translate-x-full');
  mobileDrawer.classList.add('translate-x-0');
}

function closeMobileMenu() {
  mobileDrawer.classList.remove('translate-x-0');
  mobileDrawer.classList.add('-translate-x-full');
  mobileMenuBackdrop.classList.remove('opacity-100');
  mobileMenuBackdrop.classList.add('opacity-0', 'pointer-events-none');
}

menuOpenBtn.addEventListener('click', openMobileMenu);
menuCloseBtn.addEventListener('click', closeMobileMenu);

mobileMenuBackdrop.addEventListener('click', (e) => {
  if (e.target === mobileMenuBackdrop) {
    closeMobileMenu();
  }
});


// quantity increment/decrement functionality

let quantity = 0;

// 3. UI update function: 
function updateQuantityUI() {
  qtyValue.textContent = quantity;
}


qtyPlusBtn.addEventListener('click', () => {
  quantity = quantity + 1; 
  updateQuantityUI();
});


qtyMinusBtn.addEventListener('click', () => {
  if (quantity > 0) { 
    quantity = quantity - 1; 
    updateQuantityUI();
  }
});


// Add to cart functionality
let cartQuantity = 0;

function updateCartBadge() {
  if (cartQuantity > 0) {
    cartBadge.textContent = cartQuantity;
    cartBadge.classList.remove('hidden');
  } else {
    cartBadge.textContent = 0;
    cartBadge.classList.add('hidden');
  }
}

// Add to Cart button click logic
addToCartBtn.addEventListener('click', () => {
  if (quantity === 0) return;

  cartQuantity += quantity;
  quantity = 0;
  updateQuantityUI();
  updateCartBadge();
  renderCartUI(); // <- Naya addition
});



// cart toggel
cartToggleBtn.addEventListener('click', () => {
  cartDropdown.classList.toggle('hidden');
});


// Cart dropdown content rendering logic
function renderCartUI() {
  if (cartQuantity <= 0) {
    cartContent.innerHTML = `
      <p class="text-center font-bold text-[var(--dark-grayish-blue)]">
        Your cart is empty.
      </p>
    `;
    return;
  }

  const totalPrice = (UNIT_PRICE * cartQuantity).toFixed(2);

  cartContent.innerHTML = `
    <div class="space-y-6">
      <div class="flex items-center justify-between gap-4">
        <img
          src="./images/image-product-1-thumbnail.jpg"
          alt="Fall Limited Edition Sneakers"
          class="h-12 w-12 rounded-md object-cover shrink-0"
        />
        <div class="flex-1 text-[15px] leading-[1.5] text-[var(--dark-grayish-blue)]">
          <p class="truncate">Fall Limited Edition Sneakers</p>
          <p>
            $${UNIT_PRICE.toFixed(2)} x ${cartQuantity}
            <strong class="ml-1 font-bold text-[var(--very-dark-blue)]">$${totalPrice}</strong>
          </p>
        </div>
        <button
          id="cart-delete-btn"
          type="button"
          aria-label="Remove item from cart"
          class="text-[var(--grayish-blue)] hover:text-[var(--very-dark-blue)] cursor-pointer shrink-0"
        >
          <svg width="14" height="16" viewBox="0 0 14 16" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 2.625V1.75C0 1.334.334 1 .75 1h3.5l.294-.584A.741.741 0 0 1 5.213 0h3.571a.75.75 0 0 1 .672.416L9.75 1h3.5c.416 0 .75.334.75.75v.875a.376.376 0 0 1-.375.375H.375A.376.376 0 0 1 0 2.625Zm13 1.75V14.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 1 14.5V4.375C1 4.169 1.169 4 1.375 4h11.25c.206 0 .375.169.375.375ZM4.5 6.5c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Zm3 0c0-.275-.225-.5-.5-.5s-.5.225-.5.5v7c0 .275.225.5.5.5s.5-.225.5-.5v-7Z" fill="currentColor" fill-rule="evenodd"/>
          </svg>
        </button>
      </div>

      <button
        id="checkout-btn"
        type="button"
        class="h-14 w-full rounded-xl bg-[var(--orange)] font-bold text-[var(--very-dark-blue)] hover:opacity-75 transition-opacity cursor-pointer"
      >
        Checkout
      </button>
    </div>
  `;


  // delete button functionality
  const deleteBtn = document.getElementById('cart-delete-btn');
  deleteBtn.addEventListener('click', () => {
    cartQuantity = 0;
    updateCartBadge();
    renderCartUI();
  });
}