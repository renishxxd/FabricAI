/**
 * Utilities for fabric image processing, validation, and encoding.
 */

export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const SUPPORTED_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp'
];

export const SUPPORTED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

/**
 * Validates a fabric image file for type and size.
 * @param {File} file
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateFabricImage(file) {
  if (!file) {
    return { valid: false, error: 'No image file was provided.' };
  }

  const isMimeSupported = SUPPORTED_MIME_TYPES.includes(file.type.toLowerCase());
  const fileExt = '.' + file.name.split('.').pop().toLowerCase();
  const isExtSupported = SUPPORTED_EXTENSIONS.includes(fileExt);

  if (!isMimeSupported && !isExtSupported) {
    return {
      valid: false,
      error: `Unsupported file format (${file.type || fileExt}). Please upload a JPG, JPEG, PNG, or WEBP image.`
    };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    const sizeInMb = (file.size / (1024 * 1024)).toFixed(1);
    return {
      valid: false,
      error: `Image file is too large (${sizeInMb} MB). Maximum allowed size is 10 MB.`
    };
  }

  return { valid: true };
}

/**
 * Converts a File object into both a data URL (for UI preview)
 * and a pure base64 string (without the data URL prefix, for Ollama API).
 * @param {File} file
 * @returns {Promise<{ dataUrl: string, base64: string, dimensions?: { width: number, height: number } }>}
 */
export function processImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const dataUrl = event.target.result;
      // Strip "data:image/[a-zA-Z]+;base64," prefix
      const base64 = dataUrl.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');

      // Optional: determine image width and height
      const img = new Image();
      img.onload = () => {
        resolve({
          dataUrl,
          base64,
          dimensions: {
            width: img.naturalWidth,
            height: img.naturalHeight
          }
        });
      };
      img.onerror = () => {
        // Still resolve even if dimensions can't be read
        resolve({ dataUrl, base64 });
      };
      img.src = dataUrl;
    };

    reader.onerror = (error) => {
      reject(new Error(`Failed to read image file: ${error.message}`));
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Format bytes into human-readable strings (e.g. 1.2 MB).
 * @param {number} bytes
 * @returns {string}
 */
export function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}
