const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  navLinks.classList.toggle("open", !open);
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#lead-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = data.get("name");
  const organisation = data.get("organisation");
  const contact = data.get("contact");
  const interest = data.get("interest");
  const message = data.get("message");
  const subject = encodeURIComponent(`Project enquiry: ${interest}`);
  const body = encodeURIComponent(
    `Name: ${name}\nOrganisation: ${organisation || "Not provided"}\nEmail or phone: ${contact}\nInterest: ${interest}\n\nProject requirement:\n${message}`
  );
  window.location.href = `mailto:talentedsecurity@gmail.com?subject=${subject}&body=${body}`;
});
