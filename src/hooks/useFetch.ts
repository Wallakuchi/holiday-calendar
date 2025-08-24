import { useEffect, useState } from "react";

export function useFetch(url: string, method: string = "GET") {
  const [data, setData] = useState();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown>();

  useEffect(() => {
    try {
      if (url && method === "GET") {
        setLoading(true);

        (async () => {
          const res = await fetch(url);
          const data = await res.json();

          if (data) {
            setLoading(false);
            setData(data);
          }
        })();
      }
    } catch (error) {
      setError(error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }, [method, url]);

  return { data, loading, error };
}
