// src/services/authService.ts
import axios from 'axios';
import { storeToken } from '../utils/tokenStorage'; // Renommé depuis auth.ts
import { API_BASE_URL } from './apiConfig';
import { toast } from 'react-hot-toast';
import { getToken } from '../utils/tokenStorage';

export interface LoginCredentials {
    phone: string; // Changé de email à phone
    password: string;
}

export interface SignupCredentials {
  name?: string;
  phone: string;
}

// NOUVEAU: Type pour la demande de réinitialisation
export interface RequestPasswordResetPayload {
    phone: string;
}

// NOUVEAU: Type pour la réinitialisation effective du mot de passe
export interface ResetPasswordPayload {
    phone: string; // Ou un token reçu après la demande d'OTP
    otp: string;
    newPassword: string;
    confirmNewPassword?: string; // Pour la validation du formulaire client
}

interface GenericMessageResponse { // Pour les réponses qui ne retournent pas de token/user
    message: string;
}

interface BackendAuthData {
  user: any;
  token: string;
}


interface BackendResponse {
  success: boolean;
  message: string;
  data?: BackendAuthData | any; // data peut être BackendAuthData ou autre chose ou vide
  status?: number;
}


const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export interface UserProfile {
  id: string;
  name: string | null;
  phone: string;
  isVerified: boolean;
  profileImage: string | null; // URL de l'image
  latitude: number | null;
  longitude: number | null;
  description: string | null;
  role: string;
  // Ajoutez d'autres champs si nécessaire
}

export interface UpdateUserProfilePayload {
  name?: string;
  description?: string | null;
  latitude?: number;
  longitude?: number;
  imageUrl?: string; // URL de l'image Cloudinary
}

apiClient.interceptors.request.use(
  config => {
    const token = getToken(); // Récupère le token depuis le localStorage
    if (token) {
      config.headers = config.headers || {}; // Ensure headers is defined
      config.headers.Authorization = `Bearer ${token}`; // Ajoute le header d'autorisation
    }
    return config;
  }, 
  error => {
    return Promise.reject(error);
  }
);

export interface VerifyOtpPayload {
  phone: string; // Le numéro de téléphone utilisé pour l'inscription
  otp: string;
}

export interface SetPasswordPayload {
  currentPassword?: string; // Optionnel, seulement si on change un mot de passe existant
  password: string;       // Le nouveau mot de passe
  confirmPassword: string; // Pour la validation du formulaire client, sera retiré avant envoi API
}

export const loginUser = async (credentials: LoginCredentials): Promise<BackendAuthData> => {
  const toastId = toast.loading('Logging in...');
  try {
    const response = await apiClient.post<BackendResponse>('/auth/login', credentials);
    console.log("Response from /auth/login:", response.data);
    if (response.data && response.data.success && response.data.data && response.data.data.token) {
      storeToken(response.data.data.token);
      toast.success(response.data.message || 'Logged in successfully!', { id: toastId });
      return response.data.data;
    } else {
      const errorMessage = response.data?.message || 'Login failed.';
      toast.error(errorMessage, { id: toastId });
      throw new Error(errorMessage);
    }
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || error.message || 'Login failed.';
    toast.error(errorMessage, { id: toastId });
    throw new Error(errorMessage);
  }
};
  
export const signupUser = async (credentials: SignupCredentials): Promise<GenericMessageResponse> => {
  const toastId = toast.loading('Creating account...');
  try {
    // N'envoie que nom et téléphone
    const response = await apiClient.post<BackendResponse>('/auth/create', credentials);
    if (response.data && response.data.success) {
      toast.success(response.data.message || 'Account created! Please verify with OTP sent to your phone.', { id: toastId, duration: 6000 });
      return { message: response.data.message };
    } else {
      const errorMessage = response.data?.message || 'Signup failed.';
      toast.error(errorMessage, { id: toastId });
      throw new Error(errorMessage);
    }
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || error.message || 'Signup failed.';
    toast.error(errorMessage, { id: toastId });
    throw new Error(errorMessage);
  }
};
  
