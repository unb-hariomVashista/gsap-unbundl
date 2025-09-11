/*
  Global header offset helper
  - Measures whichever header exists (AI or Dawn)
  - Exposes --global-header-height
  - Adds body.has-header-spacer when AI header spacer exists
  - Recomputes on resize and in Theme Editor events
*/
(function(){
  function compute(){
    try {
      var aiHeader = document.getElementById('ubHeader');
      var dawnHeader = document.querySelector('.section-header');
      var headerEl = aiHeader || dawnHeader || document.querySelector('header');
      var spacer = document.querySelector('.header-spacer');

      var h = headerEl && headerEl.offsetHeight ? headerEl.offsetHeight : 80;
      document.documentElement.style.setProperty('--global-header-height', h + 'px');
      if (spacer) { document.body.classList.add('has-header-spacer'); } else { document.body.classList.remove('has-header-spacer'); }
    } catch(e) { /* no-op */ }
  }

  document.addEventListener('DOMContentLoaded', compute);
  window.addEventListener('resize', compute);

  // Shopify Theme Editor events
  document.addEventListener('shopify:section:load', compute);
  document.addEventListener('shopify:section:reorder', compute);
  document.addEventListener('shopify:section:select', compute);
  document.addEventListener('shopify:section:deselect', compute);
  document.addEventListener('shopify:block:select', compute);
  document.addEventListener('shopify:block:deselect', compute);
})();

