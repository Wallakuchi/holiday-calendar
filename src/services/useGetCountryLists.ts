import { apiResolveUrl } from "../constants";
import { useFetch } from "../hooks/useFetch";

export function useGetCountryLists() {
  const url = apiResolveUrl("/Countries");

  const { data, loading, error } = useFetch(url);

  return { data, loading, error };
}
