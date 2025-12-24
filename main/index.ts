
import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, '../src/renderer/preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });
  win.loadFile('public/index.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});


// IPC handler: AI inference (ONNX)
ipcMain.handle('ai-infer', async (_event, input) => {
  // Dynamically import ONNX inference logic using file URL
  const { pathToFileURL } = await import('url');
  const inferencePath = pathToFileURL(
    path.join(__dirname, '../src/ai/inference.js')
  ).href;
  const { runInference } = await import(inferencePath);
  const result = await runInference(input);
  return { result };
});

// IPC handler: Video processing (ffmpeg)
ipcMain.handle('video-process', async (_event, { inputPath, outputPath }) => {
  try {
    // Dynamically import videoProcessor logic using file URL
    const { pathToFileURL } = await import('url');
    const videoProcessorPath = pathToFileURL(
      path.join(__dirname, '../src/server/videoProcessor.js')
    ).href;
    const { processVideo } = await import(videoProcessorPath);
    const result = await processVideo(inputPath, outputPath);
    return { success: true, result };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : String(err) };
  }
});

// IPC handler: Supabase auth (example: sign in)
ipcMain.handle('supabase-signin', async (_event, { email, password }) => {
  try {
    // Dynamically import Supabase auth logic using file URL
    const { pathToFileURL } = await import('url');
    const authPath = pathToFileURL(
      path.join(__dirname, '../src/supabase/auth.js')
    ).href;
    const { signIn } = await import(authPath);
    const result = await signIn(email, password);
    return result;
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : String(err) };
  }
});
