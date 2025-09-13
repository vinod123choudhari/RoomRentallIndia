import { useState, useEffect } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [budget, setBudget] = useState(5000);
  const [roomType, setRoomType] = useState("");
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  // load state + city list once
useEffect(() => {
    // public/data.json में आपका JSON file है
    fetch("/data.json")
      .then((res) => res.json())
      .then((json) => {
        // json.data एक array of arrays है
        // हर row[0] = State name
        const onlyStates = json.data.map((row) => row[0]);
        setStates(onlyStates);
      })
      .catch((err) => console.error("Error fetching JSON:", err));
  }, []);

  // filter suggestions based on query
  useEffect(() => {
    if (!query) {
      setSuggestions([]);
      return;
    }

    // pincode check
    if (/^\d{3,6}$/.test(query)) {
      (async () => {
        const res = await fetch(`https://api.postalpincode.in/pincode/${query}`);
        const data = await res.json();
        console.log(data);
        if (data[0]?.Status === "Success" && data[0]?.PostOffice) {
          setSuggestions(
            data[0].PostOffice.map((po) => ({
              label: `${po.Name}, ${po.District}, ${po.State} - ${po.Pincode}`,
              state: po.State,
              city: po.District,
              pincode: po.Pincode,
            }))
          );
          console.log(setSuggestions3q)
        } else {
          setSuggestions([]);
        }
      })();
      return;
    }

    // states + cities
    const filteredStates = states
      .filter((s) => s.state_name.toLowerCase().includes(query.toLowerCase()))
      .map((s) => ({
        label: s.state_name,
        state: s.state_name,
        city: "",
      }));

    const filteredCities = cities
      .filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 15)
      .map((c) => ({
        label: `${c.name}, ${c.state_name}`,
        state: c.state_name,
        city: c.name,
      }));

    setSuggestions([...filteredStates, ...filteredCities]);
  }, [query, states, cities]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // you now have state, city, pincode from suggestion if needed
    onSearch?.({ location: query, budget, roomType });
  };

  return (
    <div className="bg-gray-100 p-4 rounded-lg shadow-md relative">
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-2 w-full">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="State / City / Pincode"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full p-2 border rounded"
          />
          {suggestions.length > 0 && (
            <ul className="absolute left-0 right-0 bg-white border rounded shadow z-10 max-h-60 overflow-y-auto">
              {suggestions.map((s, idx) => (
                <li
                  key={idx}
                  onClick={() => {
                    // fill state/city info when clicked
                    setQuery(s.label);
                    setSuggestions([]);
                    // also you can directly pass to onSearch:
                    onSearch?.({
                      location: s.label,
                      state: s.state,
                      city: s.city,
                      pincode: s.pincode,
                      budget,
                      roomType,
                    });
                  }}
                  className="p-2 hover:bg-gray-100 cursor-pointer"
                >
                  {s.label}
                </li>
              ))}
            </ul>
          )}
        </div>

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

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Search
        </button>
      </form>
    </div>
  );
}
