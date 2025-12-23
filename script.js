document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelectorAll("#toggle-dark");

  toggleBtn.forEach(btn => {
    btn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
    });
  });
});
