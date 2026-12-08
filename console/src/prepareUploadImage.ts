/** 编辑 JSON 提交前压缩过大图片，避免 Pages/手机端 data URI 请求失败 */
const COMPRESS_OVER_BYTES = 2.5 * 1024 * 1024;
const MAX_SIDE = 2560;
const JPEG_QUALITY = 0.88;

function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("无法读取图片，请换 JPG/PNG 或开启大文件直传"));
    };
    img.src = url;
  });
}

function canvasToJpegBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("编码失败"))),
      "image/jpeg",
      JPEG_QUALITY
    );
  });
}

export async function prepareUploadImage(file: File): Promise<File> {
  if (file.size <= COMPRESS_OVER_BYTES) return file;

  try {
    const img = await loadImageFromFile(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(img, 0, 0, w, h);
    const blob = await canvasToJpegBlob(canvas);
    const base = file.name.replace(/\.[^.]+$/, "") || "image";
    return new File([blob], `${base}.jpg`, { type: "image/jpeg" });
  } catch {
    return file;
  }
}

export function totalFilesBytes(files: File[]): number {
  return files.reduce((s, f) => s + f.size, 0);
}

/** 约 Base64 后请求体体积（字节） */
export function estimateJsonBodyBytes(files: File[]): number {
  return Math.ceil(totalFilesBytes(files) * (4 / 3));
}

const JSON_BODY_WARN = 48 * 1024 * 1024;

export function shouldSuggestMultipart(files: File[]): boolean {
  return estimateJsonBodyBytes(files) > JSON_BODY_WARN;
}