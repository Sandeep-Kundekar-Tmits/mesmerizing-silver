import { useState, useCallback } from 'react';
import useToaster from './useToaster';
import { handleApiErrors } from '@/utilities/ApiErrorHandler';




export const usePostApiCall = (isPassToken = false, suceessMessage = null, toggle = null) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [requestSuccess, setRequestSuccess] = useState(false)
  const { success, error: errorToaster } = useToaster()
  const postData = useCallback(async (url, body, isFormData = false) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const headers = {};

      // Set Content-Type only for JSON (FormData sets its own content-type with boundary)
      if (!isFormData) {
        headers['Content-Type'] = 'application/json';
      }

      // Add authorization token if needed
      if (isPassToken) {
        const token = localStorage.getItem('access_token'); // or your token storage
        headers['Authorization'] = `Bearer ${JSON.parse(token)}`;
      }

      const config = {
        method: 'POST',
        headers,
        body: isFormData ? body : JSON.stringify(body)
      };

      const response = await fetch(url, config);
      const result = await response.json();
      if (!response.ok) {
        setError(result);
        handleApiErrors(result, errorToaster);
        return;
      }
      if (suceessMessage) {
        success(suceessMessage)  // calling toaster
      }
      setData(result);
      setRequestSuccess(true)
      if (toggle) {  // Only call toggle if it exists
        toggle();
      }
      return result;
    } catch (err) {
      setError(err.message || 'Something went wrong');
      return;
    } finally {
      setLoading(false);
    }
  }, [isPassToken]);

  return { postData, data, loading, error, requestSuccess };
};