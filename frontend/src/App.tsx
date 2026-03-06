import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./style.css";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { DashboardPage } from "./pages/DashboardPage";
import { RoutesPage } from "./pages/RoutesPage";
import { BuyPassPage } from "./pages/BuyPassPage";
import { MyPassesPage } from "./pages/MyPassesPage";
import { PassDetailPage } from "./pages/PassDetailPage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { AdminRoutesPage } from "./pages/admin/AdminRoutesPage";
import { AdminPassTypesPage } from "./pages/admin/AdminPassTypesPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/routes" element={<RoutesPage />} />
        <Route path="/buy-pass" element={<BuyPassPage />} />
        <Route path="/my-passes" element={<MyPassesPage />} />
        <Route path="/passes/:id" element={<PassDetailPage />} />

        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="/admin/routes" element={<AdminRoutesPage />} />
        <Route path="/admin/pass-types" element={<AdminPassTypesPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

