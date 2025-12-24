
import { spawn } from 'child_process';

/**
 * Processes a video using ffmpeg.
 * @param inputPath Path to the input video file
 * @param outputPath Path to the output video file
 * @returns Promise that resolves to the ffmpeg stdout or rejects on error
 */
export async function processVideo(inputPath: string, outputPath: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const ffmpeg = spawn('ffmpeg', [
      '-y', // Overwrite output files without asking
      '-i', inputPath,
      '-c:v', 'libx264', // Example: re-encode video to H.264
      '-preset', 'fast',
      '-crf', '23',
      outputPath
    ]);

    let stdout = '';
    let stderr = '';

    ffmpeg.stdout?.on('data', (data) => {
      stdout += data.toString();
    });
    ffmpeg.stderr?.on('data', (data) => {
      stderr += data.toString();
    });

    ffmpeg.on('close', (code) => {
      if (code === 0) {
        resolve(`ffmpeg completed: ${stdout || stderr}`);
      } else {
        reject(new Error(`ffmpeg failed with code ${code}: ${stderr}`));
      }
    });
    ffmpeg.on('error', (err) => {
      reject(err);
    });
  });
}
