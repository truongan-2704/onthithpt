import { useParams, Link } from "react-router-dom";

export default function ExamTake() {
  const { id } = useParams();
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Làm bài thi: {id}</h2>
      <p>(Sau này sẽ hiển thị câu hỏi, đồng hồ, lưu bài...)</p>
      <Link to={`/exams/${id}/result`} className="inline-block mt-3 px-3 py-1 bg-black text-white rounded">
        Nộp bài
      </Link>
    </div>
  );
}
