import React from 'react';
import { MapPin, Tag, CalendarDays, ImageOff, MoreHorizontal, ExternalLink } from 'lucide-react'; // Ajout de ExternalLink
import { AlertTriangle, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Popover, Button as AntButton } from 'antd';
import { Report } from '../../utils/reportService'; // Assurez-vous que le chemin est correct

const getStatusStyles = (status: Report['status']) => {
  // ... (votre fonction getStatusStyles reste la même)
  switch (status) {
    case 'PENDING':
      return {
        bgColor: 'bg-blue-100 dark:bg-blue-700/60',
        textColor: 'text-blue-700 dark:text-blue-200',
        icon: <AlertTriangle size={14} className="mr-1.5" />,
        label: 'En attente'
      };
    case 'IN_PROGRESS':
      return {
        bgColor: 'bg-yellow-100 dark:bg-yellow-700/60',
        textColor: 'text-yellow-700 dark:text-yellow-200',
        icon: <Clock size={14} className="mr-1.5" />,
        label: 'En cours'
      };
    case 'RESOLVED':
      return {
        bgColor: 'bg-green-100 dark:bg-green-700/60',
        textColor: 'text-green-700 dark:text-green-200',
        icon: <CheckCircle size={14} className="mr-1.5" />,
        label: 'Résolu'
      };
    case 'REJECTED':
      return {
        bgColor: 'bg-red-100 dark:bg-red-700/60',
        textColor: 'text-red-700 dark:text-red-200',
        icon: <XCircle size={14} className="mr-1.5" />,
        label: 'Rejeté'
      };
    default:
      return {
        bgColor: 'bg-gray-100 dark:bg-gray-700/60',
        textColor: 'text-gray-700 dark:text-gray-200',
        icon: <AlertTriangle size={14} className="mr-1.5" />,
        label: status || 'Inconnu'
      };
  }
};

interface ReportListItemProps {
  report: Report;
  onViewDetails: (reportId: string) => void;
  onEdit?: (reportId: string) => void;
  onDelete?: (reportId: string) => void;
}

const ReportListItem: React.FC<ReportListItemProps> = ({ report, onViewDetails, onEdit, onDelete }) => {
  const { bgColor, textColor, icon: statusIcon, label: statusLabel } = getStatusStyles(report.status);
  const displayTitle = report.title || report.description.substring(0, 70) + (report.description.length > 70 ? '...' : '');
  const shortDescription = report.description.substring(0, 100) + (report.description.length > 100 ? '...' : '');
  const formattedDate = new Date(report.createdAt).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  const reportActionsContent = (
    <div className="flex flex-col space-y-1 p-1">
      <AntButton type="text" onClick={() => onViewDetails(report.id)} className="!text-left !w-full !justify-start !text-gray-700 dark:!text-gray-200 hover:!bg-gray-100 dark:hover:!bg-gray-700 !px-2 !py-1.5">Voir Détails</AntButton>
      {onEdit && <AntButton type="text" onClick={() => onEdit(report.id)} className="!text-left !w-full !justify-start !text-gray-700 dark:!text-gray-200 hover:!bg-gray-100 dark:hover:!bg-gray-700 !px-2 !py-1.5">Modifier</AntButton>}
      {onDelete && <AntButton type="text" danger onClick={() => onDelete(report.id)} className="!text-left !w-full !justify-start hover:!bg-red-50 dark:hover:!bg-red-900/50 !px-2 !py-1.5">Supprimer</AntButton>}
    </div>
  );

  return (
    <div className="bg-white dark:bg-brand-dark-secondary rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col sm:flex-row mb-6 mt-10">
      <div className="sm:w-1/3 md:w-1/4 lg:w-1/5 flex-shrink-0 bg-gray-50 dark:bg-gray-800">
        {report.media ? (
          <img
            src={report.media}
            alt={displayTitle}
            className="w-full h-48 sm:h-full object-cover"
            onClick={() => onViewDetails(report.id)}
            style={{ cursor: 'pointer' }}
          />
        ) : (
          <div
            className="w-full h-48 sm:h-full flex items-center justify-center text-gray-400 dark:text-gray-500"
            onClick={() => onViewDetails(report.id)}
            style={{ cursor: 'pointer' }}
          >
            <ImageOff size={48} />
          </div>
        )}
      </div>

      {/* Colonne Contenu */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between">
        <div> {/* Conteneur pour le contenu supérieur */}
          <div className="flex justify-between items-start mb-2">
            <span className={`px-3 py-1 text-xs font-semibold inline-flex items-center rounded-full ${bgColor} ${textColor}`}>
              {statusIcon}
              {statusLabel}
            </span>
            {(onEdit || onDelete) && (
              <Popover
                content={reportActionsContent}
                trigger="click"
                placement="bottomRight"
                arrow={{ pointAtCenter: true }}
              >
                <button className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 -mr-2">
                  <MoreHorizontal size={20} />
                </button>
              </Popover>
            )}
          </div>

          <h3
            className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white mb-1 leading-tight hover:text-brand-yellow dark:hover:text-brand-yellow cursor-pointer transition-colors"
            onClick={() => onViewDetails(report.id)}
          >
            {displayTitle}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 leading-relaxed max-h-20 overflow-hidden"> {/* Limiter la hauteur */}
            {shortDescription}
          </p>

          <div className="space-y-1.5 text-xs text-gray-500 dark:text-gray-400 mb-3">
            <div className="flex items-center">
              <Tag size={14} className="mr-2 text-gray-400 dark:text-gray-500 flex-shrink-0" />
              <span>Catégorie: <span className="font-medium text-gray-700 dark:text-gray-300">{report.category}</span></span>
            </div>
            {report.latitude && report.longitude && (
              <div className="flex items-center">
                <MapPin size={14} className="mr-2 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                <span>Lieu: </span>
                {/* Lien "Voir sur la carte" */}
                <a
                  href={`https://www.google.com/maps?q=${report.latitude},${report.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline inline-flex items-center"
                  title="Ouvrir dans Google Maps"
                >
                  Voir sur la carte
                  <ExternalLink size={12} className="ml-1" />
                </a>
              </div>
            )}
          </div>
        </div> {/* Fin du conteneur pour le contenu supérieur */}

        {/* Pied de la carte (Par, Date) */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-3 mt-auto"> {/* mt-auto pousse ce bloc vers le bas */}
          <span>
            Status: <span
              className={`font-medium ${report.status === 'PENDING'
                  ? 'text-yellow-500'
                  : report.status === 'RESOLVED'
                    ? 'text-green-600'
                    : 'text-gray-600 dark:text-gray-300'
                }`}
            >
              {report.status || 'Anonyme'}
            </span>

          </span>
          <div className="flex items-center mt-2 sm:mt-0">
            <CalendarDays size={14} className="mr-1.5" />
            <span>{formattedDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportListItem;