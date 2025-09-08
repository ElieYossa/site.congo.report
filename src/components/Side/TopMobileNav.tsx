import React from 'react';
import { Globe2, MessagesSquare } from '../../utils/icons';

interface TopMobileNavProps {
  onOpenSmsConfirmModal: () => void;
}

const TopMobileNav: React.FC<TopMobileNavProps> = ({ onOpenSmsConfirmModal }) => {
  const handleQuickReportClick = () => {
    onOpenSmsConfirmModal();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-[#fff] shadow-md z-20 flex items-center justify-between px-4 md:hidden">
      <div className="flex items-center space-x-2">
        <button
          onClick={() => console.log("Globe/Menu cliqué")}
          className="p-1 text-gray-700 hover:text-brand-yellow"
          aria-label="Menu ou Accueil"
        >
          <Globe2 size={28} />
        </button>
        <span className="text-gray-800 font-bold text-lg">
          Congo Report
        </span>
      </div>

      <button
        onClick={handleQuickReportClick}
        className="text-white font-semibold py-2 px-3 hover:bg-[#9B97FE] bg-[#6563FD] transition-colors flex items-center space-x-1.5 text-sm">
        <span>Rapport Rapide</span>
        <MessagesSquare size={20} />
      </button>
    </nav>
  );
};

export default TopMobileNav;