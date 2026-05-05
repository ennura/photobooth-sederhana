const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const startBtn = document.getElementById("start-btn");
const countdown = document.getElementById("countdown");
const downloadBtn = document.getElementById("download-btn");
const retakeBtn = document.getElementById("retake-btn");
const frameStyle = document.getElementById("frame-style");
const flash = document.getElementById("flash");

const ctx = canvas.getContext("2d");

let photos = [];

// CAMERA
async function startCamera() {
  const stream = await navigator.mediaDevices.getUserMedia({ video: true });
  video.srcObject = stream;
}

// CAPTURE
function capturePhoto() {
  flash.style.opacity = 1;
  setTimeout(() => flash.style.opacity = 0, 100);

  const temp = document.createElement("canvas");
  const tctx = temp.getContext("2d");

  temp.width = video.videoWidth;
  temp.height = video.videoHeight;

  tctx.drawImage(video, 0, 0);
  photos.push(temp);
}

// GENERATE STRIP
function generatePhotoStrip() {
  const selected = frameStyle.value;

  let bg = "#fff";
  if (selected === "black") bg = "#111";
  if (selected === "pink") bg = "#ffd6e7";
  if (selected === "korean") bg = "#f8f8f8";

  canvas.width = 400;
  canvas.height = 1300;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < photos.length; i++) {
    ctx.drawImage(photos[i], 20, i * 320 + 20, 360, 300);
  }
}

// COUNTDOWN
function startCountdown(i = 0) {
  let count = 3;
  countdown.textContent = count;

  const timer = setInterval(() => {
    count--;
    countdown.textContent = count;

    if (count === 0) {
      clearInterval(timer);
      capturePhoto();

      setTimeout(() => {
        if (i < 3) {
          startCountdown(i + 1);
        } else {
          countdown.textContent = "";
          generatePhotoStrip();
          startBtn.disabled = false;
        }
      }, 800);
    }
  }, 1000);
}

// START
startBtn.onclick = async () => {
  photos = [];
  startBtn.disabled = true;
  await startCamera();
  startCountdown();
};

// DOWNLOAD
downloadBtn.onclick = () => {
  const link = document.createElement("a");
  link.download = "photostrip.png";
  link.href = canvas.toDataURL();
  link.click();
};

// RETAKE
retakeBtn.onclick = () => {
  photos = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
};