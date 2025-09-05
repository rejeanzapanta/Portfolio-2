let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("fa-xmark");
  navbar.classList.toggle("active");
};

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((links) => {
        links.classList.remove("active");
        document
          .querySelector("header nav a[href*=" + id + "]")
          .classList.add("active");
      });
    }
  });

  let header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 100);

  menuIcon.classList.remove("fa-xmark");
  navbar.classList.remove("active");
};

ScrollReveal({
  reset: true,
  distance: "80px",
  duration: 2000,
  delay: 200,
});

ScrollReveal().reveal(".home-content, .heading", { origin: "top" });
ScrollReveal().reveal(
  ".home-image, .services-container, .portfolio-box, .contact form",
  { origin: "bottom" }
);
ScrollReveal().reveal(".about-img, .home-content h1", { origin: "left" });
ScrollReveal().reveal(".about-content, .home-content p", { origin: "right" });

document.addEventListener("DOMContentLoaded", function () {
  new Typed(".multiple-text", {
    strings: ["BSIT Student", "Frontend Developer", "Backend Developer"],
    typeSpeed: 70,
    backSpeed: 70,
    backDelay: 1000,
    loop: true,
  });
});

const sr = ScrollReveal({
  origin: "bottom",
  distance: "20px",
  duration: 1000,
  delay: 200,
  reset: false,
});

document.querySelector(".about .btn").addEventListener("click", function (e) {
  e.preventDefault();
  const aboutContent = document.querySelector(".about-content p");
  const additionalContent = `
    <br><br>
    I am currently creating websites and applications using both frontend and backend skills.
    Right now, I am learning more about web development and improving my coding skills.
    My goal is to become a full-stack developer who can build useful and easy-to-use applications.
  `;
  aboutContent.innerHTML += additionalContent;
  sr.reveal(aboutContent, { origin: "bottom" });
  this.style.display = "none";
});

document.querySelectorAll(".services .btn").forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault();
    const serviceBox = this.closest(".services-box");
    const serviceContent = serviceBox.querySelector("p");
    let additionalContent = "";

    if (serviceBox.querySelector("h3").textContent === "Web Developer") {
      additionalContent = `
        <br><br>
        I specialize in creating responsive and visually appealing websites using modern technologies like 
        React, Angular, and Vue.js. My expertise includes optimizing websites for performance, accessibility, 
        and SEO. I also ensure seamless integration with backend systems and APIs for a smooth user experience.
      `;
    } else if (
      serviceBox.querySelector("h3").textContent === "Java Expert & Educator"
    ) {
      additionalContent = `
        <br><br>
        With years of experience in Java development, I offer comprehensive training and mentorship in Java 
        programming, object-oriented design, and frameworks like Spring and Hibernate. I also provide guidance 
        on best practices for writing clean, maintainable, and efficient code.
      `;
    } else if (serviceBox.querySelector("h3").textContent === "GitHub-Savvy") {
      additionalContent = `
        <br><br>
        I provide advanced Git and GitHub solutions, including repository setup, branch management, and 
        collaboration workflows. I also offer training on using GitHub Actions for CI/CD pipelines and 
        automating development processes.
      `;
    }

    serviceContent.innerHTML += additionalContent;
    sr.reveal(serviceContent, { origin: "bottom" });
    this.style.display = "none";
  });
});

const colorToggle = document.getElementById("colorToggle");
if (colorToggle) {
  colorToggle.addEventListener("click", () => {
    document.body.classList.toggle("alt-text-color");
  });
}
