import { useState, useEffect, useCallback, useRef } from "react";

export default function useFetch(endpoint, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
  const { immediate = true, ...reqOpts } = options;
  const abortRef = useRef(null);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const fetchData = useCallback(
    async (overridedReqOpts = {}, url = endpoint) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, {
          ...reqOpts,
          ...overridedReqOpts,
          headers,
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Response failed: ${response.status}`);
        }
        const result = response.status === 204 ? true : await response.json();
        setData(result);
        return result;
      } catch (e) {
        if (e.name === "AbortError") {
          return null;
        }
        setError(e);
        return null;
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    },
    [endpoint, JSON.stringify(reqOpts)],
  );

  useEffect(() => {
    if (immediate) {
      fetchData();
    }
    return () => {
      abortRef.current?.abort();
    };
  }, [fetchData, immediate]);

  return { data, loading, error, fetchData };
}
