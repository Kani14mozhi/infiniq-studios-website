(function () {
  function fitPageHeight() {
    var wrapper = document.querySelector(
      '.sevices, .case-studies, .services, .blogs, .home-page'
    );
    var footer = document.querySelector('.footer');
    if (!wrapper || !footer) return;
    var bottom = footer.offsetTop + footer.offsetHeight;
    wrapper.style.height = bottom + 'px';
  }
  window.addEventListener('load', fitPageHeight);
  window.addEventListener('resize', fitPageHeight);
})();