import { useCallback, useEffect, useState } from "react";
import { isAuthenticated, removeToken } from "../../utils/tokenStorage";
import LoginVerticalNav from "../Side/LoginVerticalNav";
import HorizontalNav from "../Side/UserVerticalNav";
import HeroSection from "../Side/HeroSection";
import CallToAction from "../Side/CallToAction";
import VerticalNav from "../Side/VerticalNav";
import BottomNav from "./BottomNav";
import TopMobileNav from "../Side/TopMobileNav";
import Modal from "../Side/components/modals/Modal";
import { getUserProfile, LoginCredentials, loginUser, requestPasswordReset, RequestPasswordResetPayload, ResetPasswordPayload, resetPasswordWithOtp, SetPasswordPayload, setUserPassword, SignupCredentials, signupUser, updateUserProfile, UpdateUserProfilePayload, UserProfile } from "../../utils/authService";
import SignupForm from "../Side/components/Auth/SignupForm";
import LoginForm from "../Side/components/Auth/LoginForm";
import { LoginIllustration, SignupIllustration } from "../Side/components/Auth/illustration";
import ForgotPasswordForm from "../Side/components/Auth/ForgotPasswordForm";
import { useMediaQuery } from "./width";
import { CheckCircle, PhoneCall } from "lucide-react";
import { FcCancel } from "react-icons/fc";
import ToastProvider from "./ToastProvider";
import VerifyOtpForm from "../Side/components/Auth/VerifyOtpForm";
import { verifyOtpAndLogin, VerifyOtpPayload } from "../../utils/authService";
import { toast } from "react-hot-toast";
import SetPasswordForm from "../Side/components/Auth/SetPasswordForm";
import MainContentPage from "../Side/components/Content/MainContentPage";
import WebRapportPage from "../Side/components/Content/WebRapportPage";
import SmsRapportPage from "../Side/components/Content/SmsRapportPage";
import UpdateProfileForm from "../Side/components/Auth/UpdateProfileForm";
import CreateReportForm from "../Side/components/Auth/CreateReportForm";
import { createReport, CreateReportPayload } from "../../utils/reportService";
import ProfileCard from "../Side/ProfileCard";

type ModalType = 'login' | 'signup' | 'forgotPassword' | 'smsConfirm' | 'verifyOtp' | 'setPassword' | 'updateProfile' | 'createReport' | null;

type ActivePage = 'Accueil-Contenu' | 'Rapport-Web' | 'Rapport-SMS' | 'Accueil' | 'Profil';

