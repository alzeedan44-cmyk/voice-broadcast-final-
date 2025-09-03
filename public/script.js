const socket = io();
const player = document.getElementById("player");

player.addEventListener("play", () => {
  socket.emit("play-audio", { time: player.currentTime });
});

player.addEventListener("pause", () => {
  socket.emit("pause-audio");
});

socket.on("play-audio", (data) => {
  player.currentTime = data.time;
  player.play();
});

socket.on("pause-audio", () => {
  player.pause();
});
