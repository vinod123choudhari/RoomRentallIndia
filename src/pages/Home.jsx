import SearchBar from "../component/Searchbar";
import RoomCard from "../component/Roomcard";

export default function Home() {
  const dummyRooms = [
    {id:1, title:"Single Room", location:"Delhi", price:"5000", image:"https://via.placeholder.com/300"},
    {id:2, title:"Shared Flat", location:"Mumbai", price:"8000", image:"https://via.placeholder.com/300"}
  ];

  return (
    <div className="container mx-auto p-4 space-y-6">
      <SearchBar onSearch={()=>{}} />
      <h2 className="text-2xl font-bold">Featured Rooms</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {dummyRooms.map(room => (
          <RoomCard key={room.id} room={room}/>
        ))}
      </div>
    </div>
  );
}
