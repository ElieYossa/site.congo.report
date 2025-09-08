// src/components/Auth/LoginForm.tsx
import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { LogIn, User, KeyRound } from 'lucide-react'; // Importez User et KeyRound (ou Phone)
import { LoginCredentials } from '../../../../utils/authService'; // Ajustez le chemin si nécessaire
import FormField from './FormField';

// Assurez-vous que LoginCredentials dans authService.ts a phone
// export interface LoginCredentials {
//   phone: string;
//   password: string;
// }

interface LoginFormProps {
  onSubmit: (data: LoginCredentials) => Promise<void>;
  onSwitchToSignup: () => void;
  onForgotPassword: () => void;
  isLoading?: boolean;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, onSwitchToSignup, onForgotPassword, isLoading }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginCredentials>();
  const [apiError, setApiError] = useState<string | null>(null);

  const handleFormSubmit: SubmitHandler<LoginCredentials> = async (data) => {
    setApiError(null);
    try {
      await onSubmit(data);
    } catch (error: any) {
      setApiError(error.message || 'Échec de la connexion. Veuillez vérifier vos identifiants.');
      console.error("Erreur de connexion :", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Champ Numéro de Téléphone */}
      <FormField
        id="phone"
        type="tel"
        placeholder="+243 XXX XXX XXX"
        autoComplete="tel"
        icon={<User size={20} />}
        registerProps={register('phone', {
          required: 'Le numéro de téléphone est requis',
          pattern: {
            value: /^\+?[0-9\s-]{10,15}$/,
            message: 'Format de numéro invalide'
          }
        })}
        error={errors.phone}
      />

      {/* Champ Mot de passe */}
      <FormField
        id="password"
        type="password"
        placeholder="Mot de passe"
        autoComplete="current-password"
        icon={<KeyRound size={20} />}
        registerProps={register('password', {
          required: 'Le mot de passe est requis',
        })}
        error={errors.password}
      />

      <div className="flex items-center justify-end text-sm">
        <button
          type="button"
          onClick={onForgotPassword}
          className="font-medium text-[#6963FE] hover:text-[#5650d1] focus:outline-none"
        >
          Mot de passe oublié ?
        </button>
      </div>

      {apiError && <p className="text-sm text-red-500 dark:text-red-400 text-center">{apiError}</p>}

      <div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-3 px-4 border border-transparent shadow-sm text-sm font-medium text-white bg-[#6963FE] hover:bg-[#5650d1] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6963FE] disabled:opacity-60 transition-colors"
        >
          {isLoading ? 'Connexion en cours...' : (
            <>
              <LogIn size={20} className="mr-2" /> Se connecter
            </>
          )}
        </button>
      </div>

      <p className="text-sm text-center text-gray-600 dark:text-gray-400">
        Vous n'avez pas de compte ?{' '}
        <button
          type="button"
          onClick={onSwitchToSignup}
          className="font-medium text-[#6963FE] hover:text-[#5650d1] focus:outline-none"
        >
          Créer un compte
        </button>
      </p>
    </form>
  );
};

export default LoginForm;
