// src/components/Profile/SetPasswordForm.tsx
import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { KeyRound, CheckCircle } from 'lucide-react';
import FormField from '../Auth/FormField';
import { SetPasswordPayload } from '../../../../utils/authService'; // Ajustez le chemin

interface SetPasswordFormProps {
  onSubmit: (data: SetPasswordPayload) => Promise<void>; // S'attend à recevoir SetPasswordPayload complet
  isLoading?: boolean;
  // showCurrentPasswordInput?: boolean; // Pourrait être ajouté si on gère aussi le "changement" de mdp
}

// Le formulaire collecte newPassword et confirmNewPassword.
// currentPassword n'est pas collecté par ce formulaire pour une PREMIÈRE définition.
type FormValues = Pick<SetPasswordPayload, 'password' | 'confirmPassword'>;

const SetPasswordForm: React.FC<SetPasswordFormProps> = ({ onSubmit, isLoading }) => {
  const { register, handleSubmit, formState: { errors }, watch, reset } = useForm<FormValues>();
  const [apiError, setApiError] = useState<string | null>(null);
  const newPasswordValue = watch('password');

  const handleFormSubmit: SubmitHandler<FormValues> = async (data) => {
    setApiError(null);
    try {
      await onSubmit({
        password: data.password,
        confirmPassword: data.confirmPassword,
        // currentPassword: undefined (implicitement)
      });
      reset(); 
    } catch (error: any) {
      setApiError(error.message || 'Échec de la définition du mot de passe.');
      console.error("SetPasswordForm error:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Définir votre mot de passe
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 text-center">
        Créez un mot de passe sécurisé pour votre compte. Cela vous permettra de vous connecter en utilisant votre numéro de téléphone et votre mot de passe.
      </p>

      <FormField
        id="set-newPassword"
        type="password"
        placeholder="Nouveau mot de passe"
        autoComplete="new-password"
        icon={<KeyRound size={20} />}
        registerProps={register('password', {
          required: 'Le mot de passe est requis',
          minLength: { value: 6, message: 'Le mot de passe doit comporter au moins 6 caractères' },
        })}
        error={errors.password}
      />

      <FormField
        id="set-confirmNewPassword"
        type="password"
        placeholder="Confirmez le mot de passe"
        autoComplete="new-password"
        icon={<KeyRound size={20} />}
        registerProps={register('confirmPassword', {
          required: 'Veuillez confirmer votre mot de passe',
          validate: (value) => value === newPasswordValue || 'Les mots de passe ne correspondent pas',
        })}
        error={errors.confirmPassword}
      />

      {apiError && <p className="text-sm text-red-500 dark:text-red-400 text-center mt-2">{apiError}</p>}

      <div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-3 px-4 mt-4 rounded-lg text-white bg-[#6963FE] hover:bg-[#5650d1] disabled:opacity-60"
        >
          {isLoading ? 'Définition du mot de passe...' : (
            <>
              <CheckCircle size={20} className="mr-2" /> Définir le mot de passe
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default SetPasswordForm;
