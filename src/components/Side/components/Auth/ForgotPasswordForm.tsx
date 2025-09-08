// src/components/Auth/ForgotPasswordForm.tsx
import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Phone, KeyRound, ShieldCheck, Send } from 'lucide-react';
import FormField from './FormField';
import { RequestPasswordResetPayload, ResetPasswordPayload } from '../../../../utils/authService'; // Ajustez le chemin

type ForgotPasswordStep = 1 | 2;

interface ForgotPasswordFormProps {
  onRequestOtp: (data: RequestPasswordResetPayload) => Promise<void>;
  onResetPassword: (data: ResetPasswordPayload) => Promise<void>;
  onSwitchToLogin: () => void;
  isLoading?: boolean;
}

type FormValuesStep1 = { phone: string };
type FormValuesStep2 = { otp: string; newPassword: string; confirmNewPassword: string };

const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  onRequestOtp,
  onResetPassword,
  onSwitchToLogin,
  isLoading,
}) => {
  const [currentStep, setCurrentStep] = useState<ForgotPasswordStep>(1);
  const [phoneNumberForReset, setPhoneNumberForReset] = useState<string>('');
  const [apiError, setApiError] = useState<string | null>(null);
  const [apiSuccessMessage, setApiSuccessMessage] = useState<string | null>(null);

  const {
    register: registerStep1,
    handleSubmit: handleSubmitStep1,
    formState: { errors: errorsStep1 },
  } = useForm<FormValuesStep1>();

  const {
    register: registerStep2,
    handleSubmit: handleSubmitStep2,
    formState: { errors: errorsStep2 },
    watch: watchStep2,
  } = useForm<FormValuesStep2>();

  const newPasswordValue = watchStep2('newPassword');

  const handleRequestOtpSubmit: SubmitHandler<FormValuesStep1> = async (data) => {
    setApiError(null);
    setApiSuccessMessage(null);
    try {
      await onRequestOtp(data);
      setPhoneNumberForReset(data.phone);
      setApiSuccessMessage('Un code OTP a été envoyé à votre numéro. Vérifiez vos messages.');
      setCurrentStep(2);
    } catch (error: any) {
      setApiError(error.message || "Échec de l'envoi du code OTP.");
    }
  };

  const handleResetPasswordSubmit: SubmitHandler<FormValuesStep2> = async (data) => {
    setApiError(null);
    setApiSuccessMessage(null);
    if (!phoneNumberForReset) {
      setApiError('Numéro de téléphone manquant. Veuillez recommencer.');
      return;
    }
    try {
      await onResetPassword({ ...data, phone: phoneNumberForReset });
      setApiSuccessMessage('Mot de passe réinitialisé avec succès ! Vous pouvez maintenant vous connecter.');
      setTimeout(() => {
        onSwitchToLogin();
      }, 3000);
    } catch (error: any) {
      setApiError(error.message || 'Échec de la réinitialisation du mot de passe.');
    }
  };

  return (
    <div className="space-y-6">
      {currentStep === 1 && (
        <form onSubmit={handleSubmitStep1(handleRequestOtpSubmit)} className="space-y-6">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Entrez votre numéro de téléphone pour recevoir un code OTP afin de réinitialiser votre mot de passe.
          </p>
          <FormField
            id="forgot-phoneNumber"
            type="tel"
            placeholder="+243 XXX XXX XXX"
            autoComplete="tel"
            icon={<Phone size={20} />}
            registerProps={registerStep1('phone', {
              required: 'Le numéro de téléphone est requis',
              pattern: { value: /^\+?[0-9\s-]{10,15}$/, message: 'Format de numéro invalide' },
            })}
            error={errorsStep1.phone}
          />
          {apiError && <p className="text-sm text-red-500 dark:text-red-400 text-center">{apiError}</p>}
          {apiSuccessMessage && <p className="text-sm text-green-500 dark:text-green-400 text-center">{apiSuccessMessage}</p>}
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3 px-4 rounded-lg text-white bg-[#6963FE] hover:bg-[#5650d1] disabled:opacity-60"
            >
              {isLoading ? 'Envoi en cours...' : (
                <>
                  <Send size={20} className="mr-2" /> Envoyer le code
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {currentStep === 2 && (
        <form onSubmit={handleSubmitStep2(handleResetPasswordSubmit)} className="space-y-6">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Un code OTP a été envoyé à <span className="font-medium">{phoneNumberForReset}</span>.
            Entrez-le ci-dessous avec votre nouveau mot de passe.
          </p>
          <FormField
            id="otp"
            type="text"
            placeholder="Code OTP"
            autoComplete="one-time-code"
            icon={<ShieldCheck size={20} />}
            registerProps={registerStep2('otp', {
              required: 'Le code OTP est requis',
              minLength: { value: 4, message: 'Le code doit contenir 4 à 6 chiffres' },
              maxLength: { value: 6, message: 'Le code doit contenir 4 à 6 chiffres' },
            })}
            error={errorsStep2.otp}
          />
          <FormField
            id="newPassword"
            type="password"
            placeholder="Nouveau mot de passe"
            autoComplete="new-password"
            icon={<KeyRound size={20} />}
            registerProps={registerStep2('newPassword', {
              required: 'Le nouveau mot de passe est requis',
              minLength: { value: 6, message: 'Minimum 6 caractères' },
            })}
            error={errorsStep2.newPassword}
          />
          <FormField
            id="confirmNewPassword"
            type="password"
            placeholder="Confirmez le mot de passe"
            autoComplete="new-password"
            icon={<KeyRound size={20} />}
            registerProps={registerStep2('confirmNewPassword', {
              required: 'Veuillez confirmer le mot de passe',
              validate: (value) => value === newPasswordValue || 'Les mots de passe ne correspondent pas',
            })}
            error={errorsStep2.confirmNewPassword}
          />
          {apiError && <p className="text-sm text-red-500 dark:text-red-400 text-center">{apiError}</p>}
          {apiSuccessMessage && <p className="text-sm text-green-500 dark:text-green-400 text-center">{apiSuccessMessage}</p>}
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3 px-4 text-white bg-[#6963FE] hover:bg-[#5650d1] disabled:opacity-60"
            >
              {isLoading ? 'Réinitialisation...' : 'Réinitialiser le mot de passe'}
            </button>
          </div>
        </form>
      )}

      <p className="text-sm text-center">
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="font-medium text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
        >
          Retour à la connexion
        </button>
      </p>
    </div>
  );
};

export default ForgotPasswordForm;
