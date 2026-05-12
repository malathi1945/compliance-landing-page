const menuBtn = document.getElementById('menuBtn');
const closeBtn = document.getElementById('closeBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

// Toggle the mobile sidebar and overlay state
function toggleSidebar(open) {
  sidebar.classList.toggle('active', open);
  overlay.classList.toggle('active', open);
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

menuBtn.addEventListener('click', () => {
  toggleSidebar(true);
});

closeBtn.addEventListener('click', () => {
  toggleSidebar(false);
});

overlay.addEventListener('click', () => {
  toggleSidebar(false);
});