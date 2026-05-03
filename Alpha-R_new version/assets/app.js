// Shared app helper for active navigation.
const bodyPage = document.body.dataset.page;
if (bodyPage) {
  document.querySelectorAll('.menu a').forEach(link => {
    if (link.dataset.page === bodyPage) {
      link.classList.add('active');
    }
  });
}
