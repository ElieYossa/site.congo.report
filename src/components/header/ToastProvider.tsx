// src/components/ToastProvider.tsx
import React from 'react';
import { Toaster } from 'react-hot-toast';

const ToastProvider: React.FC = () => {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={8}
      toastOptions={{
        // Durée par défaut
        duration: 10000,

        // Style par défaut pour tous les toasts (peut être surchargé par type)
        style: {
          borderRadius: '8px',
          background: '#333', // Fond sombre générique
          color: '#fff',
          fontSize: '15px',
          padding: '12px 18px',
        },

        // Styles spécifiques par type de toast
        success: {
          duration: 3000,
          iconTheme: {
            primary: '#10B981', // Vert
            secondary: 'white',
          },
          style: {
            background: '#ECFDF5', // Vert très clair
            color: '#065F46',     // Vert foncé (texte)
            border: '1px solid #A7F3D0',
          },
        },
        error: {
          duration: 5000, // Les erreurs restent plus longtemps
          iconTheme: {
            primary: '#EF4444', // Rouge
            secondary: 'white',
          },
          style: {
            background: '#FEF2F2', // Rouge très clair
            color: '#991B1B',     // Rouge foncé (texte)
            border: '1px solid #FECACA',
          },
        },
        loading: {
            style: {
                background: '#EFF6FF', // Bleu très clair
                color: '#1E40AF',       // Bleu foncé
                border: '1px solid #BFDBFE',
            },
            iconTheme: {
                primary: '#3B82F6', // Bleu
                secondary: '#93C5FD',
            }
        }
      }}
    />
  );
};

export default ToastProvider;