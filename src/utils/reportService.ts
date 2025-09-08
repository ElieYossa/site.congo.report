import axios from 'axios';
import { toast } from 'react-hot-toast';
import { API_BASE_URL } from './apiConfig';
import { getToken } from './tokenStorage';

const reportApiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

reportApiClient.interceptors.request.use(config => {
  const token = getToken();
  if (token) {
    if (config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
}, error => Promise.reject(error));

export interface CreateReportPayload {
  userId: string;
  title: string;
  description: string;
  category: string;
  media?: string;
  latitude?: number;
  longitude?: number;
}

export interface UpdateReportPayload {
  title?: string;
  description?: string;
  category?: string;
  media?: string;
  latitude?: number;
  longitude?: number;
  status?: string;
}


export interface Report {
  id: string;
  title: string;
  description: string;
  category: string;
  media?: string;
  createdAt: string;
  latitude?: string | number; // Vient du backend
  longitude?: string | number; // Vient du backend
  status: 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'REJECTED' | string; // Statuts du backend
  statusAt?: string; // Vient du backend
  userId?: string; // Vient du backend
  // Champs frontend optionnels s'ils ne viennent pas directement
  location?: string;
  reportedBy?: string; // Peut-être extrait de `user` si l'API inclut les infos de l'utilisateur
}

interface ApiReportItem {
  id: string;
  title: string;
  description: string;
  category: string;
  media: string | null;
  createdAt: string;
  latitude: string | number;
  longitude: string | number;
  status: 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'REJECTED' | string;
  statusAt: string;
  userId?: string;
  // user?: { name: string; /* autres infos user */ } // Si le backend joint l'utilisateur
}

interface FetchIncidentsApiResponse {
  success: boolean;
  message: string;
  data: {
    totalItems: number; // Anciennement 'count'
    rows: ApiReportItem[]; // Anciennement 'rows'
    currentPage: number;
    totalPages: number;
    search?: string;
  };
  status?: number; // Code HTTP
}

interface GenericApiResponse {
  success: boolean;
  message: string;
  data?: any;
  status?: number;
}

export enum IncidentStatus {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  RESOLVED = "RESOLVED",
  REJECTED = "REJECTED",
}


export const createReport = async (payload: CreateReportPayload): Promise<Report> => {
  const toastId = toast.loading('Submitting your report...');
  try {
    const response = await reportApiClient.post<GenericApiResponse>('/report/create', payload);
    if (response.data && response.data.success && response.data.data) {
      toast.success(response.data.message || 'Report submitted successfully!', { id: toastId });
      return response.data.data as Report;
    } else {
      const errorMessage = response.data?.message || 'Failed to submit report.';
      toast.error(errorMessage, { id: toastId });
      throw new Error(errorMessage);
    }
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || error.message || 'Failed to submit report.';
    toast.error(errorMessage, { id: toastId });
    throw new Error(errorMessage);
  }
};

export const fetchIncidents = async (
  page: number = 1,
  limit: number = 10,
  searchTerm?: string
): Promise<{ reports: Report[]; totalItems: number; totalPages: number; currentPage: number }> => {
  let toastId: string | undefined;
  if(!searchTerm) { // Ne pas montrer le loader si c'est une recherche silencieuse/rapide
    toastId = toast.loading('Loading reports...');
  }

  try {
    const params: any = { page, limit };
    if (searchTerm) {
      params.search = searchTerm;
    }
    const response = await reportApiClient.get<FetchIncidentsApiResponse>('/report/incidents', { params });

    if (response.data && response.data.success && response.data.data) {
      if (toastId) toast.dismiss(toastId);
      return {
        reports: response.data.data.rows.map((apiReport): Report => ({
          id: apiReport.id,
          title: apiReport.title,
          description: apiReport.description,
          category: apiReport.category,
          media: apiReport.media || undefined,
          createdAt: apiReport.createdAt,
          latitude: apiReport.latitude,
          longitude: apiReport.longitude,
          status: apiReport.status,
          statusAt: apiReport.statusAt,
          userId: apiReport.userId,
          location: `${apiReport.latitude}, ${apiReport.longitude}`, // Création de la chaîne de localisation
        })),
        totalItems: response.data.data.totalItems,
        totalPages: response.data.data.totalPages,
        currentPage: response.data.data.currentPage,
      };
    } else {
      const errorMessage = response.data?.message || 'Failed to fetch reports.';
      if(toastId) toast.error(errorMessage, { id: toastId }); else toast.error(errorMessage);
      throw new Error(errorMessage);
    }
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || error.message || 'Failed to load reports.';
    if(toastId) toast.error(errorMessage, { id: toastId }); else toast.error(errorMessage);
    throw new Error(errorMessage);
  }
};


export const fetchIncidentById = async (id: string): Promise<Report | null> => {
  const toastId = toast.loading('Loading report details...');
  try {
    const response = await reportApiClient.get<GenericApiResponse>(`/report/incident/${id}`);
    if (response.data && response.data.success && response.data.data) {
      toast.success('Report details loaded.', { id: toastId });
      const apiReport = response.data.data as ApiReportItem;
      return {
        id: apiReport.id,
        title: apiReport.title,
        description: apiReport.description,
        category: apiReport.category,
        media: apiReport.media || undefined,
        createdAt: apiReport.createdAt,
        latitude: apiReport.latitude,
        longitude: apiReport.longitude,
        status: apiReport.status,
        statusAt: apiReport.statusAt,
        userId: apiReport.userId,
        location: `${apiReport.latitude}, ${apiReport.longitude}`,
      };
    } else {
      const errorMessage = response.data?.message || 'Report not found.';
      toast.error(errorMessage, { id: toastId });
      return null;
    }
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || 'Failed to fetch report details.';
    toast.error(errorMessage, { id: toastId });
    throw new Error(errorMessage);
  }
};

export const updateIncident = async (id: string, payload: UpdateReportPayload): Promise<Report> => {
  const toastId = toast.loading('Updating report...');
  try {
    const response = await reportApiClient.put<GenericApiResponse>(`/report/incident/${id}`, payload);
    if (response.data && response.data.success && response.data.data) {
      toast.success(response.data.message || 'Report updated successfully!', { id: toastId });
      return response.data.data as Report;
    } else {
      const errorMessage = response.data?.message || 'Failed to update report.';
      toast.error(errorMessage, { id: toastId });
      throw new Error(errorMessage);
    }
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || error.message || 'Failed to update report.';
    toast.error(errorMessage, { id: toastId });
    throw new Error(errorMessage);
  }
};

export const deleteIncident = async (id: string): Promise<void> => {
  const toastId = toast.loading('Deleting report...');
  try {
    const response = await reportApiClient.delete<GenericApiResponse>(`/report/incident/${id}`);
    if (response.data && response.data.success) {
      toast.success(response.data.message || 'Report deleted successfully!', { id: toastId });
    } else {
      const errorMessage = response.data?.message || 'Failed to delete report.';
      toast.error(errorMessage, { id: toastId });
      throw new Error(errorMessage);
    }
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || error.message || 'Failed to delete report.';
    toast.error(errorMessage, { id: toastId });
    throw new Error(errorMessage);
  }
};