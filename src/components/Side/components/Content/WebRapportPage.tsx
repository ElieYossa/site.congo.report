import React from 'react';

const WebRapportPage: React.FC = () => {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-6">
        Rapport Web
      </h1>
      <div className="bg-white dark:bg-brand-dark-secondary p-6 rounded-lg shadow">
        <p className="text-gray-700 dark:text-gray-300">
          C'est ici que les utilisateurs peuvent consulter ou soumettre des rapports via un formulaire web.
          Vous auriez généralement un composant de formulaire ici ou une liste des rapports existants.
        </p>
      </div>
    </div>
  );
};

export default WebRapportPage;