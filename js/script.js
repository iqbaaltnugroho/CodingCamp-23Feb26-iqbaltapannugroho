welcomeMessage();

/// JavaScript code for Yama Company website
function welcomeMessage() {
  /// Prompt the user to enter their name
  let name = prompt("Please enter your name:");

  /// Check if the name is not null and not just whitespace
  if (name == null || name.trim() === "") {
    /// If the user cancels the prompt or enters an empty name, set a default name
    name = "Guest";
  }

  /// Display a welcome message using the entered name
  document.getElementById("welcome-speech").innerHTML =
    "Welcome to Aura Pakar Inovasi, " + name + "👋🏻";
}

// Form hanya jalan kalau ada formnya
let form = document.getElementById("messageForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let date = document.getElementById("date").value;
    let message = document.getElementById("message").value;
    let gender = document.querySelector('input[name="gender"]:checked');

    if (!name || !date || !message || !gender) {
      alert("All fields must be filled in!");
      return;
    }

    document.getElementById("result").innerHTML = `
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Gender:</strong> ${gender.value}</p>
            <p><strong>Message:</strong> ${message}</p>
        `;
  });
}

// Navbar Fixed
window.onscroll = function () {
  const header = document.querySelector("header");
  const fixedNav = header.offsetTop;
  const toTop = document.querySelector("#to-top");

  if (window.pageYOffset > fixedNav) {
    header.classList.add("navbar-fixed");
    toTop.classList.remove("hidden");
    toTop.classList.add("flex");
  } else {
    header.classList.remove("navbar-fixed");
    toTop.classList.remove("flex");
    toTop.classList.add("hidden");
  }
};
// Hamburger

const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");

hamburger.addEventListener("click", function () {
  hamburger.classList.toggle("hamburger-active");
  navMenu.classList.toggle("hidden");
});

// Klik di luar hamburger
window.addEventListener("click", function (e) {
  if (e.target != hamburger && e.target != navMenu) {
    hamburger.classList.remove("hamburger-active");
    navMenu.classList.add("hidden");
  }
});

//Dark mode toggle
const darkToggle = document.querySelector("#dark-toggle");
const html = document.querySelector("html");

darkToggle.addEventListener("click", function () {
  if (darkToggle.checked) {
    html.classList.add("dark");
    localStorage.theme = "dark";
  } else {
    html.classList.remove("dark");
    localStorage.theme = "light";
  }
});

// Pindahkan posisi toggle sesuai mode
if (
  localStorage.theme === "dark" ||
  (!("theme" in localStorage) &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  darkToggle.checked = true;
} else {
  darkToggle.checked = false;
}
