//================== NAVBAR FIXED =======================//
window.onscroll = function (){
    const header = document.querySelector('header');
    const fixedNav = header.offsetTop;

    if (window.pageYOffset > fixedNav ){
        header.classList.add('navbar-fixed');
    }else{
        header.classList.remove('navbar-fixed');
    }
};

//===================== MENU HAMBURGER ====================//
const  hamburger = document.querySelector('#hamburger');
const  navMenu = document.querySelector('#nav-menu');

hamburger.addEventListener('click', function (){
    hamburger.classList.toggle('hamburger-active');
    navMenu.classList.toggle('hidden');
})
const faders = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
  faders.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
});



// ============= BAGIAN SKILL DAN EDUKASI =======================//
const btnExperience = document.getElementById("btn-experience");
const btnEducation = document.getElementById("btn-education");

const contentExperience = document.getElementById("content-experience");
const contentEducation = document.getElementById("content-education");

btnExperience.addEventListener("click", () => {
  contentExperience.classList.remove("hidden");
  contentEducation.classList.add("hidden");

  btnExperience.classList.add("bg-primary", "text-white");
  btnEducation.classList.remove("bg-primary", "text-white");
  btnEducation.classList.add("text-slate-400");
});

btnEducation.addEventListener("click", () => {
  contentEducation.classList.remove("hidden");
  contentExperience.classList.add("hidden");

  btnEducation.classList.add("bg-primary", "text-white");
  btnExperience.classList.remove("bg-primary", "text-white");
  btnExperience.classList.add("text-slate-400");
});

