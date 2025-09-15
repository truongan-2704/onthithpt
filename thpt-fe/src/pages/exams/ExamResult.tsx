import { useParams } from "react-router-dom";

export default function ExamResult() {
  const { id } = useParams();
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Kết quả: {id}</h2>
      <p>Điểm của bạn: (sẽ cập nhật sau)</p>
    </div>
  );
}
