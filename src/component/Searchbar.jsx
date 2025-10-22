import { useState, useEffect } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [budget, setBudget] = useState(5000);
  const [roomType, setRoomType] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Auto fetch suggestions when query is a valid 6-digit pincode
  useEffect(() => {
    if (!/^\d{6}$/.test(query)) {
      setSuggestions([]);
      setErrorMsg("");
      setLoading(false);
      return;
    }

    setLoading(true);
    (async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/location/${query}`);
        if (!res.ok) {
          setSuggestions([]);
          setErrorMsg("❌ No results found");
          setLoading(false);
          return;
        }

        const data = await res.json();
        let arr = [];

        if (data.pincode) {
          // Header (city info)
          arr.push({
            label: `${data.city}, ${data.district}, ${data.state} - ${data.pincode}`,
            state: data.state,
            city: data.city,
            district: data.district,
            pincode: data.pincode,
            isHeader: true,
          });

          // Localities
          if (Array.isArray(data.localities)) {
            data.localities.forEach((loc) =>
              arr.push({
                label: loc.locality,
                state: data.state,
                city: data.city,
                district: data.district,
                pincode: data.pincode,
                lat: loc.lat,
                lng: loc.lng,
                localityId: loc._id,
                isHeader: false,
              })
            );
          }

          setSuggestions(arr);
          setErrorMsg("");
        } else {
          setSuggestions([]);
          setErrorMsg("❌ No results found");
        }
      } catch (err) {
        console.error(err);
        setSuggestions([]);
        setErrorMsg("❌ Error fetching data");
      } finally {
        setLoading(false);
      }
    })();
  }, [query]);

  // Handle "Enter" key for city search
  const handleKeyDown = async (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();

    if (/^\d+$/.test(query) && query.length !== 6) {
      setErrorMsg("❌ Please enter a valid 6-digit pincode");
      setSuggestions([]);
      return;
    }

    if (isNaN(query)) {
      setLoading(true);
      try {
        const res = await fetch(`http://localhost:5000/api/location/${query}`);
        if (!res.ok) throw new Error("No results");

        const data = await res.json();
        if (!Array.isArray(data) || data.length === 0) {
          setSuggestions([]);
          setErrorMsg("❌ No city found");
          return;
        }

        const arr = data.map((city) => ({
          label: `${city.name} (${city.district?.name || ""}, ${city.district?.state?.name || ""})`,
          city: city.name,
          district: city.district?.name || "",
          state: city.district?.state?.name || "",
          isHeader: true,
        }));

        setSuggestions(arr);
        setErrorMsg("");
      } catch (err) {
        console.error(err);
        setSuggestions([]);
        setErrorMsg("❌ Error fetching data");
      } finally {
        setLoading(false);
      }
    }
  };

  // Final search submit
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.({ location: query, budget, roomType });
  };

  return (
    <div className="bg-gray-100 p-4 rounded-lg shadow-md relative">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col md:flex-row gap-2 w-full"
      >
        {/* Location Input */}
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Enter city name or 6-digit pincode"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setErrorMsg("");
              if (isNaN(e.target.value)) setSuggestions([]); // clear when typing city
            }}
            onKeyDown={handleKeyDown}
            className="w-full p-2 border rounded"
          />

          {/* Loader */}
          {loading && (
            <div className="absolute left-0 right-0 bg-white border rounded shadow z-10 p-2 text-gray-600 flex items-center gap-2">
              <svg
                className="animate-spin h-5 w-5 text-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4l3-3-3-3v4a12 12 0 00-12 12h4z"
                ></path>
              </svg>
              Loading…
            </div>
          )}

          {/* Error */}
          {errorMsg && !loading && (
            <div className="absolute left-0 right-0 bg-white border border-red-400 rounded shadow z-10 p-2 text-red-500">
              {errorMsg}
            </div>
          )}

          {/* Suggestions */}
          {!errorMsg && !loading && suggestions.length > 0 && (
            <ul className="absolute left-0 right-0 bg-white border rounded shadow z-10 max-h-60 overflow-y-auto">
              {suggestions.map((s, idx) => (
                <li
                  key={idx}
                  onClick={() => {
                    setQuery(s.label);
                    setSuggestions([]);
                    onSearch?.({
                      state: s.state,
                      city: s.city,
                      district: s.district,
                      pincode: s.pincode || null,
                      locality: s.isHeader ? null : s.label,
                      lat: s.lat,
                      lng: s.lng,
                      budget,
                      roomType,
                    });
                  }}
                  className={`p-2 ${
                    s.isHeader
                      ? "font-semibold bg-gray-50 cursor-pointer"
                      : "hover:bg-gray-100 cursor-pointer"
                  }`}
                >
                  {s.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Budget Slider */}
        <div className="flex-1 flex flex-col justify-center min-w-[150px]">
          <label className="text-sm font-medium text-gray-600">
            Budget: ₹{budget.toLocaleString()}
          </label>
          <input
            type="range"
            min="1000"
            max="50000"
            step="500"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </div>

        {/* Room Type Dropdown */}
        <select
          className="flex-1 p-2 border rounded"
          value={roomType}
          onChange={(e) => setRoomType(e.target.value)}
        >
          <option value="">Room Type</option>
          <option value="Single">Single</option>
          <option value="Shared">Shared</option>
          <option value="Flat">Flat</option>
        </select>

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </form>
    </div>
  );
}
