/* ==========================================================================
   7. SCROLL REVEAL OBSERVER
   ========================================================================== */
const revealTargets = document.querySelectorAll(
  ".section-header, .about-grid, .project-card, .skill-card, .timeline-item, .contact-grid"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((el) => revealObserver.observe(el));

const TARGET_EMAIL = "communicatewithkk@gmail.com";

// Copy email button
document.getElementById("copyEmailBtn").addEventListener("click", async function () {
  await navigator.clipboard.writeText(TARGET_EMAIL);
  this.textContent = "Copied!";
  setTimeout(() => (this.textContent = "Copy Email"), 2000);
});

// Send email on form submit
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

  window.location.href = `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
  this.reset();
});



/* ==========================================================================
   8. PROJECT FILTERING
   ========================================================================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {

    const selectedFilter = button.dataset.filter;

    // Update active button
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    // Filter project cards
    projectCards.forEach((card) => {
      const category = card.dataset.category;

      if (selectedFilter === "all" || category === selectedFilter) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });

  });
});


