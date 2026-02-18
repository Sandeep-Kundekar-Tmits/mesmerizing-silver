import { useState, useCallback } from 'react';
import useToaster from './useToaster';

export const useDeleteApiCall = (isPassToken = false, successMessage = "Deleted successfully", toggle = null) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const[isSuccess,setIsSuccess]=useState(false)
  const { success } = useToaster();

  const deleteData = useCallback(async (url) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const headers = {};

      if (isPassToken) {
        const token = localStorage.getItem('access_token');
        headers['Authorization'] = `Bearer ${JSON.parse(token)}`;
      }

      const config = {
        method: 'DELETE',
        headers,
      };

      const response = await fetch(url, config);
      const result = await response.json();

      if (!response.ok) {
        setError(result);
        return false;
      }



      if (response.ok) {
        setIsSuccess(true)
        success(successMessage);
        if (toggle) {
          toggle();
        }
      }
      // setData(result);

      // if (toggle) {
      //   toggle();
      // }
      return result;
    } catch (err) {
      setError(err.message || 'Something went wrong');
      return;
    } finally {
      setLoading(false);
    }
  }, [isPassToken, successMessage, toggle, success]);

  return { deleteData, data, loading, error ,isSuccess};
};


