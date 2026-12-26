import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { WorkspaceApp } from './pages/WorkspaceApp';
import { FeaturesPage } from './pages/FeaturesPage';
import { AdminPage, DemoAdminPage, DemoUserPage } from './pages/DemoPages';
import { AuditPage, DataPage, SecurityPage } from './pages/GovernancePages';
import { ArchitecturePage, PitchDeckPage, PresentationPage } from './pages/DocsPages';

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/app" replace />} />
            <Route path="/app" element={<WorkspaceApp />} />
            <Route path="/app/*" element={<WorkspaceApp />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/demo-user" element={<DemoUserPage />} />
            <Route path="/demo-admin" element={<DemoAdminPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/data" element={<DataPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/presentation" element={<PresentationPage />} />
            <Route path="/pitchdeck" element={<PitchDeckPage />} />
            <Route path="/audit" element={<AuditPage />} />
            <Route path="*" element={<Navigate to="/app" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
