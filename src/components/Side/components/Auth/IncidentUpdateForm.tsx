// src/components/Content/IncidentUpdateForm.tsx (ou chemin que vous avez choisi)
import React, { useState, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { FileText, Info, ListChecks, ImageUp, MapPin, LocateFixed, Save, Loader2 } from 'lucide-react';
import FormField from '../Auth/FormField'; // Assurez-vous que ce chemin est correct
import { toast } from 'react-hot-toast';
import { uploadMediaToCloudinary } from '../../../../utils/cloudinaryUpload'; // Ajustez
import { Report, UpdateReportPayload, IncidentStatus } from '../../../../utils/reportService'; // Ajustez

// Réutiliser les catégories
const reportCategories = [
    "Insécurité", "Vol", "Violation des droits de l'homme", "Corruption",
    "Problème environnemental", "Accident de la route", "Problème d'infrastructure", "Autre",
];

// Type pour les valeurs du formulaire de mise à jour
type UpdateFormValues = Omit<UpdateReportPayload, 'media'> & {
    mediaFiles?: FileList;
    currentMediaUrl?: string; // Pour afficher l'image existante et gérer sa suppression
};

interface IncidentUpdateFormProps {
    report: Report;
    onSubmit: (id: string, data: UpdateReportPayload) => Promise<void>;
    onCancel: () => void;
    isSubmitting: boolean;
}

const IncidentUpdateForm: React.FC<IncidentUpdateFormProps> = ({ report, onSubmit, onCancel, isSubmitting }) => {
    const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<UpdateFormValues>({
        defaultValues: {
            title: report.title || '',
            description: report.description || '',
            category: report.category || reportCategories[0],
            latitude: report.latitude ? parseFloat(String(report.latitude)) : undefined,
            longitude: report.longitude ? parseFloat(String(report.longitude)) : undefined,
            status: report.status || IncidentStatus.PENDING,
            currentMediaUrl: report.media || '', // URL du média existant
        }
    });

    const [isUploadingMedia, setIsUploadingMedia] = useState(false);
    const [isFetchingLocation, setIsFetchingLocation] = useState(false);
    const [mediaPreviews, setMediaPreviews] = useState<string[]>(report.media ? [report.media] : []); // Prévisualisation initiale
    const mediaFilesWatched = watch("mediaFiles");
    const currentMediaUrlWatched = watch("currentMediaUrl");

    useEffect(() => {
        if (mediaFilesWatched && mediaFilesWatched.length > 0) {
            const previewsArray: string[] = [];
            Array.from(mediaFilesWatched).forEach(file => {
                previewsArray.push(URL.createObjectURL(file));
            });
            setMediaPreviews(previewsArray);
            setValue("currentMediaUrl", ""); // Effacer l'URL existante si de nouveaux fichiers sont sélectionnés
            return () => {
                previewsArray.forEach(url => URL.revokeObjectURL(url));
            };
        } else if (currentMediaUrlWatched) {
             setMediaPreviews([currentMediaUrlWatched]);
        } else {
            setMediaPreviews([]);
        }
    }, [mediaFilesWatched, currentMediaUrlWatched, setValue]);

    const handleGetLocation = () => {
        if (navigator.geolocation) {
            setIsFetchingLocation(true);
            toast.loading('Fetching location...', { id: 'report-location-toast' });
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setValue('latitude', parseFloat(position.coords.latitude.toFixed(6)));
                    setValue('longitude', parseFloat(position.coords.longitude.toFixed(6)));
                    toast.success('Location fetched!', { id: 'report-location-toast' });
                    setIsFetchingLocation(false);
                },
                (error) => {
                    toast.error(`Could not get location: ${error.message}`, { id: 'report-location-toast' });
                    setIsFetchingLocation(false);
                }
            );
        } else {
            toast.error("Geolocation is not supported.");
        }
    };

    const handleRemoveExistingMedia = () => {
        setValue("currentMediaUrl", ""); // Efface l'URL du média actuel
        setMediaPreviews([]); // Efface la prévisualisation
        // Le backend devrait interpréter une chaîne vide pour `media` comme une suppression
    };

    const handleFormSubmitUpdate: SubmitHandler<UpdateFormValues> = async (data) => {
        let mediaOutputUrl: string | undefined = data.currentMediaUrl || undefined;

        if (data.mediaFiles && data.mediaFiles.length > 0) {
            setIsUploadingMedia(true);
            toast.loading('Uploading new media...', { id: 'media-upload-toast' });
            try {
                // Pour la simplicité, on ne prend que le premier fichier pour l'instant
                // Si vous voulez plusieurs médias, le backend doit le supporter (ex: tableau d'URLs)
                const uploadedUrl = await uploadMediaToCloudinary(data.mediaFiles[0]);
                mediaOutputUrl = uploadedUrl;
                toast.success('New media uploaded!', { id: 'media-upload-toast' });
            } catch (error) {
                toast.error('Failed to upload new media.', { id: 'media-upload-toast' });
                setIsUploadingMedia(false);
                return;
            }
            setIsUploadingMedia(false);
        }

        const payload: UpdateReportPayload = {
            title: data.title,
            description: data.description,
            category: data.category,
            media: mediaOutputUrl,
            latitude: data.latitude ? parseFloat(String(data.latitude)) : undefined,
            longitude: data.longitude ? parseFloat(String(data.longitude)) : undefined,
            status: data.status,
        };
        
        await onSubmit(report.id, payload);
    };

    return (
        <form onSubmit={handleSubmit(handleFormSubmitUpdate)} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 p-1">
            {/* Colonne gauche */}
            <div className="space-y-5">
                <FormField
                    id="update-report-title" type="text" placeholder="Titre de l'incident"
                    icon={<FileText size={20} />}
                    registerProps={register('title', {
                        required: "Le titre est requis",
                        maxLength: { value: 150, message: "Titre trop long (max 150 caractères)" }
                    })}
                    error={errors.title}
                />

                <div>
                    <label htmlFor="update-report-description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 ml-1">
                        <Info size={16} className="inline mr-1" /> Description
                    </label>
                    <textarea
                        id="update-report-description" rows={4} placeholder="Décrivez l'incident en détail..."
                        {...register('description', {
                            required: "La description est requise",
                            minLength: { value: 20, message: "Description trop courte (min 20 caractères)" }
                        })}
                        className="mt-1 block w-full px-3 py-2 bg-white  border border-slate-200 dark:border-slate-600 rounded-lg shadow-sm placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    />
                    {errors.description && <p className="mt-1.5 text-xs text-red-500">{errors.description.message}</p>}
                </div>

                <div>
                    <label htmlFor="update-report-category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 ml-1">
                        <ListChecks size={16} className="inline mr-1" /> Catégorie
                    </label>
                    <select
                        id="update-report-category"
                        {...register('category', { required: "La catégorie est requise" })}
                        className="mt-1 block w-full px-3 py-3 bg-white border border-slate-200 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900"
                    >
                        {reportCategories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                    {errors.category && <p className="mt-1.5 text-xs text-red-500">{errors.category.message}</p>}
                </div>
                 <div>
                    <label htmlFor="update-report-status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 ml-1">
                        Statut
                    </label>
                    <select
                        disabled
                        id="update-report-status"
                        {...register('status', { required: "Le statut est requis" })}
                        className="mt-1 block w-full px-3 py-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow focus:border-brand-yellow sm:text-sm"
                    >
                        {Object.values(IncidentStatus).map(sVal => (
                            <option key={sVal}  value={sVal}>{sVal}</option>
                        ))}
                    </select>
                    {errors.status && <p className="mt-1.5 text-xs text-red-500">{errors.status.message}</p>}
                </div>
            </div>

            {/* Colonne droite */}
            <div className="space-y-5">
                <div>
                    <label htmlFor="update-report-media" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 ml-1">
                        <ImageUp size={16} className="inline mr-1" /> Média (Image)
                    </label>
                    <input
                        id="update-report-media" type="file" accept="image/*,video/*"
                        {...register('mediaFiles')} // Ne pas mettre multiple ici si on gère un seul média à la fois pour la simplicité
                        className="mt-1 block w-full text-sm text-slate-500 dark:text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-yellow/80 dark:file:bg-brand-yellow/70 file:text-white dark:file:text-gray-900 hover:file:bg-brand-yellow dark:hover:file:bg-brand-yellow"
                    />
                     {/* Hidden input to store currentMediaUrl if not changed by file input */}
                    <input type="hidden" {...register('currentMediaUrl')} />

                    {mediaPreviews.length > 0 && (
                        <div className="mt-3 space-y-2">
                            {mediaPreviews.map((src, index) => (
                                <div key={index} className="relative group">
                                    <img src={src} alt={`Aperçu ${index + 1}`} className="w-full h-32 object-cover rounded-md shadow" />
                                    {(currentMediaUrlWatched || (mediaFilesWatched && mediaFilesWatched.length > 0)) && (
                                         <button
                                            type="button"
                                            onClick={handleRemoveExistingMedia}
                                            className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                                            title="Supprimer le média actuel"
                                        >
                                            X
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                     {mediaPreviews.length === 0 && <p className="text-xs text-gray-500 mt-1">Aucun média actuel. Uploadez un nouveau fichier.</p>}
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 ml-1">
                        <MapPin size={16} className="inline mr-1" /> Localisation (Optionnel)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                        <FormField id="update-report-latitude" type="string" placeholder="Latitude" registerProps={register('latitude')} error={errors.latitude} />
                        <FormField id="update-report-longitude" type="string" placeholder="Longitude" registerProps={register('longitude')} error={errors.longitude} />
                    </div>
                    <button
                        type="button"
                        onClick={handleGetLocation}
                        disabled={isFetchingLocation}
                        className="mt-2 inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
                    >
                        <LocateFixed size={16} className="mr-1.5" /> {isFetchingLocation ? 'Recherche...' : 'Position Actuelle'}
                    </button>
                </div>
            </div>

            {/* Boutons d'action pour le formulaire (placés à l'extérieur de la grille principale) */}
            <div className="md:col-span-2 flex justify-end space-x-3 pt-5 border-t border-gray-200 dark:border-gray-700 mt-2">
                 <button
                    type="button"
                    onClick={onCancel}
                    disabled={isSubmitting || isUploadingMedia}
                    className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-md shadow-sm hover:bg-gray-50 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-yellow disabled:opacity-50"
                >
                    Annuler
                </button>
                <button
                    type="submit"
                    disabled={isSubmitting || isUploadingMedia}
                    className="w-full flex justify-center py-3 px-4 rounded-lg text-white bg-[#6963FE] hover:bg-[#5553e8] disabled:opacity-60"
                >
                    {isUploadingMedia ? (
                        <><Loader2 className="animate-spin mr-2" size={16} /> Upload Média...</>
                    ) : isSubmitting ? (
                        <><Loader2 className="animate-spin mr-2" size={16} /> Sauvegarde...</>
                    ) : (
                        <><Save size={16} className="mr-2" /> Sauvegarder Changements</>
                    )}
                </button>
            </div>
        </form>
    );
};

export default IncidentUpdateForm;