const mainBtn = document.getElementById("installBtn");
const topBtn = document.getElementById("topDownloadBtn");

function redirectUser(e) {
  // optional UX (button feedback)
  e.target.innerText = "Opening...";
  e.target.disabled = true;

  // instant redirect
  window.location.href = "https://companywebsite-rust.vercel.app/";
}

// Bottom button
mainBtn.addEventListener("click", redirectUser);

// Top button
topBtn.addEventListener("click", redirectUser);