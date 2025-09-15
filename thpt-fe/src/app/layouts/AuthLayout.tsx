import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="w-full max-w-md border rounded-xl p-6 shadow bg-white">
        <Outlet />
      </div>
    </div>
  );
}
