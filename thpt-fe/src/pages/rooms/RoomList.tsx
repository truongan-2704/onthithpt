import { Link } from "react-router-dom";

export default function RoomList() {
  const fakeRooms = [
    { id: "room-math", name: "Phòng Toán" },
    { id: "room-lit", name: "Phòng Văn" },
  ];
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Phòng học</h2>
      <ul className="space-y-2">
        {fakeRooms.map((r) => (
          <li key={r.id} className="border rounded p-2 flex justify-between bg-white">
            <span>{r.name}</span>
            <Link to={`/rooms/${r.id}`} className="text-blue-600 hover:underline">Vào phòng</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
