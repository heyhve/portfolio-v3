import { BrowserRouter, Route, Routes } from "react-router";
import {
  ContactPage,
  HomePage,
  ProfilePage,
  ProjectsPage,
  ProjectPage,
  projects,
  SiteFrame,
} from "./PortfolioSite";
import "./portfolio.css";

export default function App() {
  return (
    <BrowserRouter>
      <PortfolioRoutes />
    </BrowserRouter>
  );
}

export function PortfolioRoutes() {
  return (
    <SiteFrame>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<ProfilePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        {projects.map(project => (
          <Route key={project.slug} path={`/projects/${project.slug}`} element={<ProjectPage project={project} />} />
        ))}
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </SiteFrame>
  );
}
