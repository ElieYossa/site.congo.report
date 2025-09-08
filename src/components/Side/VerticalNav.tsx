import React from 'react';
import {
  User, FileText, MessageSquareText, Globe2
} from '../../utils/icons';
import ProfileCard from './ProfileCard';
import { UserProfile } from '../../utils/authService';

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    title={label}
    className={`w-full h-16 md:w-20 md:h-20 rounded-lg flex flex-col items-center justify-center transition-colors
      ${active ? 'bg-gray-700 text-[#6563FD]' : 'bg-brand-dark-secondary hover:bg-gray-700 text-gray-300'}`}
  >
    <Icon size={24} className="mb-1" />
    <span className="hidden md:inline text-xs mt-1">{label.split('-')[0]}</span>
  </button>
);

interface VerticalNavProps {
    activePageLabel: string;
    onNavigate: (pageLabel: string) => void;
    userProfile: UserProfile | null;
    onOpenUpdateProfileModal: () => void;
    onOpenCreateReportModal: () => void;
    isLoadingProfile?: boolean;
}

const VerticalNav: React.FC<VerticalNavProps> = ({ activePageLabel, onNavigate,   userProfile, onOpenUpdateProfileModal, isLoadingProfile, onOpenCreateReportModal }) => {
  const navItems = [
    { icon: User, label: 'Accueil-Contenu' },
    { icon: FileText, label: 'Rapport-Web' },
    { icon: MessageSquareText, label: 'Rapport-SMS' },
  ];

  return (
    <div className="hidden md:flex fixed top-0 left-10 h-screen w-[480px] flex-col p-4 bg-[#fff] z-20">
      <div className="flex items-center text-gray-800 mb-6 px-2">
        <Globe2 size={40} className="text-brand-yellow mr-2" />
        <span className="text-3xl font-bold">Congo Report</span>
      </div>
      <div className="flex flex-grow overflow-hidden">
        <div className="w-20 md:w-24 flex-shrink-0 flex flex-col items-center space-y-3 py-2 overflow-y-auto scrollbar-hide">
          {navItems.map((item) => (
            <NavItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              active={item.label === activePageLabel}
              onClick={() => onNavigate(item.label)}
            />
          ))}
        </div>
        <div className="hidden md:block flex-grow ml-4 overflow-y-auto scrollbar-hide">
        <ProfileCard
            userProfile={userProfile}
            onEditProfile={onOpenUpdateProfileModal}
            onOpenCreateReportModal={onOpenCreateReportModal}
            isLoadingProfile={isLoadingProfile}
          />
        </div>
      </div>
    </div>
  );
};

export default VerticalNav;