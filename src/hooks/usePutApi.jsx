import { useCallback, useState } from "react";
import useToaster from "./useToaster";

export const usePutApi = (isPassToken = false, successMessage = "Updated successfully", toggle = null) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { success } = useToaster();
  
    const putData = useCallback(async (url, body, isFormData = false) => {
      setLoading(true);
      setError(null);
      setData(null);
  
      try {
        const headers = {};
  
        if (!isFormData) {
          headers['Content-Type'] = 'application/json';
        }
  
        if (isPassToken) {
          const token = localStorage.getItem('access_token');
          headers['Authorization'] = `Bearer ${JSON.parse(token)}`;
        }
  
        const config = {
          method: 'PUT',
          headers,
          body: isFormData ? body : JSON.stringify(body)
        };
  
        const response = await fetch(url, config);
        const result = await response.json();
  
        if (!response.ok) {
          setError(result);
          return;
        }
  
        success(successMessage);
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
    }, [isPassToken, successMessage, toggle, success]);
  
    return { putData, data, loading, error };
  };