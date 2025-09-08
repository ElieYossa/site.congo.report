import React, { useState, useRef } from 'react';
import { Popover, Button as AntButton } from 'antd';
import {
  UserCircle,
  LogIn,
  UserPlus,
  Edit3,
  MessageCircle as SmsIcon,
} from '../../utils/icons';
import { LogOut, KeyRound } from 'lucide-react';

interface CallToActionProps {
  isLoggedIn: boolean;
  onOpenLoginModal: () => void;
  onOpenSignupModal: () => void;
  onOpenReportModal: () => void;
  isMobileOrTablet: boolean;
  onLogout: () => void;
  onOpenSetPasswordModal: () => void;
  onOpenReportSmsModal: () => void;
}

const CallToAction: React.FC<CallToActionProps> = ({
  isLoggedIn,
  onOpenLoginModal,
  onOpenSignupModal,
  onOpenReportModal,
  onLogout,
  onOpenSetPasswordModal,
  onOpenReportSmsModal,
}) => {
  const [isAntPopoverOpen, setIsAntPopoverOpen] = useState(false);
  const fabRef = useRef<HTMLButtonElement>(null);

  const handleFabClick = () => {
    setIsAntPopoverOpen(!isAntPopoverOpen);
  };

  const handlePopoverVisibleChange = (visible: boolean) => {
    setIsAntPopoverOpen(visible);
  };

  const handleLoginClick = () => { onOpenLoginModal(); setIsAntPopoverOpen(false); };
  const handleSignupClick = () => { onOpenSignupModal(); setIsAntPopoverOpen(false); };

  const handleReportWebClick = () => {
    onOpenReportModal();
    setIsAntPopoverOpen(false);
  };

  const handleReportSmsClick = () => {
    onOpenReportSmsModal();
    setIsAntPopoverOpen(false);
  };

  const handleSetPasswordClick = () => {
    onOpenSetPasswordModal();
    setIsAntPopoverOpen(false);
  };

  const handleLogoutClick = () => {
    onLogout();
    setIsAntPopoverOpen(false);
  };

  const FabIconComponent = isLoggedIn ? Edit3 : UserCircle;
  const fabAriaLabel = isLoggedIn ? "Options de rapport ou déconnexion" : "Accéder à votre compte ou créer un compte";

  const popoverContent = (
    <div className="flex flex-col space-y-1 p-2 w-[200px] md:w-[220px]">
      {!isLoggedIn ? (
        <>
          <AntButton
            type="text"
            icon={<LogIn size={18} className="mr-2" />}
            onClick={handleLoginClick}
            className="!flex !items-center !text-left !w-full !justify-start !text-white hover:!bg-blue-500 dark:hover:!bg-blue-700 !px-3 !py-2.5 rounded-md"
          >
            Connexion
          </AntButton>
          <AntButton
            type="text"
            icon={<UserPlus size={18} className="mr-2" />}
            onClick={handleSignupClick}
            className="!flex !items-center !text-left !w-full !justify-start !text-white hover:!bg-blue-500 dark:hover:!bg-blue-700 !px-3 !py-2.5 rounded-md"
          >
            Créer un compte
          </AntButton>
        </>
      ) : (
        <>
          <div className="px-3 pt-1 pb-1.5 text-xs font-medium text-blue-200 dark:text-blue-300 uppercase tracking-wider">
            Soumettre via :
          </div>
          <AntButton
            type="text"
            icon={<Edit3 size={18} className="mr-2" />}
            onClick={handleReportWebClick}
            className="!flex !items-center !text-left !w-full !justify-start !text-white hover:!bg-blue-500 dark:hover:!bg-blue-700 !px-3 !py-2.5 rounded-md"
          >
            Formulaire Web
          </AntButton>
          <AntButton
            type="text"
            icon={<SmsIcon size={18} className="mr-2" />}
            onClick={handleReportSmsClick}
            className="!flex !items-center !text-left !w-full !justify-start !text-white hover:!bg-blue-500 dark:hover:!bg-blue-700 !px-3 !py-2.5 rounded-md"
          >
            SMS
          </AntButton>
          <AntButton
            type="text"
            icon={<KeyRound size={18} className="mr-2" />}
            onClick={handleSetPasswordClick}
            className="!flex !items-center !text-left !w-full !justify-start !text-white hover:!bg-blue-500 dark:hover:!bg-blue-700 !px-3 !py-2.5 rounded-md"
          >
            Définir le mot de passe
          </AntButton>
          <div className="border-t border-blue-500 dark:border-blue-700 my-1.5 mx-1"></div>
          <AntButton
            type="text"
            icon={<LogOut size={18} className="mr-2 text-red-300" />}
            onClick={handleLogoutClick}
            className="!flex !items-center !text-left !w-full !justify-start !text-red-100 hover:!bg-red-700 hover:!text-white dark:hover:!bg-red-600 !px-3 !py-2.5 rounded-md"
          >
            Déconnexion
          </AntButton>
        </>
      )}
    </div>
  );

  return (
    <Popover
      content={popoverContent}
      trigger="click"
      open={isAntPopoverOpen}
      onOpenChange={handlePopoverVisibleChange}
      placement="topRight"
      arrow={{ pointAtCenter: true }}
      overlayClassName="custom-fab-popover-blue"
      overlayInnerStyle={{
        backgroundColor: '#6563FD',
        borderRadius: '8px',
      }}
      zIndex={50}
    >
      <button
        ref={fabRef}
        onClick={handleFabClick}
        aria-label={fabAriaLabel}
        aria-haspopup="true"
        aria-expanded={isAntPopoverOpen}
        className="fixed bottom-24 right-6 md:bottom-8 md:right-8
                   hover:bg-[#9B97FE] bg-[#0066F8] text-white
                   w-14 h-14 md:w-16 md:h-16
                   rounded-full
                   flex items-center justify-center
                   shadow-lg hover:shadow-xl
                   transition-all duration-300 ease-in-out
                   z-40"
      >
        <FabIconComponent size={isLoggedIn ? 26 : 28} />
      </button>
    </Popover>
  );
};

export default CallToAction;