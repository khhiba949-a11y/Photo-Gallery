function up(previewPic) {
  const previewBox = document.getElementById("image");
  previewBox.textContent = previewPic.alt;
  previewBox.style.backgroundImage = `url("${previewPic.src}")`;
}

function unDO() {
  const previewBox = document.getElementById("image");
  previewBox.style.backgroundImage = "none";
  previewBox.textContent = "Hover over or focus on an image below to display it here.";
}

function initGallery() {
  console.log("initGallery triggered: page loaded and adding tabindex attributes.");

  const images = document.querySelectorAll(".gallery img");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}