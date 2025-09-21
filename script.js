// --------------------
// Responsive Menu Toggle (for mobile)
// --------------------
const nav = document.querySelector("nav ul");
const toggleBtn = document.createElement("button");

toggleBtn.innerText = "☰";
toggleBtn.classList.add("menu-toggle");
document.querySelector("header").prepend(toggleBtn);

toggleBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// --------------------
// Contact Form Validation
// --------------------
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      alert("Please fill in all fields before submitting.");
      return;
    }

    if (!validateEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    alert("✅ Thank you, " + name + "! Your message has been sent successfully.");
    form.reset();
  });
}

// Helper function for email validation
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}
