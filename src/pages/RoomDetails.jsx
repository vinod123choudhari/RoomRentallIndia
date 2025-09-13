import { useParams } from "react-router-dom";

export default function RoomDetails() {
  const { id } = useParams();
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold">Room Details - {id}</h2>
      <p>Full details of this room will be displayed here.</p>
    </div>
  );
}
