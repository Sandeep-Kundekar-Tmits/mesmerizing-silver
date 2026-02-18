import { useState, useCallback } from 'react';
import useToaster from '../useToaster';

export const useCustomGetApi = (isPassToken = false) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { success } = useToaster();

  const getData = useCallback(async (url) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const headers = {};

      // Add authorization token if needed
      if (isPassToken) {
        const token = localStorage.getItem('customer_token'); // or your token storage
        headers['Authorization'] = `Token ${JSON.parse(token)}`;
      }

      const config = {
        method: 'GET',
        headers
      };

      const response = await fetch(url, config);
      const result = await response.json();

      if (!response.ok) {
        setError(result);
        return;
      }
      
      setData(result);
      return result;
    } catch (err) {
      setError(err.message || 'Something went wrong');
      return;
    } finally {
      setLoading(false);
    }
  }, [isPassToken, success]);

  return { getData, data, loading, error };
};