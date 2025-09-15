export default function Register() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Đăng ký</h1>
      <form className="space-y-2">
        <input className="w-full border rounded px-3 py-2" placeholder="Họ tên" />
        <input className="w-full border rounded px-3 py-2" placeholder="Email" />
        <input className="w-full border rounded px-3 py-2" type="password" placeholder="Mật khẩu" />
        <button className="w-full bg-green-600 text-white rounded py-2">Tạo tài khoản</button>
      </form>
    </div>
  );
}
