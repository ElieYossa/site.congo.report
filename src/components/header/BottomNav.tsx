// src/components/Side/BottomNav.tsx
import React, {  } from 'react';
import { Home, UserCircle, User as UserIconLucide } from '../../utils/icons'; // Renommé User pour éviter conflit

interface BottomNavItemProps {
  icon: React.ElementType;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const BottomNavItem: React.FC<BottomNavItemProps> = ({ icon: Icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    aria-label={label}
    className={`flex flex-col items-center justify-center flex-1 py-2 px-1 transition-colors h-full
      ${isActive ? 'text-white' : 'text-gray-400 hover:text-brand-yellow'}`}
  >
    <Icon size={22} className="mb-0.5" />
    <span className="text-xs tracking-tight">{label}</span>
  </button>
);

interface NavItemConfig {
  icon: React.ElementType;
  label: string;
  path?: string; // Pour une future intégration avec un routeur
}

const loggedInNavItems: NavItemConfig[] = [
  { icon: UserIconLucide, label: 'Main-Content' }, // Correspond à ActivePage
  { icon: UserCircle, label: 'Profile' }
  // { icon: FileText, label: 'Web-Rapport' },
  // { icon: MessageSquareText, label: 'SMS-Rapport' },
];

const loggedOutNavItems: NavItemConfig[] = [
  { icon: Home, label: 'Home' }, // Correspond à ActivePage 'Home'
  // L'item "Account" peut directement ouvrir le modal de login
  { icon: UserCircle, label: '/login' } // Utiliser un path spécial pour le login via BottomNav
];

interface BottomNavProps {
  isLoggedIn: boolean;
  activePageLabel: string; // Nouvelle prop pour l'état actif
  onNavigate: (pageOrPath: string) => void;
}
const BottomNav: React.FC<BottomNavProps> = ({ isLoggedIn, activePageLabel, onNavigate }) => {
  const currentNavItems = isLoggedIn ? loggedInNavItems : loggedOutNavItems;
  

  const handleItemClick = (labelOrPath: string) => {
    onNavigate(labelOrPath); // Appelle la fonction de navigation d'App.tsx
  };


  // Ne pas rendre sur desktop
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#6563FD] border-t border-gray-700 flex items-stretch justify-around md:hidden z-30">
      {currentNavItems.map((item) => (
        <BottomNavItem
          key={item.label}
          icon={item.icon}
          label={item.label === '/login' ? 'Account' : item.label.split('-')[0]} // Affiche "Account" ou le premier mot
          isActive={item.label === activePageLabel}
          onClick={() => handleItemClick(item.label)}
        />
      ))}
    </nav>
  );
};

export default BottomNav;