export const requestPasswordReset = async (payload: RequestPasswordResetPayload): Promise<GenericMessageResponse> => {
  const toastId = toast.loading('Sending OTP...');
  try {
    const response = await apiClient.post<BackendResponse>('/auth/forgot-password', payload);
    if (response.data && response.data.success) {
        toast.success(response.data.message || 'OTP sent to your phone number!', { id: toastId });
        return { message: response.data.message };
    } else {
        // Cas où le backend retourne success: false ou une structure inattendue
        const errorMessage = response.data?.message || 'Failed to send OTP. Please check the phone number.';
        toast.error(errorMessage, { id: toastId });
        throw new Error(errorMessage);
    }
  } catch (error: any) {
    // Gère les erreurs réseau (ex: serveur inaccessible) ou les réponses HTTP 4xx/5xx
    // Ou les erreurs levées par le bloc try ci-dessus
    const errorMessage = error.response?.data?.message // Message d'erreur du backend
                       || error.message                 // Message d'erreur de l'objet Error (ex: erreur réseau)
                       || 'Failed to send OTP. An unexpected error occurred.'; // Message par défaut
    toast.error(errorMessage, { id: toastId }); // Met à jour le toast de chargement en erreur
    console.error('Request Password Reset API error:', error.response?.data || error.message || error);
    throw new Error(errorMessage); // Relance l'erreur pour que le composant appelant puisse réagir
  }
};
  

  export const resetPasswordWithOtp = async (payload: ResetPasswordPayload): Promise<GenericMessageResponse> => {
    const toastId = toast.loading('Resetting password...');
    try {
      const { confirmNewPassword, ...resetData } = payload;
      const response = await apiClient.post<BackendResponse>('/auth/reset-password', resetData);
       if (response.data && response.data.success) {
          toast.success(response.data.message || 'Password reset successfully!', { id: toastId });
          return { message: response.data.message };
      } else {
          // Cas où le backend retourne success: false ou une structure inattendue
          const errorMessage = response.data?.message || 'Failed to reset password. OTP might be invalid or expired.';
          toast.error(errorMessage, { id: toastId });
          throw new Error(errorMessage);
      }
    } catch (error: any) {
      // Gère les erreurs réseau ou les réponses HTTP 4xx/5xx
      // Ou les erreurs levées par le bloc try ci-dessus
      const errorMessage = error.response?.data?.message
                         || error.message
                         || 'Failed to reset password. An unexpected error occurred.';
      toast.error(errorMessage, { id: toastId });
      console.error('Reset Password API error:', error.response?.data || error.message || error);
      throw new Error(errorMessage);
    }
  };

  export const verifyOtpAndLogin = async (payload: VerifyOtpPayload): Promise<BackendAuthData> => { // Retourne BackendAuthData
    const toastId = toast.loading('Verifying OTP...');
    try {
      // La réponse d'axios est 'AxiosResponse<BackendResponse>'
      // donc response.data sera de type BackendResponse
      const response = await apiClient.post<BackendResponse>('/auth/verify_otp', payload);
      
      console.log("Response from /auth/verify-otp:", response.data);
  
      // Vérifier la structure de la réponse du backend
      if (response.data && response.data.success && response.data.data && response.data.data.token) {
        storeToken(response.data.data.token);
        // Utiliser le message du backend s'il existe, sinon un message par défaut
        toast.success(response.data.message || 'Account verified & logged in!', { id: toastId });
        return response.data.data; // Retourner l'objet { user, token }
      } else {
        // Cas où la requête a réussi (HTTP 2xx) mais le backend indique un échec logique
        // ou que le token est manquant dans la structure attendue.
        const errorMessage = response.data?.message || 'Verification successful, but login failed (missing token or unsuccessful operation).';
        toast.error(errorMessage, { id: toastId });
        throw new Error(errorMessage);
      }
    } catch (error: any) {
      // Gère les erreurs réseau ou les réponses HTTP 4xx/5xx du backend
      // Ou les erreurs levées par le bloc try ci-dessus
      const errorMessage = error.response?.data?.message || error.message || 'OTP verification failed.';
      toast.error(errorMessage, { id: toastId });
      throw new Error(errorMessage); // Relancer pour que le composant appelant soit notifié
    }
  };

  export const setUserPassword = async (payload: SetPasswordPayload): Promise<GenericMessageResponse> => {
    const toastId = toast.loading('Setting password...');
    try {
      // On retire confirmNewPassword car le backend n'en a généralement pas besoin.
      // Le backend ne devrait avoir besoin que du nouveau mot de passe (et potentiellement de l'actuel si c'est un changement).
      const response = await apiClient.post<BackendResponse>('/auth/set-password', payload); 
      
      if (response.data && response.data.success) {
        toast.success(response.data.message || 'Password set successfully!', { id: toastId });
        return { message: response.data.message };
      } else {
        const errorMessage = response.data?.message || 'Failed to set password.';
        toast.error(errorMessage, { id: toastId });
        throw new Error(errorMessage);
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to set password. An unexpected error occurred.';
      toast.error(errorMessage, { id: toastId });
      console.error('Set Password API error:', error.response?.data || error.message || error);
      throw new Error(errorMessage);
    }
  };

  export const getUserProfile = async (): Promise<UserProfile> => { // Le backend retourne directement l'objet utilisateur
    const toastId = toast.loading('Loading profile...');
    try {
      // L'intercepteur Axios ajoutera le token Bearer
      // Le backend devrait identifier l'utilisateur via le token
      const response = await apiClient.get<{ success: boolean; data: UserProfile; message?: string }>('/profile/load'); // ou '/profile/me'
      if (response.data && response.data.success && response.data.data) {
        toast.dismiss(toastId); // Enlever le toast de chargement, pas besoin de toast de succès ici
        return response.data.data;
      } else {
        const errorMessage = response.data?.message || 'Failed to load profile';
        toast.error(errorMessage, { id: toastId });
        throw new Error(errorMessage);
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to load profile.';
      toast.error(errorMessage, { id: toastId });
      console.error('Get User Profile API error:', error);
      throw new Error(errorMessage);
    }
  };
  
  // Mettre à jour le profil de l'utilisateur connecté
  export const updateUserProfile = async (payload: UpdateUserProfilePayload): Promise<UserProfile> => {
    const toastId = toast.loading('Updating profile...');
    try {
      const response = await apiClient.post<{ success: boolean; data: UserProfile; message?: string }>('/profile/update', payload); // ou '/profile/me/update'
      if (response.data && response.data.success && response.data.data) {
        toast.success(response.data.message || 'Profile updated successfully!', { id: toastId });
        return response.data.data;
      } else {
        const errorMessage = response.data?.message || 'Failed to update profile.';
        toast.error(errorMessage, { id: toastId });
        throw new Error(errorMessage);
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to update profile.';
      toast.error(errorMessage, { id: toastId });
      console.error('Update User Profile API error:', error);
      throw new Error(errorMessage);
    }
  };

// Vous pourriez ajouter d'autres fonctions ici (logout, forgot password, etc.)
// export const logoutUser = async (): Promise<void> => {
//   // Si votre backend a un endpoint de déconnexion
//   // await apiClient.post('/auth/logout');
//   removeToken(); // Toujours retirer le token localement
// };