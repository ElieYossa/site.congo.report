// src/utils/cloudinaryUpload.ts
import axios from 'axios';

const cloudinaryUrl = 'https://api.cloudinary.com/v1_1/dcmyafx5h/upload'; // Remplacez dcmyafx5h par votre cloud_name
const cloudinaryUploadPreset = 'incidents'; // Votre upload preset

export const uploadMediaToCloudinary = async (file: File): Promise<string> => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", cloudinaryUploadPreset);

    // Afficher les données du FormData pour le débogage
    // for (let [key, value] of formData.entries()) {
    //   console.log(`${key}: ${value instanceof File ? value.name : value}`);
    // }
    // console.log("Cloudinary URL:", cloudinaryUrl);

    interface CloudinaryResponse {
      secure_url: string;
    }

    const response = await axios.post<CloudinaryResponse>(cloudinaryUrl, formData, {
      headers: {
        'Content-Type': 'multipart/form-data' // Important pour l'upload de fichiers
      }
    });
    
    if (response.data && response.data.secure_url) {
      return response.data.secure_url;
    } else {
      throw new Error("Cloudinary response missing secure_url.");
    }
  } catch (error: any) {
    console.error("Erreur lors du téléchargement sur Cloudinary : ", error.response?.data || error.message || error);
    // Affichez plus de détails si disponibles depuis error.response.data
    throw new Error(`Erreur Cloudinary: ${error.response?.data?.error?.message || "Échec du téléchargement."}`);
  }
};