import React from 'react';
import { Sparkles, Phone, Mail, MapPin as LocationPin, MessageCircle } from '../../utils/icons';
import Graphic from '/graphic.png';
import SmsAccessImg from '/sms.png';
import partner01 from '/partners/partner01.png';
import partner02 from '/partners/partner02.png';
import partner03 from '/partners/partner03.png';
import avatar1 from '/profile.png';
import avatar2 from '/profile.png';
import avatar3 from '/profile.png';
import { Check, Facebook } from 'lucide-react';

const partners = [
  { name: 'Africa Union', logo: partner01, url: '#' },
  { name: 'CTIN', logo: partner02, url: '#' },
  { name: 'Ushindi', logo: partner03, url: '#' },
];

const HeroSection: React.FC = () => {
  return (
    <div className="flex flex-col text-gray-800 dark:text-gray-200">
      <div className="flex flex-col justify-center text-gray-800 px-2 md:px-6 lg:px-6 py-8 md:py-24">
        <div className="mb-4">
          <div className="flex items-center text-lg text-brand-yellow mb-3">
            <Sparkles size={24} className="mr-2" />
            <span>Bienvenue sur Congo Report</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Rapporter les réalités locales <br />
            Ensemble{" "}
            <span className="text-brand-yellow relative inline-block">
              pour un avenir meilleur
              <span className="absolute left-0 bottom-0 md:-bottom-2 w-full h-1 md:h-2 bg-brand-yellow"></span>
            </span>
          </h1>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl text-gray-700 text-lg leading-relaxed">
            <p className='mt-6'>
              Chaque jour, des citoyens de la République Démocratique du Congo sont témoins d'événements qui méritent d'être entendus.
              Congo Report est là pour que vous ne restiez pas silencieux.
            </p>
            <ul className="mt-6 space-y-2 text-left max-w-md mx-auto lg:mx-0 text-gray-500">
              {[
                "Une route s'est effondrée dans votre quartier ?",
                "Quelqu'un s'est vu refuser justice ?",
                "Des forêts sont détruites ?",
                "Un cas de corruption ?",
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-gray-500 max-w-xl mx-auto lg:mx-0">
              Nous sommes une plateforme citoyenne conçue pour vous aider à partager des incidents, à faire entendre votre voix et à suivre en toute transparence ce qui est fait.
              Nous croyons au pouvoir des gens ordinaires pour provoquer un réel changement. Parce que la vérité ne doit pas rester cachée.
            </p>
            <p className="mt-4 text-[#6063FC] font-semibold max-w-xl mx-auto lg:mx-0">
              Conçu pour les communautés. Porté par la vérité. Accessible à tous.
            </p>
          </div>

          <div className="relative flex-shrink-0">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full border-2 border-gray-500 flex items-center justify-center text-center">
              <img
                src={Graphic}
                alt="Congo Report"
                className="w-32 h-32 md:w-40 md:h-40 rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col bg-gray-50 justify-center text-gray-800 px-2 md:px-6 lg:px-6 py-8 md:py-24">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-12">

          <div className="w-full md:w-1/2 text-left">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Rejoignez des milliers de citoyens qui utilisent déjà Congo Report pour protéger leurs communautés.
              Connectez-vous ou créez un compte pour accéder à votre tableau de bord personnel, soumettre des rapports et suivre la réponse étape par étape.
            </p>
            <p className="text-xl font-semibold text-gray-900">
              Ensemble, nous rendons les problèmes locaux visibles — et nous plaidons pour une action réelle.
            </p>
          </div>
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-end">
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-3">
                <img
                  src={avatar1}
                  alt="Contributeur 1"
                  className="w-10 h-10 rounded-full border-2 border-brand-dark object-cover"
                />
                <img
                  src={avatar2}
                  alt="Contributeur 2"
                  className="w-10 h-10 rounded-full border-2 border-brand-dark object-cover"
                />
                <img
                  src={avatar3}
                  alt="Contributeur 3"
                  className="w-10 h-10 rounded-full border-2 border-brand-dark object-cover"
                />
                <div className="w-10 h-10 rounded-full bg-brand-yellow flex items-center justify-center text-slate-900 font-semibold text-sm">
                  1K+
                </div>
              </div><br />
              <div>
                <p className="font-semibold text-[#6063FC]">Plus de 1 000 rapports communautaires</p>
                <p className="text-sm text-[#6063FC]">(Vérifiés et examinés)</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="flex flex-col justify-center text-gray-800 px-2 md:px-6 lg:px-6 py-8 md:py-24">
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="md:w-1/2 flex justify-center md:justify-start">
            <img
              src={SmsAccessImg}
              alt="Accès SMS pour Congo Report"
              className="w-full max-w-xs md:max-w-sm h-auto rounded-lg"
            />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <MessageCircle className="w-12 h-12 text-brand-yellow mb-4 mx-auto md:mx-0" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Pas d'Internet ? Pas de problème. <br className="hidden md:inline" />Envoyez simplement un SMS.
            </h2>
            <p className="text-lg text-gray-300 mb-4 leading-relaxed">
              Nous savons que tout le monde n'a pas de smartphone ou d'accès à Internet en permanence.
              C'est pourquoi nous avons rendu Congo Report accessible par SMS — pour que même dans les villages les plus reculés, votre voix puisse être entendue.
            </p>
            <p className="text-lg text-gray-300 mb-4">
              Envoyez-nous un SMS au :
            </p>
            <p className="font-semibold text-brand-yellow text-lg mb-4">
              <span className="color-yellow">+243 890 792 431</span>
            </p>
            <p className="text-sm text-gray-400">
              Dites-nous ce qui s'est passé, où et quand. Nous nous occupons du reste. La transparence ne devrait jamais dépendre de la technologie.
            </p>
          </div>
        </div>
      </div>

      <section className="flex flex-col bg-white justify-center text-gray-800 px-4 md:px-12 lg:px-24 py-16 md:py-24">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">
            Nos précieux partenaires
          </h2>

          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
            {partners.map((partner, index) => (
              <a
                key={index}
                href={partner.url}
                title={partner.name}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 hover:bg-gray-100 rounded-xl shadow-sm hover:shadow-md"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-64 md:h-32 object-contain mx-auto"
                />
                <p className="mt-3 text-sm md:text-base font-medium text-gray-700">
                  {partner.name}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="text-gray-900 py-12 md:py-16 px-6 md:px-12 lg:px-24 bg-gray-200">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold text-[#6063FC] mb-4">Congo Report Media</h3>
            <p className="text-sm leading-relaxed">
              Donner aux citoyens les moyens d'agir pour une République Démocratique du Congo transparente et responsable.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[#6063FC] mb-4">Contactez-nous</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center">
                <Phone size={16} className="mr-2 text-brand-yellow" />
                <a href="tel:+243998868063" className="hover:text-brand-yellow">‪+243 998 868 063‬</a>
              </li>
              <li className="flex items-center">
                <Mail size={16} className="mr-2 text-brand-yellow" />
                <a href="mailto:congoreportmediardc@gmail.com" className="hover:text-brand-yellow">congoreportmediardc@gmail.com</a>
              </li>
              <li className="flex items-center">
                <LocationPin size={16} className="mr-2 text-brand-yellow" />
                <span>Goma, RDCongo</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[#6063FC] mb-4">Suivez-nous</h3>
            <a
              href="https://web.facebook.com/CongoReportMedia"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-brand-yellow hover:text-yellow-300 transition-colors"
              aria-label="Congo Report Media sur Facebook"
            >
              <Facebook size={24} className="mr-2" />
              <span>Facebook</span>
            </a>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Congo Report Media. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

export default HeroSection;