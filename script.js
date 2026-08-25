/**
 * Dhritiraj Nath — Portfolio JS
 * Features:
 * - Mobile Navigation Menu Toggle & Auto-close
 * - Scroll Reveal with Responsive Thresholds
 * - Dynamic Role Typing
 * - Architecture Flow Accordions
 * - Live GitHub Activity Fetcher
 * - Ambient Cursor / Touch Spotlight
 */

(function () {
  'use strict';

  // 1. Mobile Menu Toggle & Navigation Handling
  function initMobileNav() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('main-nav');
    const backdrop = document.getElementById('nav-backdrop');
    const navLinks = document.querySelectorAll('.nav-link, .nav-resume-btn');

    if (!menuBtn || !navMenu) return;

    function openMenu() {
      menuBtn.classList.add('active');
      navMenu.classList.add('active');
      if (backdrop) backdrop.classList.add('active');
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');
    }

    function closeMenu() {
      menuBtn.classList.remove('active');
      navMenu.classList.remove('active');
      if (backdrop) backdrop.classList.remove('active');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    }

    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.contains('active');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (backdrop) {
      backdrop.addEventListener('click', closeMenu);
    }

    // Close when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          closeMenu();
        }
      });
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMenu();
      }
    });

    // Close if resized to desktop width
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
        closeMenu();
      }
    }, { passive: true });
  }

  // 2. Scroll Reveal
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    const threshold = window.innerWidth <= 768 ? 0.04 : 0.08;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold });

    els.forEach(el => observer.observe(el));
  }

  // 3. Sliding / Typewriter effect for "Cloud & DevOps Engineer"
  function initSlidingRole() {
    const roleEl = document.getElementById('sliding-role');
    if (!roleEl) return;

    const roles = [
      'Cloud & DevOps Engineer',
      'Kubernetes & GitOps',
      'CI/CD Pipelines',
      'Infrastructure as Code'
    ];

    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function type() {
      const currentRole = roles[roleIdx];
      
      if (isDeleting) {
        roleEl.textContent = currentRole.substring(0, charIdx - 1);
        charIdx--;
        typingSpeed = 35;
      } else {
        roleEl.textContent = currentRole.substring(0, charIdx + 1);
        charIdx++;
        typingSpeed = 75;
      }

      if (!isDeleting && charIdx === currentRole.length) {
        typingSpeed = 2200;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        typingSpeed = 400;
      }

      setTimeout(type, typingSpeed);
    }

    setTimeout(type, 600);
  }

  // 4. Architecture Diagrams Expand/Collapse
  function initArchitectureToggles() {
    const buttons = document.querySelectorAll('.arch-toggle-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const diagram = btn.nextElementSibling;
        if (!diagram) return;

        const isOpen = diagram.classList.contains('open');
        if (isOpen) {
          diagram.classList.remove('open');
          btn.classList.remove('active');
        } else {
          diagram.classList.add('open');
          btn.classList.add('active');
        }
      });
    });
  }

  // 5. Live GitHub Activity Fetcher
  async function fetchGitHubActivity() {
    const textEl = document.getElementById('gh-activity-text');
    if (!textEl) return;

    try {
      const res = await fetch('https://api.github.com/users/dhritiraj-nath/events/public');
      if (!res.ok) throw new Error('API limit reached');
      const events = await res.json();
      
      const pushEvent = events.find(e => e.type === 'PushEvent');
      if (pushEvent && pushEvent.payload && pushEvent.payload.commits && pushEvent.payload.commits.length > 0) {
        const repoName = pushEvent.repo.name.replace('dhritiraj-nath/', '');
        const commitMsg = pushEvent.payload.commits[0].message.split('\n')[0];
        const timeAgo = formatTimeAgo(new Date(pushEvent.created_at));
        textEl.textContent = `Latest push: "${commitMsg}" on ${repoName} (${timeAgo})`;
      } else {
        textEl.textContent = `Active on GitHub · 3+ open-source cloud repos`;
      }
    } catch (e) {
      textEl.textContent = `Active on GitHub: @dhritiraj-nath`;
    }
  }

  function formatTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    const intervals = [
      { label: 'd ago', seconds: 86400 },
      { label: 'h ago', seconds: 3600 },
      { label: 'm ago', seconds: 60 }
    ];
    for (const interval of intervals) {
      const count = Math.floor(seconds / interval.seconds);
      if (count >= 1) return `${count}${interval.label}`;
    }
    return 'just now';
  }

  // 6. Ambient Cursor Spotlight Movement (Mouse & Touch compatible)
  function initCursorSpotlight() {
    const spotlight = document.getElementById('cursor-spotlight');
    if (!spotlight) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let hasMoved = false;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      hasMoved = true;
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        mouseX = e.touches[0].clientX;
        mouseY = e.touches[0].clientY;
        hasMoved = true;
      }
    }, { passive: true });

    function animateSpotlight() {
      if (hasMoved) {
        currentX += (mouseX - currentX) * 0.15;
        currentY += (mouseY - currentY) * 0.15;

        document.documentElement.style.setProperty('--cursor-x', `${currentX}px`);
        document.documentElement.style.setProperty('--cursor-y', `${currentY}px`);
      }
      requestAnimationFrame(animateSpotlight);
    }

    animateSpotlight();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initReveal();
    initSlidingRole();
    initArchitectureToggles();
    fetchGitHubActivity();
    initCursorSpotlight();
  });
})();
