import { useState, useCallback } from 'react';
import useToaster from '../useToaster';

export const useCustomDeleteApi = (isPassToken = false, successMessage = "Success", toggle = null) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { success } = useToaster();

  const deleteData = useCallback(async (url) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const headers = {};

      // Add authorization token if needed
      if (isPassToken) {
        const token = localStorage.getItem('customer_token');
        headers['Authorization'] = `Token ${JSON.parse(token)}`;
      }

      const config = {
        method: 'DELETE',
        headers
      };

      const response = await fetch(url, config);
      
      // For DELETE, the response might be empty, so we shouldn't always try to parse JSON
      let result;
      try {
        result = await response.json();
      } catch {
        result = null;
      }

      if (!response.ok) {
        setError(result || { message: 'Failed to delete' });
        return;
      }

      success(successMessage);  // calling toaster
      setData(result);
      if (toggle) {
        toggle();
      }
      return result;
    } catch (err) {
      setError(err.message || 'Something went wrong');
      return;
    } finally {
      setLoading(false);
    }
  }, [isPassToken, success, toggle]);

  return { deleteData, data, loading, error };
};