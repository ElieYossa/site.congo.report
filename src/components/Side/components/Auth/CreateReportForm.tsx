import React, { useState, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { FileText, Info, ListChecks, ImageUp, MapPin, LocateFixed, Send } from 'lucide-react';
import FormField from '../Auth/FormField';
import { toast } from 'react-hot-toast';
import { uploadMediaToCloudinary } from '../../../../utils/cloudinaryUpload';
import { CreateReportPayload } from '../../../../utils/reportService';

interface CreateReportFormProps {
  userId: string;
  onSubmit: (data: CreateReportPayload) => Promise<void>;
  isLoading?: boolean;
}

const reportCategories = [
  "Insécurité",
  "Vol",
  "Violation des droits de l'homme",
  "Corruption",
  "Problème environnemental",
  "Accident de la route",
  "Problème d'infrastructure",
  "Autre",
];

type FormValues = Omit<CreateReportPayload, 'userId' | 'media'> & {
  mediaFiles?: FileList;
};

const CreateReportForm: React.FC<CreateReportFormProps> = ({ userId, onSubmit, isLoading }) => {
  const { register, handleSubmit, formState: { errors }, setValue, reset, watch } = useForm<FormValues>({
    defaultValues: {
      title: '',
      description: '',
      category: reportCategories[0],
      latitude: undefined,
      longitude: undefined,
    }
  });

  const [isUploadingMedia, setIsUploadingMedia] = useState(false);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [mediaPreviews, setMediaPreviews] = useState<string[]>([]);
  const mediaFilesWatched = watch("mediaFiles");

  useEffect(() => {
    if (mediaFilesWatched && mediaFilesWatched.length > 0) {
      const previewsArray: string[] = [];
      Array.from(mediaFilesWatched).forEach(file => {
        previewsArray.push(URL.createObjectURL(file));
      });
      setMediaPreviews(previewsArray);
      return () => {
        previewsArray.forEach(url => URL.revokeObjectURL(url));
      };
    } else {
      setMediaPreviews([]);
    }
  }, [mediaFilesWatched]);

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setIsFetchingLocation(true);
      toast.loading('Récupération de la position...', { id: 'report-location-toast' });
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setValue('latitude', parseFloat(position.coords.latitude.toFixed(6)));
          setValue('longitude', parseFloat(position.coords.longitude.toFixed(6)));
          toast.success('Position récupérée avec succès !', { id: 'report-location-toast' });
          setIsFetchingLocation(false);
        },
        (error) => {
          toast.error(`Échec de récupération : ${error.message}`, { id: 'report-location-toast' });
          setIsFetchingLocation(false);
        }
      );
    } else {
      toast.error("La géolocalisation n'est pas prise en charge.");
    }
  };

  const handleFormSubmit: SubmitHandler<FormValues> = async (data) => {
    let mediaUrls: string[] = [];

    if (data.mediaFiles && data.mediaFiles.length > 0) {
      setIsUploadingMedia(true);
      toast.loading('Téléversement des médias...', { id: 'media-upload-toast' });
      try {
        const uploadPromises = Array.from(data.mediaFiles).map(file => uploadMediaToCloudinary(file));
        mediaUrls = await Promise.all(uploadPromises);
        toast.success('Médias téléversés avec succès !', { id: 'media-upload-toast' });
      } catch (error) {
        toast.error('Échec du téléversement de certains fichiers.', { id: 'media-upload-toast' });
        setIsUploadingMedia(false);
        return;
      }
      setIsUploadingMedia(false);
    }

    const payload: CreateReportPayload = {
      userId,
      title: data.title,
      description: data.description,
      category: data.category,
      media: mediaUrls.length > 0 ? mediaUrls.join(',') : "",
      latitude: data.latitude ? parseFloat(String(data.latitude)) : undefined,
      longitude: data.longitude ? parseFloat(String(data.longitude)) : undefined,
    };

    try {
      await onSubmit(payload);
      reset();
      setMediaPreviews([]);
    } catch (error) {
      console.error("Erreur lors de la soumission du rapport :", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6 p-1">

      <div className="space-y-6">
        <FormField
          id="report-title"
          type="text"
          placeholder="Titre de l'incident"
          icon={<FileText size={20} />}
          registerProps={register('title', {
            required: "Le titre est requis",
            maxLength: { value: 150, message: "Titre trop long (150 caractères max)" }
          })}
          error={errors.title}
        />

        <div>
          <label htmlFor="report-description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 ml-1">
            <Info size={16} className="inline mr-1" /> Description
          </label>
          <textarea
            id="report-description"
            rows={5}
            placeholder="Décrivez en détail ce qui s’est passé..."
            {...register('description', {
              required: "La description est requise",
              minLength: { value: 20, message: "Description trop courte (min 20 caractères)" }
            })}
            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-200 dark:border-slate-600 rounded-lg shadow-sm placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {errors.description && <p className="mt-1.5 text-xs text-red-500">{errors.description.message}</p>}
        </div>

        <div>
          <label htmlFor="report-category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 ml-1">
            <ListChecks size={16} className="inline mr-1" /> Catégorie
          </label>
          <select
            id="report-category"
            {...register('category', { required: "La catégorie est requise" })}
            className="mt-1 block w-full px-3 py-3 bg-white border border-slate-200 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900"
          >
            {reportCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && <p className="mt-1.5 text-xs text-red-500">{errors.category.message}</p>}
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label htmlFor="report-media" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 ml-1">
            <ImageUp size={16} className="inline mr-1" /> Médias (images/vidéos)
          </label>
          <input
            id="report-media"
            type="file"
            accept="image/*,video/*"
            multiple
            {...register('mediaFiles')}
            className="mt-1 block w-full text-sm text-slate-500 dark:text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 dark:file:bg-indigo-900 file:text-indigo-700 dark:file:text-indigo-300 hover:file:bg-indigo-100 dark:hover:file:bg-indigo-800"
          />
          {mediaPreviews.length > 0 && (
            <div className="mt-3 grid grid-cols-3 gap-2">
              {mediaPreviews.map((src, index) => (
                <img key={index} src={src} alt={`Prévisualisation ${index + 1}`} className="w-full h-20 object-cover rounded" />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 ml-1">
            <MapPin size={16} className="inline mr-1" /> Localisation (optionnel)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
            <FormField id="report-latitude" type="string" placeholder="Latitude" registerProps={register('latitude')} error={errors.latitude} />
            <FormField id="report-longitude" type="string" placeholder="Longitude" registerProps={register('longitude')} error={errors.longitude} />
          </div>
          <button
            type="button"
            onClick={handleGetLocation}
            disabled={isFetchingLocation}
            className="mt-2 inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
          >
            <LocateFixed size={16} className="mr-1.5" /> {isFetchingLocation ? 'Récupération...' : 'Obtenir ma position actuelle'}
          </button>
        </div>

        <div className="pt-3">
          <button
            type="submit"
            disabled={isLoading || isUploadingMedia}
            className="w-full flex justify-center py-3 px-4 rounded-lg text-white bg-[#6963FE] hover:bg-[#5553e8] disabled:opacity-60"
          >
            {isUploadingMedia
              ? 'Téléversement en cours...'
              : isLoading
                ? 'Soumission du rapport...'
                : (<><Send size={18} className="mr-2" /> Soumettre le rapport</>)}
          </button>
        </div>
      </div>
    </form>
  );
};

export default CreateReportForm;
