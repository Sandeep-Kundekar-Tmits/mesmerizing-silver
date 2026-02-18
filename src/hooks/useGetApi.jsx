import { useRouter } from 'next/navigation';
import { useState, useCallback } from 'react';
export const useGetApiCall = (isPassToken = false) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter()

  const apifunc = useCallback(async (url) => {
    setLoading(true);
    setError(null);
    setData(null);
    const fetchOptions = {

      ...(isPassToken && { // Only spread if `isPassToken` is true
        headers: {
          'Authorization': `Bearer ${JSON.parse(localStorage.getItem("access_token"))}`,
          'Content-Type': 'application/json'
        }
      })
    };
    try {
      const response = await fetch(url, fetchOptions);
      const result = await response.json();


      if (response.status === 403) {
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('access_token');
        router.push("/ms-admin")
      }
      if (!response.ok) {
        throw new Error(result.message || 'GET request failed');
      }

      setData(result);
      return result;
    } catch (err) {
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { apifunc, data, loading, error };
};