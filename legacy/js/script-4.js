document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.project-workflow-btn').forEach(function (btn) {
    btn.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      const target = btn.getAttribute('data-workflow-target');

      if (target === 'cv') {
        const detailBtn = document.querySelector('.cv-case-modal .cv-case-flow');
        const modal = document.getElementById('cv-case-modal');

        if (modal && detailBtn) {
          modal.classList.add('is-open');
          modal.setAttribute('aria-hidden', 'false');
          document.body.classList.add('modal-open');
          setTimeout(function () {
            detailBtn.scrollIntoView({ behavior:'smooth', block:'center' });
          }, 120);
        }
      }
    });
  });
});