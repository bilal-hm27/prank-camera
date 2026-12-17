
const start = document.getElementById("start");
const cameraSection = document.getElementById("cameraSection");
const video = document.getElementById("video");
const capture = document.getElementById("capture");
const canvas = document.getElementById("canvas");
const result = document.getElementById("result");
const status = document.getElementById("status");

let stream;

start.addEventListener("click", async () => {
    cameraSection.hidden = false;
    start.disabled = true;

    try {
        stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: "user"
            },
            audio: false
        });

        video.srcObject = stream;
        status.textContent = "Caméra activée !";

    } catch (error) {
        status.textContent =
            "Accès caméra refusé ou indisponible.";
        start.disabled = false;
    }
});

capture.addEventListener("click", () => {
    if (!stream) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");
    context.translate(canvas.width, 0);
    context.scale(-1, 1);
    context.drawImage(
        video,
        0,
        0,
        canvas.width,
        canvas.height
    );

    canvas.toBlob((blob) => {
        if (!blob) return;

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "photo-prank.png";
        link.click();

        URL.revokeObjectURL(url);
    }, "image/png");

    stream.getTracks().forEach(track => track.stop());
    video.srcObject = null;

    cameraSection.hidden = true;
    result.hidden = false;
});
