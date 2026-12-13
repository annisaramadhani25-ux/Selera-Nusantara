document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const WHATSAPP_NUMBER = '6285846561128';


  function attachFallbackHandler(img) {
    if (!img) return;
    img.addEventListener('error', () => {
      const fallbackSrc = img.getAttribute('data-fallback');
      if (fallbackSrc && img.getAttribute('src') !== fallbackSrc) {
        img.setAttribute('src', fallbackSrc);
      }
    });
  }

  document.querySelectorAll('img[data-fallback]').forEach(attachFallbackHandler);
  attachFallbackHandler(document.getElementById('menuModalImage'));
  attachFallbackHandler(document.getElementById('galleryLightboxImage'));


  const menuDetailsData = {
    'ayam-bakar': {
      title: 'Nasi Box Ayam Bakar',
      category: 'Nasi Box',
      price: 'Rp 25.000 / box',
      image: 'assets/images/menu-ayam-bakar.jpg',
      description:
        'Ayam kampung/negeri pilihan yang dimarinasi dengan bumbu rempah kecap manis khas Nusantara dan dibakar hingga harum berkaramel.',
      contents: [
        'Nasi putih pulen hangat',
        'Ayam bakar bumbu kecap rempah (dada/paha)',
        'Tempe orek manis gurih',
        'Sambal terasi segar & lalapan timun selada',
        'Kerupuk udang, tisu, dan sendok higienis'
      ],
      minOrder: 'Minimal 10 box'
    },
    'rendang': {
      title: 'Nasi Box Rendang',
      category: 'Nasi Box',
      price: 'Rp 32.000 / box',
      image: 'assets/images/menu-rendang.jpg',
      description:
        'Potongan daging sapi empuk yang dimasak perlahan bersama santan segar dan belasan rempah Minang autentik hingga meresap sempurna.',
      contents: [
        'Nasi putih pulen berkualitas',
        'Rendang daging sapi empuk bumbu pekat',
        'Daun singkong rebus & sambal ijo khas Padang',
        'Telur balado atau perkedel kentang',
        'Kerupuk, tisu, dan sendok higienis'
      ],
      minOrder: 'Minimal 10 box'
    },
    'ayam-geprek': {
      title: 'Nasi Box Ayam Geprek',
      category: 'Nasi Box',
      price: 'Rp 22.000 / box',
      image: 'assets/images/menu-ayam-geprek.jpg',
      description:
        'Ayam goreng tepung renyah digeprek dengan sambal bawang pedas gurih yang sangat digemari mahasiswa, karyawan, dan acara komunitas.',
      contents: [
        'Nasi putih pulen porsi pas',
        'Ayam geprek crispy fillet/potong',
        'Sambal bawang (level pedas bisa disesuaikan)',
        'Tahu & tempe goreng renyah + lalapan timun',
        'Sendok & kemasan box food-grade'
      ],
      minOrder: 'Minimal 10 box'
    },
    'ikan-bakar': {
      title: 'Nasi Box Ikan Bakar',
      category: 'Nasi Box',
      price: 'Rp 28.000 / box',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ikan_bakar.jpg?width=800',
      fallbackImage: 'assets/images/menu-ikan-bakar.svg',
      description:
        'Ikan nila/gurame segar dibakar dengan olesan bumbu kuning dan kecap manis, disajikan bersama sambal dabu-dabu atau sambal kecap.',
      contents: [
        'Nasi putih pulen hangat',
        'Ikan bakar bumbu Nusantara segar tanpa bau amis',
        'Tumis kangkung / sayur asem pendamping',
        'Sambal kecap & irisan jeruk nipis',
        'Lalapan segar, kerupuk, tisu, dan sendok'
      ],
      minOrder: 'Minimal 10 box'
    },
    'seafood': {
      title: 'Paket Seafood',
      category: 'Paket Spesial',
      price: 'Rp 38.000 / box',
      image: 'assets/images/menu-seafood.jpg',
      description:
        'Sajian spesial hidangan laut segar berisi udang bakar mentega dan cumi asam manis yang cocok untuk jamuan tamu maupun acara kantor.',
      contents: [
        'Nasi putih atau nasi gurih pandan',
        'Udang panggang saus mentega bawang putih',
        'Cumi goreng tepung / tumis saus asam manis',
        'Capcay sayuran segar & sambal matah Bali',
        'Buah potong segar & kemasan eksklusif'
      ],
      minOrder: 'Minimal 15 box'
    },
    'vegetarian': {
      title: 'Paket Vegetarian',
      category: 'Paket Spesial',
      price: 'Rp 24.000 / box',
      image: 'assets/images/menu-vegetarian.jpg',
      description:
        'Pilihan menu sehat berbasis nabati dengan bumbu tradisional yang lezat, seimbang nutrisinya, dan diolah secara terpisah serta higienis.',
      contents: [
        'Nasi merah organik atau nasi putih',
        'Urap sayur segar dengan kelapa parut berbumbu',
        'Tempe & tahu bacem khas Jawa',
        'Perkedel jagung manis renyah',
        'Sambal tomat segar & potongan buah'
      ],
      minOrder: 'Minimal 10 box'
    },
    'snack-box': {
      title: 'Snack Box',
      category: 'Snack & Minuman',
      price: 'Rp 15.000 / box',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jajan_Pasar_in_Jakarta_edit.JPG?width=800',
      fallbackImage: 'assets/images/menu-snack-box.svg',
      description:
        'Aneka kue tradisional dan jajanan pasar modern yang dibuat segar setiap pagi untuk rapat kantor, seminar kampus, pengajian, atau arisan.',
      contents: [
        '1 Risoles mayo smoke beef / ayam',
        '1 Lemper ayam ketan gurih',
        '1 Kue lapis legit / bolu kukus pandan',
        '1 Pastel sayur renyah',
        'Air mineral gelas / botol mini & tisu'
      ],
      minOrder: 'Minimal 20 box'
    },
    'es-teh': {
      title: 'Es Teh Manis',
      category: 'Snack & Minuman',
      price: 'Rp 5.000 / cup',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/ES_TEH_MANIS.jpg?width=800',
      fallbackImage: 'assets/images/menu-es-teh.svg',
      description:
        'Minuman penyegar klasik dari seduhan daun teh melati pilihan dan gula pasir murni, dikemas rapi dalam cup tersegel higienis.',
      contents: [
        'Seduhan teh melati berkualitas tanpa pemanis buatan',
        'Cup plastik food-grade 16 oz tersegel rapat',
        'Tersedia pilihan dingin (es batu kristal) atau hangat',
        'Dilengkapi sedotan higienis terbungkus'
      ],
      minOrder: 'Minimal 10 cup (atau pelengkap paket)'
    }
  };


  const mainNavbar = document.getElementById('mainNavbar');
  const navbarCollapse = document.getElementById('navbarNav');
  const navLinks = document.querySelectorAll('#navbarNav .nav-link');
  const backToTopBtn = document.getElementById('backToTopBtn');

  function handleScrollEffects() {
    const scrollY = window.scrollY;

    if (mainNavbar) {
      mainNavbar.classList.toggle('navbar-scrolled', scrollY > 40);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('show', scrollY > 360);
    }

    const sections = document.querySelectorAll('section[id], header[id]');
    let currentSectionId = 'beranda';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const targetHref = link.getAttribute('href');
      link.classList.toggle('active', targetHref === `#${currentSectionId}`);
    });
  }

  window.addEventListener('scroll', handleScrollEffects, { passive: true });
  handleScrollEffects();

  if (navbarCollapse && typeof bootstrap !== 'undefined') {
    const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navbarCollapse.classList.contains('show')) {
          bsCollapse.hide();
        }
      });
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  const filterButtons = document.querySelectorAll('.btn-filter');
  const menuItems = document.querySelectorAll('.menu-item');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedFilter = button.getAttribute('data-filter');

      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      menuItems.forEach((item) => {
        const itemCategory = item.getAttribute('data-category');
        const shouldShow = selectedFilter === 'all' || itemCategory === selectedFilter;
        item.classList.toggle('d-none', !shouldShow);
      });
    });
  });


  const menuDetailButtons = document.querySelectorAll('.btn-menu-detail');
  const menuModalEl = document.getElementById('menuDetailModal');

  if (menuModalEl && typeof bootstrap !== 'undefined') {
    const menuModal = new bootstrap.Modal(menuModalEl);
    const modalTitle = document.getElementById('menuModalTitle');
    const modalCategory = document.getElementById('menuModalCategory');
    const modalPrice = document.getElementById('menuModalPrice');
    const modalImage = document.getElementById('menuModalImage');
    const modalDesc = document.getElementById('menuModalDesc');
    const modalContents = document.getElementById('menuModalContents');
    const modalMinOrder = document.getElementById('menuModalMinOrder');
    const modalWaBtn = document.getElementById('menuModalWaBtn');

    menuDetailButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const menuKey = btn.getAttribute('data-menu');
        const data = menuDetailsData[menuKey];
        if (!data) return;

        modalTitle.textContent = data.title;
        modalCategory.textContent = data.category;
        modalPrice.textContent = data.price;
        modalImage.src = data.image;
        modalImage.alt = data.title;
        if (data.fallbackImage) {
          modalImage.setAttribute('data-fallback', data.fallbackImage);
        } else {
          modalImage.removeAttribute('data-fallback');
        }
        modalDesc.textContent = data.description;
        modalMinOrder.textContent = data.minOrder;

        modalContents.innerHTML = '';
        data.contents.forEach((point) => {
          const li = document.createElement('li');
          li.className = 'mb-1';
          li.innerHTML = `<i class="bi bi-check-circle-fill text-primary-brand me-2"></i>${point}`;
          modalContents.appendChild(li);
        });

        const waMessage = encodeURIComponent(
          `Halo Katering Selera Nusantara, saya ingin menanyakan detail dan memesan menu *${data.title}* (${data.price}).`
        );
        modalWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;

        menuModal.show();
      });
    });
  }


  const packageSelectButtons = document.querySelectorAll('.btn-select-package');
  const packageSelectInput = document.getElementById('packageChoice');
  const contactSection = document.getElementById('kontak');

  packageSelectButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedPackage = btn.getAttribute('data-package');
      if (packageSelectInput && selectedPackage) {
        packageSelectInput.value = selectedPackage;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  const galleryItems = document.querySelectorAll('.gallery-item');
  const galleryModalEl = document.getElementById('galleryLightboxModal');

  if (galleryModalEl && typeof bootstrap !== 'undefined') {
    const galleryModal = new bootstrap.Modal(galleryModalEl);
    const lightboxImage = document.getElementById('galleryLightboxImage');
    const lightboxTitle = document.getElementById('galleryLightboxTitle');
    const lightboxDesc = document.getElementById('galleryLightboxDesc');

    galleryItems.forEach((item) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.getAttribute('data-title') || img.alt;
        const desc = item.getAttribute('data-desc') || '';

        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;
        const imgFallback = img.getAttribute('data-fallback');
        if (imgFallback) {
          lightboxImage.setAttribute('data-fallback', imgFallback);
        } else {
          lightboxImage.removeAttribute('data-fallback');
        }
        lightboxTitle.textContent = title;
        lightboxDesc.textContent = desc;

        galleryModal.show();
      });
    });
  }


  const contactForm = document.getElementById('contactOrderForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        event.stopPropagation();
        contactForm.classList.add('was-validated');
        return;
      }

      const name = document.getElementById('customerName').value.trim();
      const phone = document.getElementById('customerPhone').value.trim();
      const packageChoice = document.getElementById('packageChoice').value;
      const portionCount = document.getElementById('portionCount').value.trim();
      const eventDate = document.getElementById('eventDate').value;
      const notes = document.getElementById('customerMessage').value.trim();

      const formattedMessage = [
        'Halo *Katering Selera Nusantara*, saya ingin berkonsultasi / memesan katering:',
        `- *Nama:* ${name}`,
        `- *No. WhatsApp:* ${phone}`,
        `- *Pilihan Layanan:* ${packageChoice}`,
        `- *Perkiraan Porsi:* ${portionCount || '-'} porsi`,
        `- *Tanggal Acara:* ${eventDate || 'Menyusul'}`,
        `- *Catatan:* ${notes}`
      ].join('\n');

      if (formFeedback) {
        formFeedback.classList.remove('d-none');
      }

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedMessage)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      contactForm.classList.remove('was-validated');
      contactForm.reset();
    });
  }


  const revealElements = document.querySelectorAll('.reveal-up');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
});