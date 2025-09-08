import React from 'react';

const SmsRapportPage: React.FC = () => {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-6">
        Rapport SMS
      </h1>
      <div className="bg-white dark:bg-brand-dark-secondary p-6 rounded-lg shadow">
        <p className="text-gray-700 dark:text-gray-300">
          Informations sur le signalement par SMS, instructions, ou éventuellement un journal des rapports SMS reçus (si applicable).
        </p>
        <div className="mt-4 bg-gray-100 dark:bg-gray-700 p-4 rounded-md">
            <p className="font-semibold text-gray-800 dark:text-white">Pour signaler par SMS, envoyez votre message à :</p>
            <p className="text-lg text-[#6963FE] font-mono mt-1">+243 890 792 431</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Incluez des détails comme le type d'incident, le lieu et une brève description.</p>
        </div>
      </div>
    </div>
  );
};

export default SmsRapportPage;