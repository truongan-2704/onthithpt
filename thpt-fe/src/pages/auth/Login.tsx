import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Đăng nhập</h1>
      <form className="space-y-2">
        <input className="w-full border rounded px-3 py-2" placeholder="Email" />
        <input className="w-full border rounded px-3 py-2" type="password" placeholder="Mật khẩu" />
        <button className="w-full bg-blue-600 text-white rounded py-2">Đăng nhập</button>
      </form>
      <div className="text-sm">
        Chưa có tài khoản? <Link to="/register" className="underline">Đăng ký</Link>
      </div>
    </div>
  );
}
