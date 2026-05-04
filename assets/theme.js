/* ============================================================
   ANARKALI LUXE - Theme JS
   Vanilla, lightweight, no dependencies
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Helpers ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const formatMoney = (cents) => {
    const fmt = window.Shopify?.formatMoney;
    if (fmt) return fmt(cents, window.theme?.moneyFormat || '${{amount}}');
    return '₹' + (cents / 100).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  /* ============================================================
     1. STICKY HEADER ON SCROLL
     ============================================================ */
  const header = $('.site-header');
  if (header) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 10);
      lastScroll = y;
    }, { passive: true });
  }

  /* ============================================================
     2. DRAWER (Cart, Menu) + SEARCH
     ============================================================ */
  function openDrawer(drawerId) {
    const drawer = document.getElementById(drawerId);
    const overlay = $('.drawer__overlay');
    if (!drawer) return;
    drawer.classList.add('is-open');
    if (overlay) overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer(drawer) {
    const overlay = $('.drawer__overlay');
    drawer.classList.remove('is-open');
    if (overlay) overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  function closeAllDrawers() {
    $$('.drawer.is-open, .search-drawer.is-open').forEach((d) => closeDrawer(d));
  }

  // Open triggers
  $$('[data-drawer-open]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openDrawer(btn.dataset.drawerOpen);
    });
  });
  // Close triggers
  $$('[data-drawer-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const drawer = btn.closest('.drawer, .search-drawer');
      if (drawer) closeDrawer(drawer);
    });
  });
  // Overlay click
  const overlay = $('.drawer__overlay');
  if (overlay) overlay.addEventListener('click', closeAllDrawers);
  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllDrawers();
  });

  // Search drawer
  $$('[data-search-open]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const drawer = $('#search-drawer');
      if (drawer) {
        drawer.classList.add('is-open');
        if (overlay) overlay.classList.add('is-open');
        setTimeout(() => $('.search-drawer__input')?.focus(), 100);
      }
    });
  });

  /* ============================================================
     3. MOBILE NAV TOGGLES
     ============================================================ */
  $$('.mobile-nav__toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sub = btn.nextElementSibling;
      btn.classList.toggle('is-open');
      if (sub) sub.classList.toggle('is-open');
    });
  });

  /* ============================================================
     4. CAROUSEL NAV
     ============================================================ */
  $$('.carousel').forEach((carousel) => {
    const track = $('.carousel__track', carousel);
    const prev = $('.carousel__nav--prev', carousel);
    const next = $('.carousel__nav--next', carousel);
    if (!track) return;

    const updateNav = () => {
      if (!prev || !next) return;
      prev.toggleAttribute('disabled', track.scrollLeft <= 4);
      next.toggleAttribute(
        'disabled',
        track.scrollLeft + track.clientWidth >= track.scrollWidth - 4
      );
    };
    const scrollAmount = () => {
      const slide = $('.carousel__slide', track);
      return slide ? slide.offsetWidth + parseInt(getComputedStyle(track).gap || 0) : 320;
    };
    if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -scrollAmount() * 2, behavior: 'smooth' }));
    if (next) next.addEventListener('click', () => track.scrollBy({ left: scrollAmount() * 2, behavior: 'smooth' }));
    track.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
    window.addEventListener('resize', updateNav);
  });

  /* ============================================================
     5. ACCORDION
     ============================================================ */
  $$('.accordion').forEach((acc) => {
    const header = $('.accordion__header', acc);
    if (!header) return;
    header.addEventListener('click', () => acc.classList.toggle('is-open'));
  });

  /* ============================================================
     6. SCROLL REVEAL
     ============================================================ */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    $$('.reveal').forEach((el) => io.observe(el));
  } else {
    $$('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  /* ============================================================
     7. PRODUCT GALLERY
     ============================================================ */
  $$('.product-gallery').forEach((gallery) => {
    const thumbs = $$('.product-gallery__thumb', gallery);
    const images = $$('.product-gallery__main-image img', gallery);

    thumbs.forEach((thumb, i) => {
      thumb.addEventListener('click', () => {
        thumbs.forEach((t) => t.classList.remove('is-active'));
        images.forEach((img) => img.classList.remove('is-active'));
        thumb.classList.add('is-active');
        if (images[i]) images[i].classList.add('is-active');
      });
    });

    // Image zoom on click
    $$('.product-gallery__main-image img.is-active', gallery).forEach((img) => {
      img.addEventListener('click', () => openImageZoom(img.src));
    });
    gallery.addEventListener('click', (e) => {
      if (e.target.matches('.product-gallery__main-image img')) {
        openImageZoom(e.target.src);
      }
    });
  });

  function openImageZoom(src) {
    let modal = $('#image-zoom-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'image-zoom-modal';
      modal.className = 'modal';
      modal.innerHTML = `
        <button class="modal__close" aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
        <div class="modal__content" style="max-width:1100px;background:transparent;">
          <img src="" style="width:100%;height:auto;border-radius:4px;" />
        </div>`;
      document.body.appendChild(modal);
      $('.modal__close', modal).addEventListener('click', () => modal.classList.remove('is-open'));
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('is-open'); });
    }
    $('img', modal).src = src;
    modal.classList.add('is-open');
  }

  /* ============================================================
     8. VARIANT SELECTOR
     ============================================================ */
  $$('[data-product-form]').forEach((form) => {
    const productData = JSON.parse($('[data-product-json]', form.parentElement)?.textContent || '{}');
    if (!productData.variants) return;

    const optionGroups = $$('[data-option-index]', form);
    const variantInput = $('[name="id"]', form);
    const priceEl = $('[data-product-price]', form.parentElement);
    const comparePriceEl = $('[data-product-compare-price]', form.parentElement);
    const submitBtn = $('[data-add-to-cart]', form);
    const skuEl = $('[data-product-sku]', form.parentElement);

    function getSelectedOptions() {
      return optionGroups.map((group) => {
        const selected = $('.variant-option.is-active', group);
        return selected ? selected.dataset.value : null;
      });
    }

    function findVariant(opts) {
      return productData.variants.find((v) =>
        v.options.every((opt, i) => opt === opts[i])
      );
    }

    function updateVariant() {
      const opts = getSelectedOptions();
      if (opts.includes(null)) return;
      const variant = findVariant(opts);
      if (!variant) return;

      if (variantInput) variantInput.value = variant.id;
      if (priceEl) priceEl.textContent = formatMoney(variant.price);
      if (comparePriceEl) {
        if (variant.compare_at_price && variant.compare_at_price > variant.price) {
          comparePriceEl.textContent = formatMoney(variant.compare_at_price);
          comparePriceEl.style.display = '';
        } else {
          comparePriceEl.style.display = 'none';
        }
      }
      if (skuEl) skuEl.textContent = variant.sku || '';
      if (submitBtn) {
        if (variant.available) {
          submitBtn.disabled = false;
          submitBtn.textContent = window.theme?.strings?.addToCart || 'Add to Cart';
        } else {
          submitBtn.disabled = true;
          submitBtn.textContent = window.theme?.strings?.soldOut || 'Sold Out';
        }
      }
      // Update URL
      if (window.history.replaceState) {
        const url = new URL(window.location);
        url.searchParams.set('variant', variant.id);
        window.history.replaceState({}, '', url);
      }
      // Update gallery image if variant has unique image
      if (variant.featured_image) {
        const galleryImages = $$('.product-gallery__main-image img');
        const targetIdx = galleryImages.findIndex((img) => img.src.includes(variant.featured_image.id) || img.dataset.imageId == variant.featured_image.id);
        if (targetIdx >= 0) {
          $$('.product-gallery__thumb')[targetIdx]?.click();
        }
      }
    }

    optionGroups.forEach((group) => {
      $$('.variant-option', group).forEach((opt) => {
        opt.addEventListener('click', () => {
          $$('.variant-option', group).forEach((o) => o.classList.remove('is-active'));
          opt.classList.add('is-active');
          updateVariant();
        });
      });
    });
  });

  /* ============================================================
     9. QUANTITY SELECTORS
     ============================================================ */
  $$('.qty-selector').forEach((sel) => {
    const input = $('input', sel);
    if (!input) return;
    const min = parseInt(input.min) || 1;
    const max = parseInt(input.max) || 999;
    $$('button', sel).forEach((btn) => {
      btn.addEventListener('click', () => {
        let v = parseInt(input.value) || 1;
        if (btn.dataset.action === 'decrease' && v > min) v--;
        if (btn.dataset.action === 'increase' && v < max) v++;
        input.value = v;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      });
    });
  });

  /* ============================================================
     10. ADD TO CART (AJAX)
     ============================================================ */
  $$('[data-product-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = $('[data-add-to-cart]', form);
      if (!submitBtn || submitBtn.disabled) return;

      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Adding...';
      submitBtn.disabled = true;

      try {
        const formData = new FormData(form);
        const res = await fetch('/cart/add.js', {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });
        if (!res.ok) throw new Error('Add to cart failed');

        await refreshCart();
        openDrawer('cart-drawer');
        submitBtn.textContent = '✓ Added';
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }, 1500);
      } catch (err) {
        console.error(err);
        submitBtn.textContent = 'Try again';
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }, 1500);
      }
    });
  });

  /* ============================================================
     11. QUICK ADD
     ============================================================ */
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-quick-add]');
    if (!btn) return;
    e.preventDefault();
    const variantId = btn.dataset.quickAdd;
    if (!variantId) return;

    const original = btn.innerHTML;
    btn.innerHTML = 'Adding...';
    btn.disabled = true;

    try {
      const res = await fetch('/cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ items: [{ id: variantId, quantity: 1 }] })
      });
      if (!res.ok) throw new Error();
      await refreshCart();
      openDrawer('cart-drawer');
      btn.innerHTML = '✓ Added';
    } catch (err) {
      btn.innerHTML = 'Error';
    } finally {
      setTimeout(() => {
        btn.innerHTML = original;
        btn.disabled = false;
      }, 1500);
    }
  });

  /* ============================================================
     12. CART REFRESH (AJAX)
     ============================================================ */
  async function refreshCart() {
    try {
      const res = await fetch('/?section_id=cart-drawer');
      if (!res.ok) return;
      const html = await res.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const newDrawer = doc.querySelector('#cart-drawer');
      const oldDrawer = document.querySelector('#cart-drawer');
      if (newDrawer && oldDrawer) {
        oldDrawer.innerHTML = newDrawer.innerHTML;
        // Rebind events for cart drawer
        bindCartEvents();
      }
      // Update cart count
      const cartRes = await fetch('/cart.js');
      if (cartRes.ok) {
        const cart = await cartRes.json();
        $$('[data-cart-count]').forEach((el) => {
          el.textContent = cart.item_count;
          el.style.display = cart.item_count > 0 ? '' : 'none';
        });
      }
    } catch (err) {
      console.error('Cart refresh failed', err);
    }
  }

  function bindCartEvents() {
    // Close button
    $$('#cart-drawer [data-drawer-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeDrawer($('#cart-drawer')));
    });
    // Quantity
    $$('#cart-drawer .cart-line-item__qty').forEach((sel) => {
      const input = $('input', sel);
      const lineKey = input?.dataset.key;
      if (!input || !lineKey) return;
      $$('button', sel).forEach((btn) => {
        btn.addEventListener('click', async () => {
          let v = parseInt(input.value) || 1;
          if (btn.dataset.action === 'decrease') v = Math.max(0, v - 1);
          if (btn.dataset.action === 'increase') v++;
          await updateCartLine(lineKey, v);
        });
      });
    });
    // Remove
    $$('#cart-drawer [data-cart-remove]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await updateCartLine(btn.dataset.cartRemove, 0);
      });
    });
  }

  async function updateCartLine(key, quantity) {
    try {
      const res = await fetch('/cart/change.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ id: key, quantity })
      });
      if (res.ok) await refreshCart();
    } catch (err) {
      console.error(err);
    }
  }

  bindCartEvents();

  /* ============================================================
     13. STICKY MOBILE ATC
     ============================================================ */
  const stickyAtc = $('.sticky-atc');
  if (stickyAtc) {
    const productForm = $('.product-info__buttons');
    if (productForm) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          stickyAtc.classList.toggle('is-enabled', !entry.isIntersecting);
          if (!entry.isIntersecting) {
            stickyAtc.classList.add('is-visible');
            document.body.classList.add('has-sticky-atc');
          } else {
            stickyAtc.classList.remove('is-visible');
            document.body.classList.remove('has-sticky-atc');
          }
        });
      }, { threshold: 0 });
      io.observe(productForm);
    }
  }

  /* ============================================================
     14. WISHLIST (UI - localStorage)
     ============================================================ */
  const WISHLIST_KEY = 'anarkali_wishlist';
  const getWishlist = () => {
    try { return JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]'); }
    catch { return []; }
  };
  const setWishlist = (list) => localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));

  function syncWishlistUI() {
    const list = getWishlist();
    $$('[data-wishlist-toggle]').forEach((btn) => {
      const id = btn.dataset.wishlistToggle;
      btn.classList.toggle('is-active', list.includes(id));
    });
    $$('[data-wishlist-count]').forEach((el) => el.textContent = list.length);
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-wishlist-toggle]');
    if (!btn) return;
    e.preventDefault();
    const id = btn.dataset.wishlistToggle;
    let list = getWishlist();
    if (list.includes(id)) list = list.filter((x) => x !== id);
    else list.push(id);
    setWishlist(list);
    syncWishlistUI();
  });
  syncWishlistUI();

  /* ============================================================
     15. NEWSLETTER FORM
     ============================================================ */
  $$('[data-newsletter]').forEach((form) => {
    form.addEventListener('submit', () => {
      const btn = $('button[type="submit"]', form);
      if (btn) btn.textContent = 'Subscribing...';
    });
  });

  /* ============================================================
     16. COLLECTION FILTER TOGGLE (mobile)
     ============================================================ */
  $$('[data-filter-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sidebar = $('.collection-sidebar');
      if (sidebar) sidebar.classList.toggle('is-open');
    });
  });

  /* ============================================================
     17. SIZE GUIDE MODAL
     ============================================================ */
  $$('[data-size-guide-open]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const modal = $('#size-guide-modal');
      if (modal) modal.classList.add('is-open');
    });
  });
  $$('#size-guide-modal .modal__close, #size-guide-modal').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target === el || e.target.closest('.modal__close')) {
        $('#size-guide-modal')?.classList.remove('is-open');
      }
    });
  });

  /* ============================================================
     18. QUICK VIEW
     ============================================================ */
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-quick-view]');
    if (!btn) return;
    e.preventDefault();
    const handle = btn.dataset.quickView;
    const modal = $('#quick-view-modal');
    if (!modal || !handle) return;
    const body = $('.modal__content-body', modal);
    if (body) body.innerHTML = '<div style="padding:80px;text-align:center;">Loading...</div>';
    modal.classList.add('is-open');
    try {
      const res = await fetch(`/products/${handle}?view=quick`);
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const content = doc.querySelector('.product') || doc.querySelector('main');
      if (content && body) body.innerHTML = content.outerHTML;
    } catch (err) {
      if (body) body.innerHTML = '<div style="padding:80px;text-align:center;">Failed to load.</div>';
    }
  });

})();
