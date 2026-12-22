import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { CMSProvider, useCMS } from './store/cmsStore';

import { Home } from './pages/Home';
import { Biography } from './pages/Biography';
import { MilitaryCareer } from './pages/MilitaryCareer';
import { Education } from './pages/Education';
import { Gallery } from './pages/Gallery';
import { HonoursAwards } from './pages/HonoursAwards';
import { ResearchPost } from './pages/ResearchPost';
import { Contact } from './pages/Contact';
import { Sitemap } from './pages/Sitemap';

import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminLayout } from './pages/admin/AdminLayout';
import { Dashboard } from './pages/admin/Dashboard';
import { AdminCareer } from './pages/admin/AdminCareer';
import { AdminEducation } from './pages/admin/AdminEducation';
import { AdminPublications } from './pages/admin/AdminPublications';
import { AdminGallery } from './pages/admin/AdminGallery';
import { AdminHonours } from './pages/admin/AdminHonours';
import { AdminEndorsements } from './pages/admin/AdminEndorsements';
import { AdminMessages } from './pages/admin/AdminMessages';
import { CommentModeration } from './pages/admin/CommentModeration';
import { AdminSettings } from './pages/admin/AdminSettings';

const ProtectedAdmin: React.FC = () => {
  const { adminUser } = useCMS();
  if (!adminUser) {
    return <Navigate to="/admin/login" replace />;
  }
  return <AdminLayout />;
};

export default function App() {
  return (
    <ErrorBoundary>
      <CMSProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Portfolio Routes */}
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/biography" element={<Biography />} />
              <Route path="/military-career" element={<MilitaryCareer />} />
              <Route path="/education" element={<Education />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/honours-and-awards" element={<HonoursAwards />} />
              <Route path="/research/:slug" element={<ResearchPost />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/sitemap" element={<Sitemap />} />
            </Route>

            {/* Management CMS Portal */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<ProtectedAdmin />}>
              <Route index element={<Dashboard />} />
              <Route path="career" element={<AdminCareer />} />
              <Route path="education" element={<AdminEducation />} />
              <Route path="publications" element={<AdminPublications />} />
              <Route path="gallery" element={<AdminGallery />} />
              <Route path="honours" element={<AdminHonours />} />
              <Route path="endorsements" element={<AdminEndorsements />} />
              <Route path="messages" element={<AdminMessages />} />
              <Route path="comments" element={<CommentModeration />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CMSProvider>
    </ErrorBoundary>
  );
}
