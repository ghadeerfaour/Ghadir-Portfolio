
document.getElementById("viewBtn").onclick = function () {
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
};


const projects = [
  { title: "Insurance Website", desc: "Full UI with forms" },
  { title: "Cafe database System", desc: "Order/Inventory management system" },
  { title: "Portfolio Website", desc: "Personal responsive site" },
  {title:   "The Smart Mug", desc:"Designed a smart mug prototype and a report"},
  {title: "Impromptu Speeches", desc:" Participated in several Impromptu speaking challenges"}
];


const container = document.getElementById("projectContainer");

function renderProjects() {
  container.innerHTML = "";

  projects.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card-custom";

    card.innerHTML = `
      <h3>${project.title}</h3>
      <p>${project.desc}</p>
    `;

    container.appendChild(card);
  });
}

renderProjects();


document.getElementById("contactForm").onsubmit = function (e) {
  e.preventDefault();

  let name = document.getElementById("nameInput").value.trim();
  let email = document.getElementById("emailInput").value.trim();
  let message = document.getElementById("messageInput").value.trim();

  if (name === "" || email === "" || message === "") {
    document.getElementById("formMessage").textContent = "Please fill all fields!";
    return;
  }

  document.getElementById("formMessage").textContent = "Message sent successfully!";
};