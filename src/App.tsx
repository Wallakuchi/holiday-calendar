import { useCallback, useEffect, useState } from "react";
import { useGetHolidays } from "./services/useGetHolidays";
import { useGetCountryLists } from "./services/useGetCountryLists";

export function App() {
  const [holidays, setHolidays] = useState([]);
  const [country, setCountry] = useState([]);
  const [countryCode, setCountryCode] = useState("DE");

  const { data: holidaysData, loading } = useGetHolidays(countryCode);
  const { data: countryLists } = useGetCountryLists();

  useEffect(() => {
    if (holidaysData) {
      setHolidays(holidaysData);
    }

    if (countryLists) {
      setCountry(countryLists);
    }
  }, [countryLists, holidaysData]);

  const handleSelectCountry = useCallback(async (event) => {
    setCountryCode(event.target.value);
  }, []);

  return (
    <div className="flex flex-col gap-y-8 items-center min-h-[100vh] bg-gray-100">
      <h1 className="mt-4 text-xl font-bold">
        Select the Country to see the holidays lists
      </h1>
      <select
        id="country"
        className="border min-w-60 max-h-[50vh] rounded-sm bg-white py-1 px-1"
        onChange={handleSelectCountry}
      >
        {country.map((c) => (
          <option
            value={c.isoCode}
            id={c.id}
            className=""
            key={c.isoCode}
            selected={c.isoCode === "NL" ? true : false}
          >
            {`${c.name[0].text} (${c.isoCode})`}
          </option>
        ))}
      </select>

      {loading && <div>Loading...</div>}
      {!loading && holidays && holidays.length > 0 && (
        <div className="bg-white border min-w-[50vw] p-4 rounded my-4">
          {holidays.map((h) => (
            <ul key={h.id}>
              <li>
                <span className="mx-2 font-bold">-</span>
                <span>{h.startDate}</span>
                <span className="mx-2">--</span>
                <span>{h.name[0].text}</span>
              </li>
            </ul>
          ))}
        </div>
      )}
    </div>
  );
}
