// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(anchor.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Theme Toggle
const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  toggleBtn.textContent =
    document.body.classList.contains("light-theme") ? "🌞" : "🌙";
});


const projects = [
  {
    title: "Student Records Management System",
    desc: "JavaScript project to manage student data using arrays, objects, and DOM manipulation."
  },
  {
    title: "Fake API Simulation Project",
    desc: "Simulated weather API and file download using Promises and Async/Await."
  },
  {
    title: "Responsive Portfolio Website",
    desc: "Personal portfolio website using HTML, CSS, JavaScript with responsive design."
  },
  {
    title: "Mini JavaScript Apps",
    desc: "Counter App, Callback Homework App, Book Object App and ES6 practice projects."
  }
];

const projectList = document.getElementById("project-list");

projects.forEach(p => {
  const div = document.createElement("div");
  div.classList.add("project-card");
  div.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p>`;
  projectList.appendChild(div);
});

// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const msg = document.getElementById("formMsg");

  if (name === "" || email === "" || message === "") {
    msg.textContent = "❌ Please fill all fields";
    msg.style.color = "red";
  } 
  else if (!email.includes("@")) {
    msg.textContent = "❌ Enter valid email";
    msg.style.color = "red";
  }
  else {
    msg.textContent = "✅ Message Sent Successfully!";
    msg.style.color = "green";
    this.reset();
  }
});
