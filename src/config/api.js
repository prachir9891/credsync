import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Submit a business demo, contact inquiry, or partner onboarding application.
 * Uses configured VITE_API_BASE_URL when available. If no backend endpoint is configured
 * in the current static environment, returns a structured error or local preview response
 * based on environment configuration without fabricating external server confirmation.
 */
export async function submitBusinessInquiry(endpoint, payload) {
  if (!API_BASE_URL) {
    // No backend URL configured: clearly signal simulated/demo validation mode
    // Wait briefly to show realistic loading state, then return explicit demo status
    await new Promise((resolve) => setTimeout(resolve, 650));
    return {
      ok: true,
      mode: 'demo-preview',
      referenceId: `CS-PREVIEW-${Math.floor(100000 + Math.random() * 900000)}`,
      message:
        'Form validation succeeded in frontend preview mode. Connect VITE_API_BASE_URL to persist inquiries to your backend CRM.',
      submittedAt: new Date().toISOString(),
      payload,
    };
  }

  const response = await apiClient.post(endpoint, payload);
  return {
    ok: true,
    mode: 'live-api',
    referenceId: response.data?.referenceId || response.data?.id || 'CONFIRMED',
    message: response.data?.message || 'Your inquiry has been received by our team.',
    submittedAt: response.data?.submittedAt || new Date().toISOString(),
    data: response.data,
  };
}
