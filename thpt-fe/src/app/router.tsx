import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import StudentDashboard from "../pages/dashboard/StudentDashboard";
import ExamCatalog from "../pages/exams/ExamCatalog";
import ExamTake from "../pages/exams/ExamTake";
import ExamResult from "../pages/exams/ExamResult";
import RoomList from "../pages/rooms/RoomList";
import RoomDetail from "../pages/rooms/RoomDetail";

export const appRouter = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
    ],
  },
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "/dashboard", element: <StudentDashboard /> },
      { path: "/exams", element: <ExamCatalog /> },
      { path: "/exams/:id/take", element: <ExamTake /> },
      { path: "/exams/:id/result", element: <ExamResult /> },
      { path: "/rooms", element: <RoomList /> },
      { path: "/rooms/:id", element: <RoomDetail /> },
    ],
  },
  { path: "*", element: <Navigate to="/dashboard" replace /> },
]);
