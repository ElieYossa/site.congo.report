import React from 'react';
import { Globe2, LogIn, UserPlus } from '../../utils/icons';
import loginIllustration from '/report3.png';

interface LoginVerticalNavProps {
  onLoginClick: () => void;
  onSignupClick: () => void;
}

const LoginVerticalNav: React.FC<LoginVerticalNavProps> = ({ onLoginClick, onSignupClick }) => {
  return (
    <div className="fixed top-0 left-0 md:left-20 h-screen w-full md:w-[480px] flex-col p-4 bg-brand-dark z-20 text-gray-900 hidden md:flex">
      <div className="flex items-center mb-6 px-2">
        <Globe2 size={40} className="text-brand-yellow mr-2" />
        <span className="text-3xl font-bold hidden md:inline">Congo Report</span>
      </div>

      <div className="flex-grow flex flex-col items-center justify-center text-center p-6 bg-brand-dark-secondary rounded-lg">
        <img
          src={loginIllustration}
          alt="Illustration de bienvenue"
          className="w-full max-w-xs mx-auto mb-8"
        />
        <h2 className="text-2xl font-semibold mb-3">Bienvenue sur Congo Report</h2>
        <p className="text-gray-400 mb-8 text-sm max-w-sm">
          Connectez-vous ou créez un compte pour accéder à votre tableau de bord personnalisé et à vos fonctionnalités.
        </p>

        <div className="w-full max-w-xs space-y-4">
          <button
            onClick={onLoginClick}
            className="w-full text-white font-semibold py-3 px-4 hover:bg-[#9B97FE] bg-[#6963FE] transition-colors flex items-center justify-center space-x-2"
          >
            <LogIn size={20} />
            <span>Connexion</span>
          </button>
          <button
            onClick={onSignupClick}
            className="w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-4 transition-colors flex items-center justify-center space-x-2"
          >
            <UserPlus size={20} />
            <span>Créer un compte</span>
          </button>
        </div>
      </div>

      <p className="mt-auto text-xs text-gray-500 pt-4 text-center">
        © 2024 Congo Report. Tous droits réservés.
      </p>
    </div>
  );
};

export default LoginVerticalNav;