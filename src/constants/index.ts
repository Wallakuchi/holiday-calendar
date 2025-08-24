function getParams(
  countryIsoCode: string,
  validFrom = "2023-01-01",
  validTo = "2023-12-31",
  languageIsoCode = "en"
) {
  const params = new URLSearchParams({
    countryIsoCode,
    validFrom,
    validTo,
    languageIsoCode,
  });

  return params;
}

const BASE_URL = "https://openholidaysapi.org";
export const COUNTRY_URL = `${BASE_URL}/Countries`;

export const getHolidaysUrl = (countryIsoCode: string = "DE") => {
  return `${BASE_URL}/PublicHolidays?${getParams(countryIsoCode)}`;
};

export const apiResolveUrl = (apiRoute: string, queryParams?: any): string => {
  let url = `${BASE_URL}${apiRoute}`;

  if (queryParams) {
    url = `${BASE_URL}${apiRoute}?${new URLSearchParams(
      queryParams
    ).toString()}`;
  }

  return url;
};
