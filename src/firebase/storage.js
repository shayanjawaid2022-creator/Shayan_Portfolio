import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from './config';

// Uploads an image to ImgBB if API key is set, otherwise falls back to Firebase Storage
const uploadImage = async (file, path) => {
  const imgbbKey = import.meta.env.VITE_IMGBB_API_KEY;

  if (imgbbKey) {
    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbKey}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`ImgBB responded with status ${response.status}`);
      }

      const result = await response.json();
      if (result.success && result.data?.url) {
        return result.data.url;
      } else {
        throw new Error(result.error?.message || 'Failed to get URL from ImgBB');
      }
    } catch (e) {
      throw new Error(`ImgBB Upload failed: ${e.message}`);
    }
  }

  // Fallback to Firebase Storage (requires Blaze plan on Firebase)
  try {
    const storageRef = ref(storage, `${path}/${Date.now()}_${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    return getDownloadURL(snapshot.ref);
  } catch (e) {
    throw new Error(`Firebase Storage requires Blaze upgrade. To use free uploads, configure VITE_IMGBB_API_KEY in your .env file.`);
  }
};

export const uploadProfilePhoto = async (file) => {
  return uploadImage(file, 'profile');
};

export const uploadProjectThumbnail = async (file) => {
  return uploadImage(file, 'projects');
};

export const deleteFile = async (url) => {
  // If url is ImgBB, we can't delete via Firebase SDK (we just ignore or log it)
  if (url.includes('ibb.co')) {
    console.log('Skipping delete for external ImgBB image URL:', url);
    return;
  }
  try {
    const fileRef = ref(storage, url);
    await deleteObject(fileRef);
  } catch (e) {
    console.warn('Could not delete file:', e.message);
  }
};

