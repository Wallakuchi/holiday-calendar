import { apiResolveUrl } from "../constants";
import { useFetch } from "../hooks/useFetch";

export function useGetHolidays(countryIsoCode: string) {
  const url = apiResolveUrl("/PublicHolidays", {
    countryIsoCode,
    validFrom: "2023-01-01",
    validTo: "2023-12-31",
    languageIsoCode: "en",
  });

  const { data, loading, error } = useFetch(url);

  return { data, loading, error };
}
