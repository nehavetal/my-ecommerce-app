import { createContext, useEffect, useState, useCallback, useMemo } from "react";
import axios from "axios";

export const ThemeContext = createContext();
//manages global state
function ThemeProvider({ children }) {
  const [profile, setProfile] = useState([]);
  const [url, setUrl] = useState("http://localhost:8080/product/getp");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
//useCallback hook ensures that fetchData is not recreated on every render
  const fetchData = useCallback(async (endpoint) => {
    try {
      setLoading(true);
      setError(null); 
      const response = await axios.get(endpoint);

      setProfile(Array.isArray(response.data) ? response.data : [response.data]);
    } catch (err) {
      console.error("API error:", err);
      setError(err.response?.data || err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  const searchName = useCallback(
    (proName) => {
      if (!proName) return; 
      fetchData(`http://localhost:8080/product/search?name=${encodeURIComponent(proName)}`);
    },
    [fetchData]
  );

  useEffect(() => {
    fetchData(url);
  }, [url, fetchData]);

  const contextValue = useMemo(() => ({
    profile,
    setProfile, 
    setUrl, 
    searchName,
    loading,
    error,
  }), [profile, loading, error, searchName]);

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
}

export default ThemeProvider;
