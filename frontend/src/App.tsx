import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Services from "./pages/Services";
import Publications from "./pages/Publications";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./dashboard/Dashboard";
import Traitements from "./dashboard/Traitements";
import Campagnes from "./dashboard/Campagnes";
import Annonces from "./dashboard/Annonces";
import ReseauxSociaux from "./dashboard/ReseauxSociaux";
import AssistantIA from "./dashboard/AssistantIA";
import Utilisateurs from "./dashboard/Utilisateurs";
import Parametres from "./dashboard/Parametres";
import PublicationComposer from "./dashboard/PublicationComposer";
import { isAuthenticated } from "./auth";

function ProtectedDashboard({ children }: { children: ReactNode }) {
  const location = useLocation();

  if (!isAuthenticated()) {
    return <Navigate to="/connexion" replace state={{ from: location }} />;
  }

  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/actualites" element={<Publications />} />
      <Route path="/annonces" element={<Publications announcementsOnly />} />
      <Route path="/connexion" element={<Login />} />

      <Route path="/dashboard" element={<ProtectedDashboard><DashboardLayout /></ProtectedDashboard>}>
        <Route index element={<Dashboard />} />
        <Route path="traitements" element={<Traitements />} />
        <Route path="campagnes" element={<Campagnes />} />
        <Route path="annonces" element={<Annonces />} />
        <Route path="reseaux-sociaux" element={<ReseauxSociaux />} />
        <Route path="assistant-ia" element={<AssistantIA />} />
        <Route path="utilisateurs" element={<Utilisateurs />} />
        <Route path="parametres" element={<Parametres />} />
        <Route path="annonces/creer" element={<PublicationComposer section="annonces" />} />
        <Route path="campagnes/creer" element={<PublicationComposer section="campagnes" />} />
        <Route path="traitements/creer" element={<PublicationComposer section="traitements" />} />
        <Route path="reseaux-sociaux/creer" element={<PublicationComposer section="reseaux-sociaux" />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}