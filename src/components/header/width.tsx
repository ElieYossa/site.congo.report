import { useEffect, useState } from "react";

export const useMediaQuery = (query: string) => {
    const [matches, setMatches] = useState(false);
    useEffect(() => {
        const media = window.matchMedia(query);
        if (media.matches !== matches) {
            setMatches(media.matches);
        }
        const listener = () => setMatches(media.matches);
        window.addEventListener('resize', listener);
        return () => window.removeEventListener('resize', listener);
    }, [matches, query]);
    return matches;
};

export const handleOpenReportModal = (method: 'web' | 'sms') => {
    // Ici, vous déclencheriez l'ouverture d'un modal spécifique pour signaler un incident.
    // Ce modal pourrait avoir un formulaire (web) ou afficher des instructions pour SMS.
    console.log(`Opening report modal with method: ${method}`);
    // Exemple: setModalOpen('reportIncident'); // Si vous avez un modal de signalement
    if (method === 'sms') {
        alert("Pour signaler par SMS, envoyez votre message au +243 XXX XXX XXX. Incluez le type d'incident, lieu, et description.");
    } else {
        // setModalOpen('reportWebForm'); // Ouvrir un modal avec un formulaire web
        alert("Le formulaire de signalement web s'ouvrirait ici.");
    }
  };