const Header = () => {
    const [loggedIn, setLoggedIn] = useState(isAuthenticated());
    const [modalOpen, setModalOpen] = useState<ModalType>(null);
    const [phoneForOtpVerification, setPhoneForOtpVerification] = useState<string>('');
    const [activePage, setActivePage] = useState<ActivePage>(loggedIn ? 'Accueil-Contenu' : 'Accueil');
    const [isLoading, setIsLoading] = useState(false);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [isLoadingProfile, setIsLoadingProfile] = useState(false);
    const [refreshReportsTrigger, setRefreshReportsTrigger] = useState(0);

    const phoneNumberForSms = "+243890792431";

    const handleConfirmAndOpenSmsApp = () => {
        window.location.href = `sms:${phoneNumberForSms}`;
        closeModal();
    };

    const SmsConfirmIllustration = () => (
        <div className="text-center">
            <PhoneCall size={64} className="mx-auto text-[#6963FE]" />
            <p className="mt-4 text-lg text-gray-700">Envoyer un rapport rapide par SMS ?</p>
        </div>
    );

    const fetchUserProfile = useCallback(async () => {
        console.log("FETCHING USER PROFILE...");
        setIsLoadingProfile(true);
        try {
            const profile = await getUserProfile();
            setUserProfile(profile);
            console.log("PROFILE FETCHED:", profile);
        } catch (error) {
            console.error("App: Fetch profile error:", error);
        } finally {
            setIsLoadingProfile(false);
        }
    }, []);

    const isMobileOrTablet = useMediaQuery('(max-width: 767px)');

    const handleLogout = () => {
        removeToken();
        setLoggedIn(false);
        toast.success("Déconnexion réussie.");
    };

    const openModal = (type: ModalType) => setModalOpen(type);
    const closeModal = () => {
        setModalOpen(null);
        setIsLoading(false);
    }

    useEffect(() => {
        if (loggedIn) {
            setActivePage('Accueil-Contenu');
            if (!userProfile && !isLoadingProfile) {
                fetchUserProfile();
            }
        } else {
            setActivePage('Accueil');
            setUserProfile(null);
        }
    }, [loggedIn, userProfile, isLoadingProfile, fetchUserProfile]);

    useEffect(() => {
        const isAuth = isAuthenticated();
        if (isAuth !== loggedIn) {
            setLoggedIn(isAuth);
        }
        const handleStorageChange = () => {
            const currentAuth = isAuthenticated();
            setLoggedIn(currentAuth);
        };
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, [loggedIn]);

    const handleNavigate = (pageLabel: string) => {
        if (pageLabel === 'Accueil' && !loggedIn) {
            setActivePage('Accueil');
        } else if (loggedIn && (pageLabel === 'Accueil-Contenu' || pageLabel === 'Rapport-Web' || pageLabel === 'Rapport-SMS' || pageLabel === 'Profil')) {
            setActivePage(pageLabel as ActivePage);
        } else if (pageLabel === '/login' && !loggedIn) {
            openModal('login');
        }
    };

    const renderActivePage = () => {
        if (!loggedIn) {
            return <HeroSection />;
        }
        switch (activePage) {
            case 'Accueil-Contenu':
                return <MainContentPage key={refreshReportsTrigger} refreshTrigger={refreshReportsTrigger} />;
            case 'Rapport-Web':
                return <WebRapportPage />;
            case 'Rapport-SMS':
                return <SmsRapportPage />;
            case 'Profil':
                return (
                    <ProfileCard
                        userProfile={userProfile}
                        onEditProfile={() => openModal('updateProfile')}
                        onOpenCreateReportModal={() => openModal('createReport')}
                    />
                );
            default:
                return <MainContentPage key={refreshReportsTrigger} refreshTrigger={refreshReportsTrigger} />;
        }
    };

    const handleCreateReportSubmit = async (data: CreateReportPayload) => {
        setIsLoading(true);
        try {
            await createReport(data);
            closeModal();
            toast.success("Rapport soumis avec succès !");
            setRefreshReportsTrigger(prev => prev + 1);
        } catch (error) {
            console.error("App: Create report failed", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLoginSubmit = async (data: LoginCredentials) => {
        setIsLoading(true);
        try {
            await loginUser(data);
            setLoggedIn(true);
            closeModal();
        } catch (error) {
            console.error("App: Login failed", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSignupSubmit = async (data: SignupCredentials) => {
        setIsLoading(true);
        try {
            await signupUser(data);
            if (data.phone) {
                setPhoneForOtpVerification(data.phone);
                openModal('verifyOtp');
            } else {
                toast.error("Le numéro de téléphone n'a pas été fourni lors de l'inscription.");
            }
        } catch (error) {
            console.error("App: Signup failed", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRequestOtpSubmit = async (data: RequestPasswordResetPayload) => {
        setIsLoading(true);
        try {
            const response = await requestPasswordReset(data);
            console.log(response.message);
        } catch (error) {
            console.error("App: Request OTP failed", error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const handleResetPasswordWithOtpSubmit = async (data: ResetPasswordPayload) => {
        setIsLoading(true);
        try {
            const response = await resetPasswordWithOtp(data);
            console.log(response.message);
        } catch (error) {
            console.error("App: Reset Password failed", error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdateProfileSubmit = async (data: UpdateUserProfilePayload) => {
        setIsLoading(true);
        try {
            const updatedProfile = await updateUserProfile(data);
            setUserProfile(updatedProfile);
            closeModal();
            toast.success("Profil mis à jour !");
        } catch (error) {
            console.error("App: Update profile failed", error);
        } finally {
            setIsLoading(false);
        }
    };

    const getIllustrationForModal = () => {
        if (modalOpen === 'login') return <LoginIllustration />;
        if (modalOpen === 'signup') return <SignupIllustration />;
        if (modalOpen === 'smsConfirm') return <SmsConfirmIllustration />;
        return null;
    };

    const handleVerifyOtpSubmit = async (formData: { otp: string }) => {
        if (!phoneForOtpVerification) {
            toast.error("Numéro de téléphone manquant. Veuillez réessayer de vous inscrire.");
            openModal('signup');
            return;
        }
        setIsLoading(true);
        try {
            const payload: VerifyOtpPayload = { phone: phoneForOtpVerification, otp: formData.otp };
            await verifyOtpAndLogin(payload);
            setLoggedIn(true);
            closeModal();
            setPhoneForOtpVerification('');
        } catch (error) {
            console.error("App: OTP Verification failed", error);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleResendSignupOtp = async () => {
        if (!phoneForOtpVerification) {
            toast.error("Impossible de renvoyer le code : Numéro de téléphone non trouvé.");
            return;
        }
        toast(`Un nouveau code de vérification serait envoyé à ${phoneForOtpVerification}.`);
    };

    const handleSetPasswordSubmit = async (data: Omit<SetPasswordPayload, 'currentPassword'>) => {
        setIsLoading(true);
        try {
            await setUserPassword({ password: data.password, confirmPassword: data.confirmPassword });
            closeModal();
        } catch (error) {
            console.error("App: Set Password failed", error);
        } finally {
            setIsLoading(false);
        }
    };

    const openSetPasswordModal = () => {
        if (loggedIn) {
            openModal('setPassword');
        } else {
            toast.error("Vous devez être connecté pour définir un mot de passe.");
            openModal('login');
        }
    };

    const getModalTitle = () => {
        if (modalOpen === 'login') return 'Se connecter';
        if (modalOpen === 'signup') return 'Créer un compte';
        if (modalOpen === 'forgotPassword') return 'Réinitialiser le mot de passe';
        if (modalOpen === 'smsConfirm') return 'Envoyer un rapport par SMS';
        if (modalOpen === 'verifyOtp') return 'Vérifiez votre numéro de téléphone';
        if (modalOpen === 'setPassword') return 'Définir le mot de passe de votre compte';
        if (modalOpen === 'updateProfile') return 'Mettre à jour votre profil';
        if (modalOpen === 'createReport') return 'Créer un nouveau rapport d\'incident';
        return '';
    };

    return (
        <div className="relative min-h-screen bg-[#fff] text-gray-800">
            {!loggedIn ? (
                <LoginVerticalNav onLoginClick={() => openModal('login')} onSignupClick={() => openModal('signup')} />
            ) : (
                <VerticalNav
                    activePageLabel={activePage}
                    onNavigate={handleNavigate}
                    userProfile={userProfile}
                    onOpenUpdateProfileModal={() => openModal('updateProfile')}
                    onOpenCreateReportModal={() => openModal('createReport')}
                    isLoadingProfile={isLoadingProfile}
                />
            )}
            <HorizontalNav onOpenSmsConfirmModal={() => openModal('smsConfirm')} />
            <TopMobileNav onOpenSmsConfirmModal={() => openModal('smsConfirm')} />
            <main className={`transition-all duration-300 ease-in-out md:ml-[520px] pb-20 md:pb-0 pt-20 md:pt-0`}>
                {renderActivePage()}

                <CallToAction
                    isLoggedIn={loggedIn}
                    onOpenLoginModal={() => openModal('login')}
                    onOpenSignupModal={() => openModal('signup')}
                    onOpenReportModal={() => openModal('createReport')}
                    isMobileOrTablet={isMobileOrTablet}
                    onLogout={handleLogout}
                    onOpenSetPasswordModal={openSetPasswordModal}
                    onOpenReportSmsModal={() => openModal('smsConfirm')}
                />
                <Modal
                    isOpen={modalOpen !== null}
                    onClose={closeModal}
                    title={getModalTitle()}
                    illustrationNode={getIllustrationForModal()}
                    hideIllustrationOnMobile={true}
                    size={modalOpen === 'updateProfile' || modalOpen === 'createReport' ? '5xl_form' : 'lg'}
                >
                    {modalOpen === 'login' && (
                        <LoginForm onSubmit={handleLoginSubmit} onSwitchToSignup={() => openModal('signup')} onForgotPassword={() => openModal('forgotPassword')} isLoading={isLoading} />
                    )}
                    {modalOpen === 'signup' && (
                        <SignupForm onSubmit={handleSignupSubmit} onSwitchToLogin={() => openModal('login')} isLoading={isLoading} />
                    )}
                    {modalOpen === 'forgotPassword' && (
                        <ForgotPasswordForm onRequestOtp={handleRequestOtpSubmit} onResetPassword={handleResetPasswordWithOtpSubmit} onSwitchToLogin={() => openModal('login')} isLoading={isLoading} />
                    )}
                    {modalOpen === 'smsConfirm' && (
                        <div className="text-center">
                            <p className="text-gray-600 dark:text-gray-300 my-4 text-base">
                                Voulez-vous ouvrir votre application de messagerie pour envoyer un SMS au :
                            </p>
                            <p className="text-xl font-semibold text-gray-800 dark:text-white bg-gray-100 dark:bg-gray-700 p-3 rounded-md text-center tracking-wider my-3">
                                {phoneNumberForSms}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 mb-6">
                                Des frais de messagerie standard peuvent s'appliquer.
                            </p>
                            <div className="flex justify-center space-x-4">
                                <button onClick={closeModal} className="px-6 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center">
                                    <FcCancel size={18} className="mr-2" /> Annuler
                                </button>
                                <button onClick={handleConfirmAndOpenSmsApp} className="px-6 py-2.5 rounded-lg bg-[#6963FE] text-white hover:bg-[#5553e8] transition-colors flex items-center shadow-md">
                                    <CheckCircle size={18} className="mr-2" /> Oui
                                </button>
                            </div>
                        </div>
                    )}
                    {modalOpen === 'verifyOtp' && (
                        <VerifyOtpForm onSubmit={handleVerifyOtpSubmit} isLoading={isLoading} phoneNumber={phoneForOtpVerification} onResendOtp={handleResendSignupOtp} />
                    )}
                    {modalOpen === 'setPassword' && (
                        <SetPasswordForm onSubmit={handleSetPasswordSubmit} isLoading={isLoading} />
                    )}
                    {modalOpen === 'updateProfile' && userProfile && (
                        <UpdateProfileForm currentUserProfile={userProfile} onSubmit={handleUpdateProfileSubmit} isLoading={isLoading} />
                    )}
                    {modalOpen === 'createReport' && userProfile && (
                        <CreateReportForm userId={userProfile.id} onSubmit={handleCreateReportSubmit} isLoading={isLoading} />
                    )}
                </Modal>
            </main>
            <ToastProvider />

            <div className="md:hidden">
                <BottomNav isLoggedIn={loggedIn} onNavigate={handleNavigate} activePageLabel={activePage} />
            </div>
        </div>
    );
}

export default Header;