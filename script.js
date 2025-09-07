const track = document.querySelector(".track");
const images = document.querySelectorAll(".track img");

window.addEventListener("mousedown", (e) => {
  track.dataset.mouseDownAt = e.clientX;
  e.preventDefault();
});
window.addEventListener("mouseup", (e) => {
  track.dataset.mouseDownAt = 0;
  track.dataset.prevPercentage = track.dataset.percentage;
});
window.addEventListener("mousedown", (e) => {
  track.dataset.mouseDownAt = e.clientX;
});

window.addEventListener("mousemove", (e) => {
  if (track.dataset.mouseDownAt === "0") return;

  const mouseDelta = parseFloat(track.dataset.mouseDownAt) - e.clientX;
  const maxDelta = track.scrollWidth - window.innerWidth;
  const percentage = (mouseDelta / maxDelta) * -100;
  let nextPercentage = parseFloat(track.dataset.prevPercentage) + percentage;

  // Clamp between 0 and -100
  nextPercentage = Math.max(Math.min(nextPercentage, 0), -100);

  track.dataset.percentage = nextPercentage;

  track.animate(
    {
      transform: `translate(${nextPercentage}%, -50%)`,
    },
    { duration: 1200, fill: "forwards" }
  );
  images.forEach((img) => {
    img.animate(
      {
        objectPosition: `${nextPercentage + 100}% 50%`,
      },
      { duration: 1200, fill: "forwards" }
    );
  });
});
