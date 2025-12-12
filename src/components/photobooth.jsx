import { useEffect, useRef, useState } from "react";

export default function PhotoBooth({ onCapture }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
      videoRef.current.srcObject = stream;
    });
  }, []);

  const startCountdown = () => {
    let count = 3;
    setCountdown(count);

    const interval = setInterval(() => {
      count--;
      setCountdown(count);

      if (count === 0) {
        clearInterval(interval);
        takePhoto();
        setCountdown(null);
      }
    }, 1000);
  };

  const takePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const size = 600;

    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    const minSide = Math.min(video.videoWidth, video.videoHeight);
    const sx = (video.videoWidth - minSide) / 2;
    const sy = (video.videoHeight - minSide) / 2;

    ctx.drawImage(video, sx, sy, minSide, minSide, 0, 0, size, size);

    onCapture(canvas.toDataURL("image/png"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_center,_#b3d4ff,_#f8f8f8)]">
        <div className="flex flex-col items-center gap-4">
        <div className="w-[400px] h-[400px] overflow-hidden rounded-xl">
            <h1>happy anniversary love ♥︎</h1>          
            <video
            ref={videoRef}
            autoPlay
            muted
            className="w-full h-full object-cover"
            />
            {countdown && (
            <div className="absolute inset-0 flex items-center justify-center text-6xl text-white bg-black/40">
                {countdown}
            </div>
            )}
        </div>

        <button
            onClick={startCountdown}
            className="px-6 py-3 bg-pink-500 text-white rounded-full"
        >
            Take Photo
        </button>

        <canvas ref={canvasRef} className="hidden" />
        </div>
    </div>
  );
}
