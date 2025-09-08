// src/components/Auth/VerifyOtpForm.tsx
import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { ShieldCheck } from 'lucide-react';
import FormField from './FormField';
import { toast } from 'react-hot-toast';

interface VerifyOtpFormProps {
  onSubmit: (data: { otp: string }) => Promise<void>;
  onResendOtp?: () => Promise<void>;
  isLoading?: boolean;
  phoneNumber: string;
}

type FormValues = { otp: string };

const VerifyOtpForm: React.FC<VerifyOtpFormProps> = ({ onSubmit, onResendOtp, isLoading, phoneNumber }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();
  const [apiError, setApiError] = useState<string | null>(null);

  const [canResend, setCanResend] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer(prev => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const startResendTimer = () => {
    setCanResend(false);
    setResendTimer(60);
  };

  const handleFormSubmit: SubmitHandler<FormValues> = async (data) => {
    setApiError(null);
    try {
      await onSubmit(data);
    } catch (error: any) {
      setApiError(error.message || "La vérification a échoué.");
      console.error("Erreur de soumission du formulaire OTP :", error);
    }
  };

  const handleResendOtpClick = async () => {
    if (!onResendOtp || !canResend) return;
    setApiError(null);
    try {
      await onResendOtp();
      startResendTimer();
      toast.success("Un nouveau code a été envoyé.");
    } catch (error: any) {
      toast.error(error.message || "Échec de l'envoi du code.");
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <p className="text-sm text-center text-gray-600 dark:text-gray-400">
        Un code de vérification (OTP) a été envoyé à votre numéro :
        <strong className="block text-gray-700 dark:text-gray-200 mt-1">{phoneNumber}</strong>
      </p>
      <FormField
        id="otp-verification"
        type="text"
        placeholder="Entrez le code OTP"
        autoComplete="one-time-code"
        icon={<ShieldCheck size={20} />}
        registerProps={register('otp', {
          required: 'Le code est requis',
          minLength: { value: 4, message: 'Le code contient généralement entre 4 et 6 chiffres' },
          maxLength: { value: 6, message: 'Le code contient généralement entre 4 et 6 chiffres' },
        })}
        error={errors.otp}
      />

      {apiError && (
        <p className="mt-2 text-sm text-red-500 dark:text-red-400 text-center">{apiError}</p>
      )}

      <div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-3 px-4 rounded-lg text-white bg-[#6963FE] hover:bg-[#5650d1] disabled:opacity-60"
        >
          {isLoading ? 'Vérification en cours...' : 'Vérifier le code et se connecter'}
        </button>
      </div>

      {onResendOtp && (
        <div className="text-center text-sm">
          <button
            type="button"
            onClick={handleResendOtpClick}
            disabled={!canResend || isLoading}
            className="font-medium text-[#6963FE] hover:text-[#5650d1] disabled:text-gray-400 dark:disabled:text-gray-500 disabled:cursor-not-allowed"
          >
            {canResend ? 'Renvoyer le code' : `Renvoyer dans ${resendTimer}s`}
          </button>
        </div>
      )}
    </form>
  );
};

export default VerifyOtpForm;
