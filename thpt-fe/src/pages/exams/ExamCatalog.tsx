import { Link } from "react-router-dom";

export default function ExamCatalog() {
  const fakeExams = [
    { id: "math-2023", title: "Đề Toán 2023", durationMin: 90 },
    { id: "lit-2023", title: "Đề Ngữ văn 2023", durationMin: 120 },
  ];
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Danh sách đề thi</h2>
      <ul className="grid md:grid-cols-2 gap-4">
        {fakeExams.map((e) => (
          <li key={e.id} className="border rounded p-4 bg-white shadow-card">
            <div className="font-medium">{e.title}</div>
            <div className="text-sm opacity-70">{e.durationMin} phút</div>
            <Link to={`/exams/${e.id}/take`} className="inline-block mt-3 px-3 py-1 border rounded">
              Làm ngay
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
