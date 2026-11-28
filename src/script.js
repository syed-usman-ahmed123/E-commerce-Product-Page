const menuOpenBtn = document.getElementById('menu-open-btn');
const menuCloseBtn = document.getElementById('menu-close-btn');
const mobileMenuBackdrop = document.getElementById('mobile-menu-backdrop');
const mobileDrawer = document.getElementById('mobile-drawer');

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