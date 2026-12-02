const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const name = formData.get("name").toString().trim();
  const service = formData.get("service").toString();
  const message = formData.get("message").toString().trim();
  const inquiry = [
    `Hello Smiley Technologies, my name is ${name}.`,
    `I'm interested in: ${service}.`,
    message ? `Here's a little more about it: ${message}` : "",
  ].filter(Boolean).join("\n");

  window.open(`https://wa.me/260977471704?text=${encodeURIComponent(inquiry)}`, "_blank", "noopener,noreferrer");
});
