import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { SectorPage } from '@/pages/SectorPage';
import { DiagnosticPage } from '@/pages/DiagnosticPage';
import { SolutionsPage } from '@/pages/SolutionsPage';
import { PipelinePage } from '@/pages/PipelinePage';
import { DashboardPage } from '@/pages/DashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/sectores" replace />} />
          <Route path="sectores" element={<SectorPage />} />
          <Route path="diagnostico" element={<DiagnosticPage />} />
          <Route path="soluciones" element={<SolutionsPage />} />
          <Route path="pipeline" element={<PipelinePage />} />
          <Route path="dashboard" element={<DashboardPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
