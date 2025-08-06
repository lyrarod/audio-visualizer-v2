const canvas = document.querySelector("#canvas");
const canvasCtx = canvas.getContext("2d");
const WIDTH = (canvas.width = 600);
const HEIGHT = (canvas.height = 400);

const audio = document.querySelector("audio");
const file = document.querySelector("#file");

let audioCtx = new AudioContext();
let analyser = audioCtx.createAnalyser();
let source = audioCtx.createMediaElementSource(audio);

audio.volume = 0.5;

file.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  audio.src = url;
  audio.load();
  audio.play();
  audio.loop = true;
  audio.volume = 0.5;
});

source.connect(analyser);
analyser.connect(audioCtx.destination);

analyser.fftSize = 2048;
const bufferLength = analyser.frequencyBinCount;
const dataArray = new Uint8Array(bufferLength);

function draw() {
  requestAnimationFrame(draw);
  // analyser.getByteTimeDomainData(dataArray);
  analyser.getByteFrequencyData(dataArray);

  canvasCtx.clearRect(0, 0, WIDTH, HEIGHT);

  canvasCtx.beginPath();

  for (let i = 0; i < bufferLength; i++) {
    let barHeight = dataArray[i];

    canvasCtx.save();
    canvasCtx.translate(WIDTH / 2, HEIGHT / 2);
    canvasCtx.rotate(i * 4.184);
    const hue = 120 + i * 0.05;
    canvasCtx.fillStyle = `cyan`;
    canvasCtx.beginPath();
    canvasCtx.arc(10, barHeight / 2, barHeight / 2, 0, Math.PI / 4);
    canvasCtx.fill();
    canvasCtx.stroke();
    canvasCtx.restore();
  }
}

draw();
