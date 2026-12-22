// Compresión y redimensionado automático con <canvas> para ahorrar espacio en Storage / localStorage

export async function compressImageFile(file, { maxSide = 320, quality = 0.72 } = {}) {
  if (!file || !file.type.startsWith("image/")) {
    throw new Error("El archivo seleccionado no es una imagen válida.");
  }

  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("No se pudo leer la imagen."));
    reader.readAsDataURL(file);
  });

  const img = await new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("No se pudo decodificar la imagen."));
    image.src = dataUrl;
  });

  const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0, width, height);

  let mimeType = "image/webp";
  let outputDataUrl = canvas.toDataURL(mimeType, quality);
  if (!outputDataUrl.startsWith("data:image/webp")) {
    mimeType = "image/jpeg";
    outputDataUrl = canvas.toDataURL(mimeType, quality);
  }

  const base64Length = outputDataUrl.split(",")[1]?.length || 0;
  const approxBytes = Math.round((base64Length * 3) / 4);
  const approxKB = Math.max(1, Math.round(approxBytes / 1024));

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, mimeType, quality));

  return {
    dataUrl: outputDataUrl,
    blob,
    mimeType,
    width,
    height,
    approxKB,
  };
}
