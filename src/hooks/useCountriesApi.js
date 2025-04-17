import { useState, useEffect, useMemo, useCallback } from "react";
import axios, { CanceledError } from "axios";

const API_BASE_URL = "https://67fce7181f8b41c8168804f6.mockapi.io/";

export const useCountriesApi = (initialPage = 1, initialFilter) => {
  const [countries, setCountries] = useState([]);
  const [filters, setFilters] = useState(initialFilter ?? {});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState({ status: null, message: null });
  const [paginationInfo, setPaginationInfo] = useState({
    currentPage: initialPage,
    count: 0,
    pages: 0,
  });

  const fetchCountries = useCallback(
    async (abortSignal) => {
      try {
        setLoading(true);
        setError(undefined);

        const requestUrl = `${API_BASE_URL}/countries`;
        const response = await axios.get(requestUrl, {
          signal: abortSignal,
        });
        let countries = response.data;

        countries = countries.filter(
          (country) =>
            !filters.name ||
            country.name.toLowerCase().includes(filters.name.toLowerCase())
        );

        const pages = Math.ceil(countries.length / 10);
        const currentPage = Math.min(
          Math.max(paginationInfo.currentPage, 1),
          pages
        );
        const paginatedCountries = countries.slice(
          (currentPage - 1) * 10,
          (currentPage - 1) * 10 + 10
        );

        setCountries(paginatedCountries);
        setPaginationInfo(() => ({
          currentPage,
          count: countries.length,
          pages,
        }));
        setLoading(false);
      } catch (err) {
        if (err instanceof CanceledError) {
          console.log("Request canceled:", err.message);
          setCountries([]);
          return;
        }

        const axiosError = err;
        setError({
          status: axiosError.response?.status ?? 500,
          message: axiosError.message || "An unknown error occurred",
        });
        setCountries([]);
      }

      setLoading(false);
    },
    [filters, paginationInfo.currentPage]
  );

  const goToPage = useCallback(
    (page) => {
      if (page >= 1 && page <= paginationInfo.pages) {
        setPaginationInfo((prev) => ({ ...prev, currentPage: page }));
      }
    },
    [paginationInfo]
  );

  const goToNextPage = useCallback(() => {
    if (paginationInfo.currentPage < paginationInfo.pages) {
      setPaginationInfo((prev) => ({
        ...prev,
        currentPage: prev.currentPage + 1,
      }));
    }
  }, [paginationInfo.currentPage, paginationInfo.pages]);

  const goToPrevPage = useCallback(() => {
    if (paginationInfo.currentPage > 1) {
      setPaginationInfo((prev) => ({
        ...prev,
        currentPage: prev.currentPage - 1,
      }));
    }
  }, [paginationInfo.currentPage]);

  const filterCountries = useCallback((name) => {
    setPaginationInfo((prev) => ({ ...prev, currentPage: 1 }));
    setFilters({ name });
  }, []);

  const clearFilters = useCallback(() => {
    setPaginationInfo((prev) => ({ ...prev, currentPage: 1 }));
    setFilters({});
  }, []);

  const deleteCountry = useCallback(
    async (id) => {
      setLoading(true);
      await axios.delete(`${API_BASE_URL}/countries/${id}`).catch((e) => {
        console.error(e);
      });
      fetchCountries();
    },
    [setLoading, fetchCountries]
  );

  useEffect(() => {
    const abortController = new AbortController();
    void fetchCountries(abortController.signal);

    return () => {
      abortController.abort();
    };
  }, [paginationInfo.currentPage, filters, fetchCountries]);

  return useMemo(() => {
    return {
      countries,
      paginationInfo,
      loading,
      error,
      filters,
      filterCountries,
      deleteCountry,
      clearFilters,
      goToNextPage,
      goToPrevPage,
      goToPage,
    };
  }, [
    countries,
    paginationInfo,
    loading,
    error,
    filters,
    filterCountries,
    deleteCountry,
    clearFilters,
    goToNextPage,
    goToPrevPage,
    goToPage,
  ]);
};
