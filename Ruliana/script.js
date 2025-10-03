// Mobile Menu Toggle
document
  .querySelector(".mobile-menu-btn")
  .addEventListener("click", function () {
    const navLinks = document.querySelector(".nav-links");
    if (navLinks.style.height === "350px") {
      navLinks.style.height = "0";
      document.getElementById('home').style.top = "0";
      document.getElementById('portfolio').style.top = "0";
      document.getElementById('about').style.top = "0";
      document.getElementById('skills').style.top = "0";
      document.getElementById('contact').style.top = "0";
    } else {
      navLinks.style.height = "350px";
      document.getElementById('home').style.top = "350px";
      document.getElementById('portfolio').style.top = "350px";
      document.getElementById('about').style.top = "350px";
      document.getElementById('skills').style.top = "350px";
      document.getElementById('contact').style.top = "350px";
    }
    // navLinks.style.display = 
    // navLinks.style.display === "flex" ? "none" : "flex";
  });

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      // Update active nav link
      document.querySelectorAll(".nav-links a").forEach((link) => {
        link.classList.remove("active");
      });
      this.classList.add("active");
    }
  });
});

// Chat Widget Functionality
const chatToggle = document.getElementById("chat-toggle");
const chatBox = document.getElementById("chat-box");
const chatClose = document.getElementById("chat-close");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");
const chatMessages = document.getElementById("chat-messages");

chatToggle.addEventListener("click", function () {
  chatBox.classList.toggle("active");
});

chatClose.addEventListener("click", function () {
  chatBox.classList.remove("active");
});

function addMessage(text, isReceived) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message");
  messageDiv.classList.add(isReceived ? "received" : "sent");
  messageDiv.textContent = text;
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatSend.addEventListener("click", function () {
  const message = chatInput.value.trim();
  if (message) {
    addMessage(message, false);
    chatInput.value = "";

    // Simulate response after a delay
    setTimeout(() => {
      const responses = [
        "Selamat pagi",
        "",
        "I'd be happy to help with that. What's your timeline?",
        "Great question! Let me think about the best approach.",
      ];
      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];
      addMessage(randomResponse, true);
    }, 1000);
  }
});

chatInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    chatSend.click();
  }
});

// CV Modal Functionality
const downloadCvBtn = document.getElementById("download-cv-btn");
const cvModal = document.getElementById("cv-modal");
const cvModalClose = document.getElementById("cv-modal-close");
const downloadPdf = document.getElementById("download-pdf");
const downloadImage = document.getElementById("download-image");

downloadCvBtn.addEventListener("click", function () {
  cvModal.classList.add("active");
});

cvModalClose.addEventListener("click", function () {
  cvModal.classList.remove("active");
});

downloadPdf.addEventListener("click", function (e) {
  e.preventDefault();
  alert(
    "PDF download would start here. In a real implementation, this would link to your actual CV PDF file."
  );
});

downloadImage.addEventListener("click", function (e) {
  e.preventDefault();
  alert(
    "Image download would start here. In a real implementation, this would link to your actual CV image file."
  );
});

// Close modal when clicking outside
cvModal.addEventListener("click", function (e) {
  if (e.target === cvModal) {
    cvModal.classList.remove("active");
  }
});

// Contact Form Submission
document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for your message! I will get back to you soon.");
    this.reset();
  });

// Animate skill bars when they come into view
const observerOptions = {
  threshold: 0.5,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const skillBars = entry.target.querySelectorAll(".skill-progress");
      skillBars.forEach((bar) => {
        // Reset animation by removing and re-adding the class
        bar.style.animation = "none";
        void bar.offsetWidth; // Trigger reflow
        bar.style.animation = "slideIn 1.5s ease-out forwards";
      });
    }
  });
}, observerOptions);

// Observe the skills section
const skillsSection = document.getElementById("skills");
if (skillsSection) {
  observer.observe(skillsSection);
}

// Number
 const numberElement = document.querySelector('#number');

    // Ambil nilai kunjungan sebelumnya dari LocalStorage
    let visits = localStorage.getItem('visits');

    if (!visits) {
      visits = 0; // kalau belum ada data, mulai dari 0
    } else {
      visits = parseInt(visits, 10);
    }

    // Tambah 1 kunjungan setiap kali halaman dimuat
    visits++;

    // Simpan nilai kunjungan baru ke LocalStorage
    localStorage.setItem('visits', visits);

    // Update tampilan angka di halaman
    numberElement.textContent = visits;