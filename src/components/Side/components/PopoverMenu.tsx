// src/components/Side/PopoverMenu.tsx ou src/components/PopoverMenu.tsx
import React, { ReactNode, useEffect, useRef } from 'react';

interface PopoverMenuProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  triggerRef: React.RefObject<HTMLElement>;
  fabBaseClasses: {
    bottom: string; // ex: 'bottom-24'
    right: string;  // ex: 'right-6'
    height: string; // ex: 'h-14' (pour calculer l'offset)
    mdBottom: string;
    mdRight: string;
    mdHeight: string; // ex: 'md:h-16'
  };
  className?: string;
}

const PopoverMenu: React.FC<PopoverMenuProps> = ({
  isOpen,
  onClose,
  children,
  triggerRef,
  fabBaseClasses,
  className = '',
}) => {
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  // Convertir les classes de hauteur en valeurs numériques (approximatives en rem ou px)
  // Tailwind: h-14 = 3.5rem (56px), h-16 = 4rem (64px)
  // Tailwind: bottom-24 = 6rem (96px), bottom-8 = 2rem (32px)
  // Tailwind: mb-2 = 0.5rem (8px) -> espacement
  const mobileFabHeightValue = '3.5rem'; // h-14
  const mobileFabBottomValue = '6rem';   // bottom-24
  const desktopFabHeightValue = '4rem';  // md:h-16
  const desktopFabBottomValue = '2rem';  // md:bottom-8
  const spacingValue = '0.5rem';         // mb-2

  return (
    <div
      ref={popoverRef}
      style={{
        // Style en ligne pour un positionnement précis si les classes Tailwind JIT ne fonctionnent pas comme prévu
        // pour les valeurs `calc` complexes dans `bottom`.
        // Ces `right` sont directement pris des classes du FAB.
        // Le `bottom` est calculé pour être au-dessus du FAB.
      }}
      className={`
        fixed
        ${fabBaseClasses.right} /* ex: right-6 */
        ${fabBaseClasses.mdRight} /* ex: md:right-8 */
        
        /* Positionnement vertical au-dessus du FAB */
        /* Pour mobile: bottom de FAB + hauteur de FAB + espace */
        /* Ex: bottom-[calc(6rem+3.5rem+0.5rem)] = bottom-[10rem] */
        bottom-[calc(${mobileFabBottomValue}_+_(${mobileFabHeightValue})_+_${spacingValue})]
        md:bottom-[calc(${desktopFabBottomValue}_+_(${desktopFabHeightValue})_+_${spacingValue})]

        /* Styles pour l'apparence */
        bg-white dark:bg-brand-dark-secondary 
        rounded-lg shadow-xl 
        border border-gray-200 dark:border-gray-700 
        z-50 p-3 min-w-[200px] 
        transform origin-bottom-right /* Pour l'animation */
        animate-scaleUp /* Votre animation définie dans index.css */
        ${className}
        relative /* Nécessaire pour la pseudo-flèche absolue */
      `}
    >
      {children}
      {/* Flèche pointant vers le bas (vers le FAB) */}
      <div
        className="absolute 
                   bottom-[-7px] /* Ajusté pour que la pointe touche presque */
                   w-0 h-0 
                   border-x-[8px] border-x-transparent 
                   border-t-[8px] border-t-white dark:border-t-brand-dark-secondary
                   drop-shadow-[0_1px_0.5px_rgba(0,0,0,0.05)] /* Ombre très subtile */
                   "
        // Pour aligner la flèche avec le centre du FAB (qui est à droite)
        // Si le FAB fait w-14 (56px), son centre est à 28px de son bord droit.
        // La flèche (base de 16px) doit avoir son centre à 28px du bord droit du popover.
        // Donc, son bord droit (de la flèche) est à 28px + 8px = 36px du bord droit du popover.
        // Ou, son bord gauche est à 28px - 8px = 20px du bord droit du popover.
        // Plus simple: si le popover est min-w-[200px] et aligné à droite avec le FAB,
        // la flèche doit être positionnée par rapport au bord droit du popover.
        // Le FAB fait ~56px de large. Sa moitié est ~28px.
        // La flèche fait 16px de large. Sa moitié est 8px.
        // On veut que le milieu de la flèche soit au-dessus du milieu du FAB.
        // Donc, le bord droit de la flèche doit être à (milieu du FAB par rapport au bord droit du popover) + (demi-largeur flèche)
        // Si on aligne le popover et le FAB par leur bord droit, le milieu du FAB est à ~28px (1.75rem) du bord droit.
        // La flèche doit avoir son centre à ce point.
        // Donc la classe `right-[calc(1.75rem_-_0.5rem)]` => `right-[1.25rem]` => `right-5`
        style={{ right: '1.25rem' }} // 1.25rem = 20px, devrait bien s'aligner pour un FAB de w-14/w-16
      />
    </div>
  );
};

export default PopoverMenu;