// src/components/Auth/SignupForm.tsx
import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { UserPlus as UserPlusIcon, User, Phone } from 'lucide-react';
import FormField from './FormField';
import { SignupCredentials } from '../../../../utils/authService';

interface SignupFormProps {
  onSubmit: (data: SignupCredentials) => Promise<void>;
  onSwitchToLogin: () => void;
  isLoading?: boolean;
}

type FormValues = SignupCredentials;

const SignupForm: React.FC<SignupFormProps> = ({ onSubmit, onSwitchToLogin, isLoading }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();
  const [apiError, setApiError] = useState<string | null>(null);

  const handleFormSubmit: SubmitHandler<FormValues> = async (data) => {
    setApiError(null);
    try {
      await onSubmit(data);
    } catch (error: any) {
      setApiError(error.message || 'Échec de la création du compte. Veuillez réessayer.');
      console.error("Signup error:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5">
      <FormField
        id="name"
        type="text"
        placeholder="Nom complet"
        autoComplete="name"
        icon={<User size={20} />}
        registerProps={register('name', {
          required: 'Le nom est requis',
          minLength: { value: 3, message: 'Le nom doit contenir au moins 3 caractères' }
        })}
        error={errors.name}
      />

      <FormField
        id="signup-phoneNumber"
        type="tel"
        placeholder="+243 XXX XXX XXX"
        autoComplete="tel"
        icon={<Phone size={20} />}
        registerProps={register('phone', {
          required: 'Le numéro de téléphone est requis',
          pattern: {
            value: /^\+?[0-9\s-]{10,15}$/,
            message: 'Format de numéro invalide'
          }
        })}
        error={errors.phone}
      />

      {apiError && <p className="text-sm text-red-500 dark:text-red-400 text-center">{apiError}</p>}

      <div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-3 px-4 rounded-lg text-white bg-[#6963FE] hover:bg-[#5650d1] disabled:opacity-60"
        >
          {isLoading ? 'Création du compte...' : (
            <>
              <UserPlusIcon size={20} className="mr-2" /> Créer un compte & Vérifier
            </>
          )}
        </button>
      </div>

      <p className="text-sm text-center text-gray-600 dark:text-gray-400">
        Vous avez déjà un compte ?{' '}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="font-medium text-[#6963FE] hover:text-[#5650d1] focus:outline-none"
        >
          Se connecter
        </button>
      </p>
    </form>
  );
};

export default SignupForm;
