export default function RoomCard({ room }) {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg overflow-hidden">
      <img src={room.image} alt={room.title} className="w-full h-48 object-cover"/>
      <div className="p-4">
        <h3 className="text-xl font-semibold">{room.title}</h3>
        <p className="text-gray-600">{room.location}</p>
        <p className="text-blue-600 font-bold">₹{room.price}/month</p>
      </div>
    </div>
  );
}
