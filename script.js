// ===== Navbar menu toggle =====
const menu = document.querySelector('.menu ul');
const toggleBtn = document.createElement('div');
toggleBtn.classList.add('menu-toggle');
toggleBtn.innerHTML = '&#9776;'; // hamburger icon
document.querySelector('.navber').appendChild(toggleBtn);

toggleBtn.addEventListener('click', () => {
  menu.classList.toggle('active');
});

// ===== Smooth scroll =====
document.querySelectorAll('.menu ul li').forEach(li => {
  li.addEventListener('click', () => {
    const section = li.textContent.toLowerCase().replace(/\s+/g, '-');
    const target = document.getElementById(section);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 50,
        behavior: 'smooth'
      });
    }
  });
});

// ===== Button animation =====
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.add('clicked');
    setTimeout(() => btn.classList.remove('clicked'), 300);
  });
});
