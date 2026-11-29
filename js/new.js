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

function startBorderAnimation(svg = document.querySelector(".svg--border")) {
  const ids = [
    "gradX2",
    "grad2Y2",
    "gradY2",
    "grad2X2",
    "stopOpacity1",
    "stopOpacity2",
  ];

  const delays = {
    gradX2: 0,
    grad2Y2: 0,
    gradY2: 10000,
    grad2X2: 10000,
    stopOpacity1: 25000,
    stopOpacity2: 25000,
  };

  document.querySelectorAll("svg.svg--border path").forEach((path) => {
    path.classList.add("play");
    setTimeout(() => path.classList.add("finish"), 31000 || 0);
  });

  ids.forEach((id) => {
    const el = svg.querySelector(`#${id}`);
    if (!el) return;
    setTimeout(() => el.beginElement(), delays[id] || 0);
  });

  let i = 0;
  let per = setInterval(() => {
    percent.innerHTML = i + "%";
    i++;
    if (i > 100) clearInterval(per);
  }, 300);
}

const form = document.querySelector("form.analyzeForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  form.classList.add("process");

  startBorderAnimation();
});
