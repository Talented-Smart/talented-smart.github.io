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
  if (data.get("website")) return;

  const name = data.get("name");
  const organisation = data.get("organisation");
  const contact = data.get("contact");
  const country = data.get("country");
  const location = data.get("location");
  const interest = data.get("interest");
  const timeline = data.get("timeline");
  const message = data.get("message");
  const subject = encodeURIComponent(`Project enquiry: ${interest}`);
  const body = encodeURIComponent(
    `Name: ${name}\nOrganisation: ${organisation || "Not provided"}\nEmail or phone: ${contact}\nCountry or market: ${country}\nProject location: ${location}\nInterest: ${interest}\nTimeline: ${timeline}\n\nProject requirement:\n${message}`
  );
  const status = document.querySelector("#form-status");
  if (status) {
    status.textContent = "Your enquiry is ready. We will open your email application so you can send it.";
  }
  window.location.href = `mailto:talentedsecurity@gmail.com?subject=${subject}&body=${body}`;
});
