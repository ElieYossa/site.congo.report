import React, { useState, useEffect, useCallback } from 'react';
import { FileText, Loader2, Search, Filter, AlertTriangle, MapPin } from 'lucide-react';
import {
  fetchIncidents,
  deleteIncident,
  updateIncident,
  Report,
  fetchIncidentById,
  UpdateReportPayload,
} from '../../../../utils/reportService';
import ReportListItem from '../../ReportCard';
import toast from 'react-hot-toast';
import { Pagination } from 'antd';
import Modal from '../modals/Modal';
import IncidentUpdateForm from '../Auth/IncidentUpdateForm';

interface MainContentPageProps {
  refreshTrigger?: number;
}

const MainContentPage: React.FC<MainContentPageProps> = ({ refreshTrigger }) => {
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmittingUpdate, setIsSubmittingUpdate] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTermInput, setSearchTermInput] = useState('');
  const [activeSearchTerm, setActiveSearchTerm] = useState<string | undefined>(undefined);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const itemsPerPage = 10;
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const loadReports = useCallback(async (page: number, search?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchIncidents(page, itemsPerPage, search);
      setReports(result.reports);
      setTotalItems(result.totalItems);
      setTotalPages(result.totalPages);
      setCurrentPage(result.currentPage);
      if (search !== undefined) {
        setActiveSearchTerm(search === "" ? undefined : search);
      }
    } catch (err: any) {
      setError(err.message || 'Une erreur inattendue est survenue lors du chargement des signalements.');
      setReports([]);
      setTotalItems(0);
      setTotalPages(1);
      setCurrentPage(1);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReports(1, activeSearchTerm);
  }, [refreshTrigger, loadReports, activeSearchTerm]);

  const handlePageChange = (page: number) => {
    loadReports(page, activeSearchTerm);
  };

  const handleSearchApply = () => {
    setCurrentPage(1);
    loadReports(1, searchTermInput === "" ? undefined : searchTermInput);
  };

  const handleSearchInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearchApply();
    }
  };

  const handleViewReportDetails = async (reportId: string) => {
    const reportFromList = reports.find(r => r.id === reportId);
    if (reportFromList) {
      setSelectedReport(reportFromList);
    } else {
      try {
        setIsLoading(true);
        const fetchedReport = await fetchIncidentById(reportId);
        setSelectedReport(fetchedReport);
      } catch (e) {
        toast.error("Impossible de récupérer les détails du signalement.");
      } finally {
        setIsLoading(false);
      }
    }
    setIsDetailModalOpen(true);
  };

  const handleEditReport = (reportId: string) => {
    const reportToEdit = reports.find(r => r.id === reportId);
    setSelectedReport(reportToEdit || null);
    setIsEditModalOpen(true);
  };

  const handleDeleteReport = async (reportId: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce signalement ?')) {
      const originalReports = [...reports];
      setReports(prevReports => prevReports.filter(report => report.id !== reportId));
      setTotalItems(prev => prev - 1);
      try {
        await deleteIncident(reportId);
      } catch (err: any) {
        setReports(originalReports);
        setTotalItems(originalReports.length);
      }
    }
  };

  const handleUpdateSubmit = async (id: string, payload: UpdateReportPayload) => {
    setIsSubmittingUpdate(true);
    try {
      const updatedReportData = await updateIncident(id, payload);
      setReports(prevReports =>
        prevReports.map(r => (r.id === id ? { ...r, ...updatedReportData } : r))
      );
      setIsEditModalOpen(false);
      setSelectedReport(null);
    } catch (error) {
      console.error("Update failed:", error);
    } finally {
      setIsSubmittingUpdate(false);
    }
  };

  const closeDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedReport(null);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedReport(null);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100 dark:bg-brand-dark">
      <header className="sticky top-20 z-30 bg-gray-100 dark:bg-brand-dark p-4 sm:p-6 md:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 dark:text-gray-500" />
            </div>
            <input
              type="text"
              placeholder="Rechercher et appuyer sur Entrée ou le bouton Filtres"
              value={searchTermInput}
              onChange={(e) => setSearchTermInput(e.target.value)}
              onKeyDown={handleSearchInputKeyDown}
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow focus:border-brand-yellow bg-white dark:bg-white text-gray-900 dark:text-gray-800 placeholder-gray-400 dark:placeholder-gray-500"
            />
          </div>
          <button
            onClick={handleSearchApply}
            className="flex items-center justify-center px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 shadow-sm whitespace-nowrap"
          >
            <Filter size={18} className="mr-2" />
            {activeSearchTerm ? 'Appliquer Filtres' : 'Rechercher'}
          </button>
        </div>
      </header>

      <div className="flex-grow overflow-y-auto p-4 sm:p-6 md:p-8">
        {(isLoading && reports.length === 0 && !error) && (
          <div className="flex flex-col items-center justify-center text-center py-20">
            <Loader2 size={52} className="text-brand-yellow animate-spin mb-6" />
            <p className="text-xl text-gray-600 dark:text-gray-400">Chargement des signalements...</p>
          </div>
        )}
        {isLoading && reports.length > 0 && (
          <div className="flex justify-center my-4">
            <Loader2 size={32} className="text-brand-yellow animate-spin" />
          </div>
        )}

        {error && !isLoading && (
          <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 text-red-700 dark:text-red-300 p-6 rounded-lg shadow-md my-10" role="alert">
            <div className="flex">
              <div className="py-1"><AlertTriangle className="h-6 w-6 text-red-500 mr-3" /></div>
              <div>
                <p className="font-bold">Une erreur est survenue</p>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {!isLoading && !error && reports.length === 0 && (
          <div className="text-center py-20 mt-8 bg-white dark:bg-brand-dark-secondary rounded-lg shadow-md">
            <FileText size={72} className="mx-auto text-gray-400 dark:text-gray-500 mb-6" />
            <h3 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-3">Aucun signalement trouvé</h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              {activeSearchTerm ? `Aucun résultat pour "${activeSearchTerm}". Essayez d'autres termes.` : "Il n'y a pas encore de signalements à afficher."}
            </p>
          </div>
        )}

        {!error && reports.length > 0 && (
          <div>
            {reports.map(report => (
              <ReportListItem
                key={report.id}
                report={report}
                onViewDetails={handleViewReportDetails}
                onEdit={handleEditReport}
                onDelete={handleDeleteReport}
              />
            ))}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <Pagination
                  current={currentPage}
                  total={totalItems}
                  pageSize={itemsPerPage}
                  onChange={handlePageChange}
                  showSizeChanger={false}
                  className="custom-pagination"
                />
              </div>
            )}
          </div>
        )}
      </div>

      {selectedReport && isDetailModalOpen && (
        <Modal
          title="Détails du Signalement"
          isOpen={isDetailModalOpen}
          onClose={closeDetailModal}
          size="2xl"
        >
          <>
            {selectedReport.media && (
              <img src={selectedReport.media} alt={selectedReport.title} className="w-full max-h-80 object-contain rounded-md mb-4 bg-gray-100 dark:bg-gray-700" />
            )}
            <h3 className="text-xl sm:text-2xl font-semibold mb-2 text-gray-800 dark:text-white">{selectedReport.title}</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4 whitespace-pre-wrap text-sm sm:text-base">{selectedReport.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div><strong>ID :</strong> <span className="text-gray-600 dark:text-gray-400 break-all">{selectedReport.id}</span></div>
              <div><strong>Catégorie :</strong> <span className="text-gray-600 dark:text-gray-400">{selectedReport.category}</span></div>
              <div><strong>Statut :</strong> <span className="text-gray-600 dark:text-gray-400">{selectedReport.status}</span></div>
              <div><strong>Date de création :</strong> <span className="text-gray-600 dark:text-gray-400">{new Date(selectedReport.createdAt).toLocaleString()}</span></div>
              {selectedReport.statusAt && <div><strong>Date du statut :</strong> <span className="text-gray-600 dark:text-gray-400">{new Date(selectedReport.statusAt).toLocaleString()}</span></div>}
              {selectedReport.latitude && selectedReport.longitude && (
                <div className="md:col-span-2 flex items-center mt-1">
                  <MapPin size={16} className="mr-2 text-brand-yellow flex-shrink-0" />
                  <strong>Localisation :</strong>
                  <span className="text-gray-600 dark:text-gray-400">{selectedReport.latitude}, {selectedReport.longitude}</span>
                  <a
                    href={`https://www.google.com/maps?q=${selectedReport.latitude},${selectedReport.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 underline"
                  >
                    (Voir sur la carte)
                  </a>
                </div>
              )}
            </div>
          </>
        </Modal>
      )}

      {selectedReport && isEditModalOpen && (
        <Modal
          title="Modifier le Signalement"
          isOpen={isEditModalOpen}
          onClose={closeEditModal}
          size="3xl_form"
        >
          <IncidentUpdateForm
            report={selectedReport}
            onSubmit={handleUpdateSubmit}
            onCancel={closeEditModal}
            isSubmitting={isSubmittingUpdate}
          />
        </Modal>
      )}
    </div>
  );
};

export default MainContentPage;