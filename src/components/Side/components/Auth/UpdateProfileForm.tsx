// src/components/Auth/UpdateProfileForm.tsx
import React, { useState, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { User, Info, MapPin, UploadCloud, Save, LocateFixed } from 'lucide-react';
import FormField from './FormField';
import { toast } from 'react-hot-toast';
import defaultProfileImage from '/profile.png';
import { UpdateUserProfilePayload, UserProfile } from '../../../../utils/authService';
import { uploadMediaToCloudinary } from '../../../../utils/cloudinaryUpload';

interface UpdateProfileFormProps {
  currentUserProfile: UserProfile;
  onSubmit: (data: UpdateUserProfilePayload) => Promise<UserProfile | void>;
  isLoading?: boolean;
}

type FormValues = Omit<UpdateUserProfilePayload, 'profileImage'> & {
  profileImageFile?: FileList;
};

const UpdateProfileForm: React.FC<UpdateProfileFormProps> = ({
  currentUserProfile,
  onSubmit,
  isLoading,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<FormValues>({
    defaultValues: {
      name: currentUserProfile?.name || '',
      description: currentUserProfile?.description || '',
      latitude: currentUserProfile?.latitude || undefined,
      longitude: currentUserProfile?.longitude || undefined,
    },
  });

  const [apiError, setApiError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(
    currentUserProfile?.profileImage || defaultProfileImage
  );

  const profileImageFile = watch('profileImageFile');

  useEffect(() => {
    if (profileImageFile && profileImageFile.length > 0) {
      const file = profileImageFile[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(currentUserProfile?.profileImage || defaultProfileImage);
    }
  }, [profileImageFile, currentUserProfile?.profileImage]);

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setIsFetchingLocation(true);
      toast.loading("Récupération de votre position...", { id: 'location-toast' });
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setValue('latitude', parseFloat(position.coords.latitude.toFixed(6)));
          setValue('longitude', parseFloat(position.coords.longitude.toFixed(6)));
          toast.success('Position récupérée !', { id: 'location-toast' });
          setIsFetchingLocation(false);
        },
        (error) => {
          console.error("Erreur de géolocalisation :", error);
          toast.error(`Impossible de récupérer la position : ${error.message}`, {
            id: 'location-toast',
          });
          setIsFetchingLocation(false);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    } else {
      toast.error("La géolocalisation n'est pas supportée par votre navigateur.");
    }
  };

  const handleFormSubmit: SubmitHandler<FormValues> = async (data) => {
    setApiError(null);
    let uploadedImageUrl: string | undefined =
      currentUserProfile?.profileImage || undefined;

    if (data.profileImageFile && data.profileImageFile.length > 0) {
      setIsUploading(true);
      try {
        uploadedImageUrl = await uploadMediaToCloudinary(data.profileImageFile[0]);
      } catch (uploadError: any) {
        toast.error(uploadError.message || "Échec de l'envoi de l'image.");
        setIsUploading(false);
        return;
      }
      setIsUploading(false);
    }

    const payload: UpdateUserProfilePayload = {
      name:
        data.name?.trim() !== currentUserProfile?.name?.trim() &&
        data.name?.trim() !== ''
          ? data.name?.trim()
          : data.name?.trim() === ''
          ? undefined
          : undefined,
      description:
        data.description?.trim() !== currentUserProfile?.description?.trim() &&
        data.description?.trim() !== ''
          ? data.description?.trim()
          : data.description?.trim() === ''
          ? null
          : undefined,
      latitude:
        data.latitude !== currentUserProfile?.latitude &&
        data.latitude !== undefined
          ? parseFloat(String(data.latitude))
          : undefined,
      longitude:
        data.longitude !== currentUserProfile?.longitude &&
        data.longitude !== undefined
          ? parseFloat(String(data.longitude))
          : undefined,
      imageUrl:
        uploadedImageUrl !== currentUserProfile?.profileImage
          ? uploadedImageUrl
          : undefined,
    };

    const filteredPayload = Object.fromEntries(
      Object.entries(payload).filter(([, value]) => value !== undefined)
    ) as UpdateUserProfilePayload;

    if (Object.keys(filteredPayload).length === 0) {
      toast("Aucun changement à enregistrer.");
      return;
    }

    try {
      await onSubmit(filteredPayload);
    } catch (error: any) {
      setApiError(error.message || "Échec de la mise à jour du profil.");
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="md:flex md:space-x-6 space-y-6 md:space-y-0">
        <div className="flex flex-col items-center md:w-1/3 space-y-3 shrink-0">
          <img
            src={imagePreview || defaultProfileImage}
            alt="Aperçu de profil"
            className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-gray-200 dark:border-gray-600 shadow-md"
          />
          <label
            htmlFor="profileImageFile"
            className="cursor-pointer inline-flex items-center px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 w-full justify-center"
          >
            <UploadCloud size={18} className="mr-2" /> Changer la photo
          </label>
          <input
            id="profileImageFile"
            type="file"
            accept="image/*"
            className="hidden"
            {...register('profileImageFile')}
          />
          {errors.profileImageFile && (
            <p className="text-xs text-red-500">{errors.profileImageFile.message}</p>
          )}

          <div className="w-full">
            <FormField
              id="update-name"
              type="text"
              placeholder="Votre nom"
              icon={<User size={20} />}
              registerProps={register('name', {
                maxLength: { value: 100, message: 'Nom trop long' },
              })}
              error={errors.name}
            />
          </div>
        </div>

        <div className="md:w-2/3 space-y-6">
          <div>
            <label
              htmlFor="update-description"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 ml-1"
            >
              <Info size={16} className="inline mr-1" /> Description (Bio)
            </label>
            <textarea
              id="update-description"
              rows={4}
              placeholder="Parlez-nous un peu de vous..."
              {...register('description', {
                maxLength: { value: 500, message: 'Description trop longue' },
              })}
              className="mt-1 block w-full px-3 py-4 bg-white border border-slate-200 dark:border-slate-600 rounded-lg shadow-sm placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.description && (
              <p className="mt-1.5 text-xs text-red-500">{errors.description.message}</p>
            )}
          </div>

          <div className="space-y-2 mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 ml-1">
              <MapPin size={16} className="inline mr-1" /> Localisation (facultative)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
              <FormField
                id="update-latitude"
                type="string"
                placeholder="Latitude (ex : -4.325)"
                registerProps={register('latitude')}
                error={errors.latitude}
              />
              <FormField
                id="update-longitude"
                type="string"
                placeholder="Longitude (ex : 15.322)"
                registerProps={register('longitude')}
                error={errors.longitude}
              />
            </div>
            <button
              type="button"
              onClick={handleGetLocation}
              disabled={isFetchingLocation}
              className="mt-2 inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              <LocateFixed size={16} className="mr-1.5" />{' '}
              {isFetchingLocation ? 'Chargement...' : 'Obtenir ma position actuelle'}
            </button>
          </div>
        </div>
      </div>

      {apiError && (
        <p className="text-sm text-red-500 dark:text-red-400 text-center">{apiError}</p>
      )}

      <button
        type="submit"
        disabled={isLoading || isUploading}
        className="w-full flex justify-center py-3 px-4 mt-4 rounded-lg text-white bg-[#6963FE] hover:bg-[#5553e8] disabled:opacity-60"
      >
        {isUploading
          ? 'Téléchargement...'
          : isLoading
          ? 'Enregistrement...'
          : (
              <>
                <Save size={18} className="mr-2" /> Enregistrer les modifications
              </>
            )}
      </button>
    </form>
  );
};

export default UpdateProfileForm;
