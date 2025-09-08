import React from 'react';
import {
  Edit,
  Twitter,
  Instagram,
  Facebook,
  Linkedin,
  Globe,
  UserCircle,
  Download,
} from '../../utils/icons';
import { UserProfile } from '../../utils/authService';
import { FilePlus2 } from 'lucide-react';

const SocialIcon: React.FC<{ href: string; icon: React.ElementType; label: string }> = ({ href, icon: Icon, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-400 hover:text-brand-yellow transition-colors duration-200"
    aria-label={`Visiter le profil ${label}`}
  >
    <Icon size={20} />
  </a>
);

const handleDownloadApp = () => {
  console.log("Bouton de téléchargement de l'application cliqué !");
  alert("Le lien de téléchargement de l'application/store serait ici.");
};

interface ProfileCardProps {
  userProfile: UserProfile | null;
  onEditProfile: () => void;
  onOpenCreateReportModal: () => void;
  isLoadingProfile?: boolean;
}

const ProfileCard: React.FC<ProfileCardProps> = ({
  userProfile,
  onEditProfile,
  onOpenCreateReportModal,
  isLoadingProfile = false,
}) => {

  if (isLoadingProfile) {
    return (
      <div className="bg-white dark:bg-brand-dark-secondary p-6 rounded-xl text-center flex flex-col h-full items-center justify-center shadow-2xl">
        <svg className="animate-spin h-12 w-12 text-brand-yellow mb-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="text-md font-medium text-gray-500 dark:text-gray-400">Chargement du profil...</p>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="bg-white dark:bg-brand-dark-secondary p-8 rounded-xl text-center flex flex-col h-full items-center justify-center shadow-2xl">
        <UserCircle size={72} className="text-gray-400 dark:text-gray-500 mb-5 opacity-50" />
        <p className="text-md font-medium text-gray-600 dark:text-gray-400">Profil non disponible</p>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">Veuillez vous connecter pour voir votre profil.</p>
      </div>
    );
  }

  const displayProfileImage = userProfile.profileImage || '/profile.png';

  return (
    <div className="bg-white dark:bg-brand-dark-secondary p-6 rounded-xl shadow-2xl flex flex-col h-full text-gray-700 dark:text-gray-300">
      <div className="flex flex-col items-center mb-6">
        <div className="relative mb-4">
          <img
            src={displayProfileImage}
            alt={userProfile.name || userProfile.phone}
            className="w-32 h-32 md:w-36 md:h-36 rounded-xl object-cover border-4 border-white dark:border-brand-dark-secondary shadow-lg"
          />
          {userProfile.role && (
            <span className="absolute bottom-1 right-1 bg-gray-700 text-white text-xs font-semibold px-2 py-0.5 rounded-full shadow-sm">
              {userProfile.role.charAt(0).toUpperCase() + userProfile.role.slice(1)}
            </span>
          )}
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white mb-1 text-center max-w-full truncate px-2">
          {userProfile.name || userProfile.phone}
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1 text-center">
          {userProfile.phone}
        </p>
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-5 leading-relaxed px-3 text-start line-clamp-4 max-h-[calc(1.5rem*4)] overflow-hidden">
          {userProfile.description || "Pas encore de biographie. Ajoutez une description pour en dire plus sur vous !"}
        </p>
      </div>

      <div className="flex justify-center items-center space-x-4 mb-8 border-t border-b border-gray-200 dark:border-gray-700 py-4">
        <SocialIcon href="#" icon={Twitter} label="Twitter" />
        <SocialIcon href="#" icon={Instagram} label="Instagram" />
        <SocialIcon href="#" icon={Facebook} label="Facebook" />
        <SocialIcon href="#" icon={Linkedin} label="LinkedIn" />
        <SocialIcon href="#" icon={Globe} label="Site Web" />
      </div>

      <div className="space-y-3 mt-auto">
        <button
          onClick={onOpenCreateReportModal}
          className="w-full group flex items-center justify-center space-x-2.5 px-4 py-3 rounded-lg bg-[#6963FE] hover:bg-[#5553e8] text-white font-semibold transition-colors duration-200 text-sm shadow-md hover:shadow-lg"
        >
          <FilePlus2 size={18} />
          <span>Créer un Rapport</span>
        </button>
        <button
          onClick={onEditProfile}
          className="w-full group flex items-center justify-center space-x-2.5 px-4 py-3 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-medium transition-colors duration-200 text-sm shadow-sm"
        >
          <Edit size={18} className="text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-100 transition-colors" />
          <span>Modifier le Profil</span>
        </button>

        <button
          onClick={handleDownloadApp}
          className="w-full group flex items-center justify-center space-x-2.5 px-4 py-3 rounded-lg bg-brand-yellow text-slate-900 font-semibold hover:bg-yellow-400 transition-colors duration-200 text-sm shadow-md hover:shadow-lg"
        >
          <Download size={18} />
          <span>Télécharger l'App</span>
        </button>
      </div>

      <p className="text-xs text-gray-400 dark:text-gray-500 text-center pt-6 mt-2">
        © {new Date().getFullYear()} Congo Report. Tous droits réservés.
      </p>
    </div>
  );
};

export default ProfileCard;