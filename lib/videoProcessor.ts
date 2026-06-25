import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile, toBlobURL } from "@ffmpeg/util";

let ffmpeg: FFmpeg | null = null;
const inputFilename = "input-video";
const outputFilename = "output.mp4";
const logoFilename = "logo.png";
const gradientFilename = "gradient.png";

const loadFFmpeg = async (onProgress: (progress: number) => void) => {
  if (ffmpeg) return ffmpeg;

  ffmpeg = new FFmpeg();

  ffmpeg.on("log", ({ message }) => {
    console.log(message);
  });

  ffmpeg.on("progress", ({ progress }) => {
    // FFmpeg progress is 0-1, scale to 20-90 for our progress bar
    const scaledProgress = 20 + progress * 70;
    onProgress(Math.min(scaledProgress, 90));
  });

  onProgress(5);

  const baseURL = "/ffmpeg";
  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, "text/javascript"),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, "application/wasm"),
  });

  onProgress(20);

  return ffmpeg;
};

export const processVideo = async (
  videoUrl: string,
  onProgress: (progress: number) => void
): Promise<string> => {
  let inputPath = "";
  let hasWrittenInput = false;
  let hasWrittenLogo = false;
  let hasWrittenGradient = false;
  let hasWrittenOutput = false;

  try {
    onProgress(0);

    // Load FFmpeg
    const ffmpegInstance = await loadFFmpeg(onProgress);

    // Fetch video file
    onProgress(20);
    const videoData = await fetchFile(videoUrl);
    inputPath = `${inputFilename}.mp4`;
    await ffmpegInstance.writeFile(inputPath, videoData);
    hasWrittenInput = true;

    onProgress(25);

    const logoData = await fetchFile("/logo.png");
    const gradientData = await fetchFile("/gradient.png");
    await ffmpegInstance.writeFile(logoFilename, logoData);
    hasWrittenLogo = true;
    await ffmpegInstance.writeFile(gradientFilename, gradientData);
    hasWrittenGradient = true;

    onProgress(30);

    // Scale the brand assets to the uploaded video's dimensions before compositing.
    const ffmpegCommand = [
      "-i",
      inputPath,
      "-i",
      gradientFilename,
      "-i",
      logoFilename,
      "-filter_complex",
      [
        "[1:v][0:v]scale2ref=w=main_w:h=main_h*0.35[gradient_scaled][base]",
        "[base][gradient_scaled]overlay=0:H-h:format=auto[with_gradient]",
        "[2:v][with_gradient]scale2ref=w='min(220,main_w*0.28)':h=-1[logo_scaled][branded_base]",
        "[branded_base][logo_scaled]overlay=20:20:format=auto[v]",
      ].join(","),
      "-map",
      "[v]",
      "-map",
      "0:a?",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-preset",
      "fast",
      "-crf",
      "23",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      "-movflags",
      "+faststart",
      outputFilename,
    ];

    onProgress(35);

    // Execute FFmpeg command
    const exitCode = await ffmpegInstance.exec(ffmpegCommand);
    if (exitCode !== 0) {
      throw new Error(`FFmpeg exited with code ${exitCode}`);
    }
    hasWrittenOutput = true;

    onProgress(95);

    // Read output file
    const data = await ffmpegInstance.readFile(outputFilename);
    const bytes =
      typeof data === "string" ? new TextEncoder().encode(data) : data;
    const outputBuffer = new ArrayBuffer(bytes.byteLength);
    new Uint8Array(outputBuffer).set(bytes);
    const blob = new Blob([outputBuffer], { type: "video/mp4" });
    const url = URL.createObjectURL(blob);

    onProgress(100);

    return url;
  } catch (error) {
    console.error("FFmpeg processing error:", error);
    throw new Error("Failed to process video. Please try again.");
  } finally {
    if (ffmpeg) {
      await Promise.allSettled([
        hasWrittenInput ? ffmpeg.deleteFile(inputPath) : Promise.resolve(),
        hasWrittenGradient
          ? ffmpeg.deleteFile(gradientFilename)
          : Promise.resolve(),
        hasWrittenLogo ? ffmpeg.deleteFile(logoFilename) : Promise.resolve(),
        hasWrittenOutput ? ffmpeg.deleteFile(outputFilename) : Promise.resolve(),
      ]);
    }
  }
};
