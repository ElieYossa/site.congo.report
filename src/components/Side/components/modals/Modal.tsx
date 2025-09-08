// src/components/Modal.tsx
import React, { ReactNode } from 'react';
import { X } from 'lucide-react'; // Ou votre chemin d'importation d'icônes

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  illustrationNode?: ReactNode; // Pour passer l'élément de l'illustration
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl_form' | '4xl_form' | '5xl_form';// Ajout de 2xl pour un modal plus large avec illustration
  hideIllustrationOnMobile?: boolean; // Option pour cacher l'illustration sur mobile
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  illustrationNode,
  size = 'lg',
  hideIllustrationOnMobile = false,
}) => {
  if (!isOpen) return null;

  const getModalWidthClass = () => {
    if (illustrationNode) { // Si une illustration est fournie, on utilise souvent des tailles plus grandes
      switch (size) {
        case 'lg': return 'max-w-3xl'; // Ajusté pour 2 colonnes
        case 'xl': return 'max-w-4xl'; // Ajusté
        case '2xl': return 'max-w-5xl'; // Ajusté
        default: return 'max-w-2xl'; // Défaut un peu plus grand pour illustration
      }
    }
    // Tailles originales si pas d'illustration
    switch (size) {
      case 'sm': return 'max-w-sm';
      case 'lg': return 'max-w-lg';
      case 'xl': return 'max-w-xl';
      case '2xl': return 'max-w-2xl';
      case '3xl_form': return 'max-w-3xl'; // Pour les formulaires
      case '4xl_form': return 'max-w-4xl'; // Pour les formulaires
      case '5xl_form': return 'max-w-5xl'; // Pour les formulaires
      default: return 'max-w-md';
    }
  };

  return (
    // Backdrop
    <div
      className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex justify-center items-center z-50 p-4 transition-opacity duration-300 ease-in-out"
      onClick={onClose}
    >
      {/* Conteneur du Modal (pour la mise en page interne et l'animation) */}
      <div
        className={`bg-white shadow-xl w-full ${getModalWidthClass()} transform transition-all duration-300 ease-in-out animate-modalShow overflow-hidden flex flex-col md:flex-row`}
        // overflow-hidden pour que les coins arrondis s'appliquent à l'image si elle est collée au bord
        // flex flex-col md:flex-row pour la mise en page illustration / contenu
        onClick={(e) => e.stopPropagation()}
      >
        {/* Colonne Illustration (à gauche sur desktop, potentiellement en haut ou cachée sur mobile) */}
        {illustrationNode && (
          <div
            className={`
              ${hideIllustrationOnMobile ? 'hidden' : 'block'} md:block 
              md:w-3/5 lg:w-2/3
              bg-white
              p-6 md:p-8 flex items-center justify-center
              relative
            `}
          >
            {/* L'élément illustration sera rendu ici */}
            <div className="w-full h-full flex items-center justify-center">
                {illustrationNode}
            </div>
          </div>
        )}

        {/* Colonne Contenu (à droite sur desktop, prend toute la largeur sur mobile si illustration cachée) */}
        <div className={`
            ${illustrationNode ? 'md:w-3/5 lg:w-2/3' : 'w-full'} /* Largeur de la colonne contenu */
            p-6 md:p-8 flex flex-col
        `}>
          {/* Header du Modal */}
          <div className="flex justify-between items-center pb-3 border-b border-gray-200 mb-4">
            {title && <h3 className="text-xl font-semibold text-gray-800">{title}</h3>}
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 p-1 rounded-full"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
          </div>

          {/* Corps du Modal */}
          <div className="flex-grow overflow-y-auto"> {/* Permet le défilement si le contenu est long */}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;