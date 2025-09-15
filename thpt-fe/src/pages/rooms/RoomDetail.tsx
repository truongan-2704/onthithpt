import { useParams } from "react-router-dom";

export default function RoomDetail() {
  const { id } = useParams();
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Phòng: {id}</h2>
      <p>(Nội dung phòng, danh sách bài, điểm…)</p>
    </div>
  );
}
