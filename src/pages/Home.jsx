import { useState } from "react";
import SearchBar from "../component/Searchbar";
import RoomCard from "../component/Roomcard";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Dummy rooms
  const dummyRooms = [
    {
      id: 1,
      title: "Single Room",
      location: "Dehradun",
      price: 5000,
      type: "Single",
      image:
        "https://images.unsplash.com/photo-1669043962136-224323f6fa1a?q=80&w=687&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Shared Flat",
      location: "Haridwar",
      price: 8000,
      type: "Shared",
      image:
        "https://images.unsplash.com/photo-1746549861507-4a66e81065db?q=80&w=1170&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Luxury Apartment",
      location: "Delhi",
      price: 15000,
      type: "Flat",
      image:
        "https://plus.unsplash.com/premium_photo-1664392116172-814eee819397?q=80&w=989&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "Single Room",
      location: "Dehradun",
      price: 5000,
      type: "Single",
      image:
        "https://images.unsplash.com/photo-1669043962136-224323f6fa1a?q=80&w=687&auto=format&fit=crop",
    },
    {
      id: 5,
      title: "Shared Flat",
      location: "Haridwar",
      price: 8000,
      type: "Shared",
      image:
        "https://images.unsplash.com/photo-1746549861507-4a66e81065db?q=80&w=1170&auto=format&fit=crop",
    },
    {
      id: 6,
      title: "Luxury Apartment",
      location: "Delhi",
      price: 15000,
      type: "Flat",
      image:
        "https://plus.unsplash.com/premium_photo-1664392116172-814eee819397?q=80&w=989&auto=format&fit=crop",
    },
  ];

  // State for filtered rooms
  const [filteredRooms, setFilteredRooms] = useState(dummyRooms);
  const [budgetInput, setBudgetInput] = useState("");

  // Handle search filters (SearchBar)
  const handleSearch = ({ location, budget, roomType }) => {
    const filtered = dummyRooms.filter((room) => {
      const matchLocation =
        !location ||
        room.location.toLowerCase().includes(location.toLowerCase());
      const matchBudget = !budget || room.price <= budget;
      const matchType = !roomType || room.type === roomType;
      return matchLocation && matchBudget && matchType;
    });

    setFilteredRooms(filtered);
  };

  // Handle budget filter button
  const handleBudgetFilter = () => {
    if (!budgetInput) {
      setFilteredRooms(dummyRooms);
      return;
    }
    const filtered = dummyRooms.filter((room) => room.price <= budgetInput);
    setFilteredRooms(filtered);
  };

  return (
    <div className="container mx-auto p-4 space-y-6 relative">
      {/* Slide-in Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-bold">Menu</h2>
          <button
            onClick={() => setMenuOpen(false)}
            className="p-2 rounded-md hover:bg-gray-100 font-semibold"
          >
            Close
          </button>
        </div>

        {/* Drawer Items */}
        <ul className="p-4 space-y-4">
          <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
            Listings
          </li>
          <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
            Premium Listing
          </li>
          <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
            About
          </li>
          <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">
            Feedback Form
          </li>
        </ul>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
        ></div>
      )}

      {/* Search Section */}
      <SearchBar onSearch={handleSearch} />

      {/* Budget Filter */}
      <div className="flex items-center gap-2">
        <input
          type="number"
          placeholder="Enter max budget"
          value={budgetInput}
          onChange={(e) => setBudgetInput(e.target.value)}
          className="border rounded px-3 py-2 w-48"
        />
        <button
          onClick={handleBudgetFilter}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Apply Filter
        </button>
      </div>

      {/* Featured Rooms */}
      <h2 className="text-2xl font-bold">Featured Rooms</h2>
      {filteredRooms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No rooms found matching your search.</p>
      )}
    </div>
  );
}
