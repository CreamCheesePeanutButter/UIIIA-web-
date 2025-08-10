document.addEventListener("DOMContentLoaded", function () {
  const video = document.getElementById("myVideo");
  const btn = document.getElementById("mybtn"); // Corrected ID
  if (video) video.pause(); // Ensure video is paused initially

  btn.addEventListener("click", function () {
    video.play();
  });
});
