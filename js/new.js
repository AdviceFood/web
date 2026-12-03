/* global lottie */

const fileInput = document.getElementById("analyzeFile");

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];

  console.log(file.size);

  document
    .querySelector(".analyze--primary--content")
    .classList.add("uploadedFile");
  document.querySelector(".uploaded--block").style.display = "block";
});

function clearUpload(btn) {
  document
    .querySelector(".analyze--primary--content")
    .classList.remove("uploadedFile");
  document.querySelector(".uploaded--block").style.display = "none";
}

const percent = document.querySelector(".process--percentage");

const form = document.querySelector("form.analyzeForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  form.classList.add("process");

  document.querySelector(".uploaded--block").style.display = "flex";
  setTimeout(() => {
    anim.play();
  }, 300);

  setTimeout(() => {
    document.querySelector(".process--content").classList.add("show");
  }, 700);

  const per = document.getElementById("percantage");

  let i = 0;
  const int = setInterval(() => {
    i++;
    per.innerHTML = i + "%";
    if (i >= 100) clearInterval(int);
  }, 300);
});

const anim = lottie.loadAnimation({
  container: document.getElementById("lottie-container"),
  renderer: "svg",
  loop: false,
  autoplay: false,
  path: "videos/loadanalysis.json",
});

const headerLinks = document.querySelectorAll("ul.nav--list li");

headerLinks.forEach((link) => {
  link.addEventListener("click", () => {
    for (let i = 0; i < headerLinks.length; i++)
      headerLinks[i].classList.remove("active");
    link.classList.add("active");
  });
});
