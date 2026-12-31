const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.getElementById("site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    menuItems.forEach((item) => {
      const show = filter === "all" || item.dataset.category === filter;
      item.hidden = !show;
    });
  });
});

const checkoutForm = document.getElementById("checkout-form");
const formMessage = document.getElementById("form-message");

if (checkoutForm) {
  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = checkoutForm.querySelectorAll("input[required], select[required]");
    let allValid = true;

    fields.forEach((field) => {
      const wrapper = field.closest(".field");
      const valid = field.checkValidity() && field.value.trim() !== "";
      wrapper.classList.toggle("invalid", !valid);
      if (!valid) allValid = false;
    });

    if (allValid) {
      formMessage.textContent = "Thank you! Your order has been placed.";
      formMessage.className = "form-message success";
      checkoutForm.reset();
    } else {
      formMessage.textContent = "Please fill in all required fields with valid information.";
      formMessage.className = "form-message error";
    }
  });
}
