let form = document.querySelector(".hero__form");
let input = document.querySelector(".hero__input");
let resetBtn = document.querySelector(".hero__second-btn");
let foot = document.querySelector(".hero__text-foot");
let bike = document.querySelector(".hero__text-bike");
let car = document.querySelector(".hero__text-car");
let plane = document.querySelector(".hero__text-plane");
const speedFoot = 3.6;
const speedBike = 20;
const speedCar = 90;
const speedPlane = 900;
function RenderDistance(distance, speed) {
  let totalHours = distance / speed;
  let hours = Math.floor(totalHours);
  let totalMinutes = (totalHours - hours) * 60;
  let minutes = Math.floor(totalMinutes);
  let totalSeconds = (totalMinutes - minutes) * 60;
  let seconds = Math.floor(totalSeconds);
  let ms = Math.round((totalSeconds - seconds) * 1000);
  return `${hours}h ${minutes}min ${seconds}sec ${ms}mss`;
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let value = Number(input.value);
  foot.textContent = RenderDistance(value, 3.6);
  bike.textContent = RenderDistance(value, 20.1);
  car.textContent = RenderDistance(value, 70);
  plane.textContent = RenderDistance(value, 800);
});
