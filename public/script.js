document.getElementById("contactForm").addEventListener("submit", async function(e){
    e.preventDefault();

    const name = document.querySelector("input[type='text']").value;
    const email = document.querySelector("input[type='email']").value;
    const message = document.querySelector("textarea").value;

    const response = await fetch("/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, message })
    });

    const data = await response.json();

    if(data.success){
        alert("Message saved successfully 🚀");
        document.getElementById("contactForm").reset();
    }
});
const roles = [
  "MCA Student",
  "Full Stack Developer",
  "Prompt Engineer",
  "Problem Solver"
];

let index = 0;
let charIndex = 0;
let currentRole = "";
let isDeleting = false;

function typeEffect() {
  const typingElement = document.getElementById("typing");
  currentRole = roles[index];

  if (!isDeleting) {
    typingElement.textContent = currentRole.substring(0, charIndex++);
    if (charIndex > currentRole.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }
  } else {
    typingElement.textContent = currentRole.substring(0, charIndex--);
    if (charIndex === 0) {
      isDeleting = false;
      index = (index + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();
function animateCounter(id, target) {
  let count = 0;
  const element = document.getElementById(id);
  const interval = setInterval(() => {
    count++;
    element.textContent = count;
    if (count === target) clearInterval(interval);
  }, 50);
}

animateCounter("projects", 5);
animateCounter("deployments", 3);
animateCounter("skillsCount", 8);