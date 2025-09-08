
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;
export const FILE_URL = import.meta.env.VITE_FILE_URL as string;

if (!API_BASE_URL) {
  console.error("VITE_API_BASE_URL is not defined in your .env file");
}