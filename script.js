/* ==========================================================
   Naveen Raj — Portfolio | Shared Script
   Mobile menu, active link highlighting, copy-to-clipboard,
   contact form feedback.
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Toast helper ---------- */
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);

  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- Mobile menu toggle ---------- */
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.getElementById('primary-nav');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close the menu when a link is tapped
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close the menu on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.focus();
      }
    });
  }

  /* ---------- Active page link highlighting ---------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-links a').forEach(link => {
    const target = link.getAttribute('href');
    if (target === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  /* ---------- Copy to clipboard ---------- */
  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let success = false;
    try {
      success = document.execCommand('copy');
    } catch (err) {
      success = false;
    }
    document.body.removeChild(textarea);
    return success;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        return fallbackCopy(text);
      }
    }
    return fallbackCopy(text);
  }

  document.querySelectorAll('[data-copy]').forEach(button => {
    if (!button.dataset.label) {
      button.dataset.label = button.textContent.trim();
    }

    button.addEventListener('click', async () => {
      const text = button.dataset.copy;
      const copied = await copyText(text);

      if (copied) {
        showToast(`Copied to clipboard: ${text}`);
        button.textContent = 'Copied!';
      } else {
        showToast('Copy failed. Please select and copy the text manually.');
      }

      clearTimeout(button._resetTimer);
      button._resetTimer = setTimeout(() => {
        button.textContent = button.dataset.label;
      }, 1800);
    });
  });

  /* ---------- Contact form (front-end only) ---------- */
  const contactForm = document.querySelector('[data-contact-form]');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Thanks for reaching out! Connect a form service to start receiving messages.');
      contactForm.reset();
   });
   }
});