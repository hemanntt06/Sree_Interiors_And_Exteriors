const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#site-links");

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("open", !expanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("open");
  }
});

const enquiryForm = document.querySelector("#enquiry-form");

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!enquiryForm.reportValidity()) return;

  const enquiry = new FormData(enquiryForm);
  const message = [
    "Hello Sree Interiors And Exteriors,",
    "",
    `My name is ${enquiry.get("name")}.`,
    `My phone number is ${enquiry.get("phone")}.`,
    `I am interested in: ${enquiry.get("service")}.`,
    enquiry.get("message") ? `Project details: ${enquiry.get("message")}` : "",
  ].filter(Boolean).join("\n");
  const whatsappUrl = `https://wa.me/919848998648?text=${encodeURIComponent(message)}`;

  window.location.assign(whatsappUrl);
});

const emailDialog = document.querySelector("#email-dialog");
document.querySelector("#email-info").addEventListener("click", () => emailDialog.showModal());
document.querySelector(".dialog-close").addEventListener("click", () => emailDialog.close());
emailDialog.addEventListener("click", (event) => {
  if (event.target === emailDialog) emailDialog.close();
});
