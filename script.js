// Toggle hamburger menu
function toggleMenu() {
  const nav = document.querySelector("nav ul");
  nav.classList.toggle("show");
}

// Filter projects by category
function filterProjects(category) {
    const projects = document.querySelectorAll(".project-card");

    projects.forEach(project => {
        const projectCategory = project.getAttribute("data-category");

        if (category === "all" || projectCategory === category) {
            project.style.display = "flex";
        } else {
            project.style.display = "none";
        }
    });
}

// Lightbox functionality
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const caption = document.getElementById("caption");

document.querySelectorAll(".project-card img").forEach(img => {
  img.addEventListener("click", function () {
    lightbox.style.display = "flex";
    lightboxImg.src = this.src;
    caption.textContent = this.alt;
  });
});

// Close lightbox
document.querySelector(".close").addEventListener("click", function () {
  lightbox.style.display = "none";
});

// Close lightbox when clicking outside image
lightbox.addEventListener("click", function (e) {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

// Select form and fields
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

// Helper function to show error
function showError(input, message) {
  const error = input.nextElementSibling;
  error.textContent = message;
  input.classList.add("invalid");
}

// Helper function to clear error
function clearError(input) {
  const error = input.nextElementSibling;
  error.textContent = "";
  input.classList.remove("invalid");
}

// Validate Name Field
function validateName() {
  const name = nameInput.value.trim();
  if (name === "") {
    showError(nameInput, "Name is required");
    return false;
  } else {
    clearError(nameInput);
    return true;
  }
}

// Validate Email Field
function validateEmail() {
  const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (email === "") {
    showError(emailInput, "Email is required");
    return false;
  } else if (!emailPattern.test(email)) {
    showError(emailInput, "Please enter a valid email address");
    return false;
  } else {
    clearError(emailInput);
    return true;
  }
}

// Validate Message Field
function validateMessage() {
  const message = messageInput.value.trim();

  if (message === "") {
    showError(messageInput, "Message is required");
    return false;
  } else {
    clearError(messageInput);
    return true;
  }
}

// Validate Form Before Submission
form.addEventListener("submit", function(event) {

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isMessageValid) {
        event.preventDefault();
    }

});