const cards = document.querySelectorAll('.skill-card-animate');

  
  const toggleBtn = document.getElementById('toggleSkills');
  const extraSkills = document.getElementById('extra-skills');
  const allCards = document.querySelectorAll('.skill-card-animate');

  // ================ reveal main skills on scroll =======================//
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.remove('opacity-0', 'translate-y-10');
          entry.target.classList.add('opacity-100', 'translate-y-0', 'transition-all', 'duration-700');
        }, index * 120);
      }
    });
  }, { threshold: 0.2 });

  allCards.forEach(card => observer.observe(card));

  // toggle extra skills
  toggleBtn.addEventListener('click', () => {
    if (extraSkills.classList.contains('hidden')) {
      extraSkills.classList.remove('hidden');
      toggleBtn.innerText = "See Less";
    } else {
      extraSkills.classList.add('hidden');
      toggleBtn.innerText = "See More";
    }
  });

  
  /* ============== INI BAGIAN CERTIFICATE ===================== */
  
  const toggleBtnCer = document.getElementById('toggleCertificates');
  const extraCertificates = document.getElementById('extraCertificates');

  toggleBtnCer.addEventListener('click', () => {
    if (extraCertificates.classList.contains('hidden')) {
      extraCertificates.classList.remove('hidden');
      toggleBtnCer.innerText = "See Less";

      const cards = extraCertificates.querySelectorAll('.cert-card');
      cards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.remove('opacity-0', 'translate-y-10');
          card.classList.add('opacity-100', 'translate-y-0', 'transition-all', 'duration-700');
        }, index * 120);
      });

    } else {
      extraCertificates.classList.add('hidden');
      toggleBtnCer.innerText = "See More";
    }
  });

  const modal = document.getElementById('certificateModal');
  const modalContent = document.getElementById('modalContent');
  const closeModal = document.getElementById('closeModal');

  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalImage = document.getElementById('modalImage');

  document.querySelectorAll('.openModal').forEach(button => {
    button.addEventListener('click', () => {
      modalTitle.innerText = button.dataset.title;
      modalDescription.innerText = button.dataset.description;
      modalImage.src = button.dataset.image;

      modal.classList.remove('opacity-0', 'pointer-events-none');
      modalContent.classList.remove('scale-95');
      modalContent.classList.add('scale-100');
    });
  });

  closeModal.addEventListener('click', () => {
    modal.classList.add('opacity-0', 'pointer-events-none');
    modalContent.classList.add('scale-95');
  });

  // Close when clicking outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('opacity-0', 'pointer-events-none');
      modalContent.classList.add('scale-95');
    }
  });


  // TYPING LIVE
  const textElement = document.querySelector(".typing-text");
  const phrases = ["Web Developer", "Web Designer", "Frontend Dev", "Backend Dev", "IT Consultant", "Fotographer Freelance"];
  let i = 0, j = 0, current = "", isDeleting = false;

  function type() {
    current = phrases[i];
    textElement.textContent = isDeleting ? current.substring(0, j--) : current.substring(0, j++);
    
    if (!isDeleting && j === current.length + 1) { isDeleting = true; setTimeout(type, 2000); }
    else if (isDeleting && j === 0) { isDeleting = false; i = (i + 1) % phrases.length; setTimeout(type, 500); }
    else { setTimeout(type, isDeleting ? 50 : 150); }
  }
  type();
  

  const canvas = document.getElementById('cursor-trail');
  const ctx = canvas.getContext('2d');
  const dot = document.querySelector('.cursor-dot');

  let animationFrame;
  let dots = []; // Array untuk nampung partikel jejak

  // Setting ukuran canvas sesuai layar
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas(); // Jalankan sekali saat load

  // Logika pergerakan partikel (jejak)
  class TrailDot {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.size = 5; // Ukuran awal jejak
      this.life = 1; // "Nyawa" partikel (1 = 100%)
      this.decay = 0.05; // Seberapa cepat jejak hilang (meteor tail)
    }

    update() {
      // Mengecilkan ukuran dan mengurangi nyawa
      this.size = 5 * this.life;
      this.life -= this.decay;
    }

    draw() {
      if (this.life <= 0) return;
      
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      
      // Warna jejak (Violet transparan, makin hilang makin transparan)
      ctx.fillStyle = `rgba(167, 139, 250, ${this.life * 0.5})`; // Violet-400
      ctx.fill();
    }
  }

  // Update posisi kursor dot (kepala) dan bikin partikel jejak baru
  window.addEventListener('mousemove', (e) => {
    // 1. Update kepala kursor
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;

    // 2. Tambah partikel baru di posisi mouse saat ini
    dots.push(new TrailDot(e.clientX, e.clientY));
  });

  // Loop utama untuk ngerender animasi
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Hapus canvas lama

    // Gambar dan update setiap partikel jejak
    dots.forEach((dotInstance, index) => {
      dotInstance.update();
      dotInstance.draw();
      
      // Hapus partikel yang sudah mati
      if (dotInstance.life <= 0) {
        dots.splice(index, 1);
      }
    });

    animationFrame = requestAnimationFrame(animate);
  }

  animate();


  // Disable Klik Kanan
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  // Disable Shortcut Keyboard (F12, Ctrl+Shift+I, Ctrl+U, dll)
  document.onkeydown = function(e) {
    if (e.keyCode == 123) { return false; } // F12
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) { return false; } // Inspect
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) { return false; } // Console
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) { return false; } // View Source
  };

  // SWEEAT ALERT 
  function warningMessage() {
    Swal.fire({
      icon: 'warning',
      title: 'Akses Dibatasi!',
      text: 'wkwkwkwwk, malu aku kalo kodenya ga rapih.',
      confirmButtonColor: '#8b5cf6', // Warna violet biar match sama tema kamu
      footer: '<span style="color: #a78bfa;">Addy Muhamad © 2026</span>'
    });
  }

  // 1. Disable Klik Kanan + Pesan
  document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    warningMessage();
  }, false);

  // 2. Disable Shortcut F12 & Inspect Element + Pesan
  document.onkeydown = function(e) {
    // F12, Ctrl+Shift+I (Inspect), Ctrl+Shift+J (Console), Ctrl+U (View Source)
    if (
      e.keyCode == 123 || 
      (e.ctrlKey && e.shiftKey && (e.keyCode == 'I'.charCodeAt(0) || e.keyCode == 'J'.charCodeAt(0))) || 
      (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0))
    ) {
      warningMessage();
      return false;
    }
  };
