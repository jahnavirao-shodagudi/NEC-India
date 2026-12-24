/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollProgressBar } from './components/ScrollProgress';
import {
  CareersDrawer,
  DetailModal,
  ModalContent,
  RouteScrollManager,
  ScrollToTopButton,
  SearchOverlay,
} from './components/Overlays';
import { HomePage } from './pages/HomePage';
import { SolutionsPage } from './pages/SolutionsPage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { IndustryDetailPage } from './pages/IndustryDetailPage';
import { ManufacturingPage } from './pages/ManufacturingPage';
import { AviationPage } from './pages/AviationPage';
import { ExcellenceCenterUnit } from './pages/ExcellenceCenterUnit';
import { ProductsPage } from './pages/ProductsPage';
import { AboutPage } from './pages/AboutPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { BlogPage } from './pages/BlogPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { InformationPage } from './pages/InformationPage';
import { PressReleasesPage } from './pages/PressReleasesPage';
import { PressRelease20260922 } from './pages/PressRelease20260922';
import { PressRelease20260428 } from './pages/PressRelease20260428';
import { PressRelease20240213 } from './pages/PressRelease20240213';
import { PressReleaseSmartManufacturing } from './pages/PressReleaseSmartManufacturing';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { LanguageCode } from './data/siteData';

const PageTransition: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <>{children}</>;

interface AnimatedRoutesProps {
  onOpenModal: (content: ModalContent) => void;
  onOpenCareers: () => void;
}

const AnimatedRoutes: React.FC<AnimatedRoutesProps> = ({
  onOpenModal,
  onOpenCareers,
}) => {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
    >
      <Routes location={location}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage onOpenModal={onOpenModal} />
            </PageTransition>
          }
        />

        <Route
          path="/solutions"
          element={
            <PageTransition>
              <SolutionsPage />
            </PageTransition>
          }
        />
        <Route
          path="/solutions/excellence-center-unit"
          element={
            <PageTransition>
              <ExcellenceCenterUnit />
            </PageTransition>
          }
        />
        <Route
          path="/solutions/:slug"
          element={
            <PageTransition>
              <SolutionDetailPage />
            </PageTransition>
          }
        />

        <Route
          path="/industries"
          element={
            <PageTransition>
              <IndustriesPage />
            </PageTransition>
          }
        />
        <Route
          path="/industries/manufacturing"
          element={
            <PageTransition>
              <ManufacturingPage onOpenModal={onOpenModal} />
            </PageTransition>
          }
        />
        <Route
          path="/industries/smart-manufacturing"
          element={
            <PageTransition>
              <ManufacturingPage onOpenModal={onOpenModal} />
            </PageTransition>
          }
        />
        <Route
          path="/industries/aviation"
          element={
            <PageTransition>
              <AviationPage onOpenModal={onOpenModal} />
            </PageTransition>
          }
        />
        <Route
          path="/industries/:slug"
          element={
            <PageTransition>
              <IndustryDetailPage />
            </PageTransition>
          }
        />

        <Route
          path="/products"
          element={
            <PageTransition>
              <ProductsPage />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <AboutPage onOpenCareers={onOpenCareers} />
            </PageTransition>
          }
        />
        <Route
          path="/resources"
          element={
            <PageTransition>
              <ResourcesPage onOpenModal={onOpenModal} />
            </PageTransition>
          }
        />
        <Route
          path="/blog"
          element={
            <PageTransition>
              <BlogPage />
            </PageTransition>
          }
        />
        <Route
          path="/blog/:slug"
          element={
            <PageTransition>
              <BlogArticlePage />
            </PageTransition>
          }
        />
        <Route
          path="/case-studies"
          element={
            <PageTransition>
              <CaseStudiesPage />
            </PageTransition>
          }
        />
        <Route
          path="/information"
          element={
            <PageTransition>
              <InformationPage onOpenModal={onOpenModal} />
            </PageTransition>
          }
        />
        <Route
          path="/press-releases"
          element={
            <PageTransition>
              <PressReleasesPage onOpenModal={onOpenModal} />
            </PageTransition>
          }
        />
        <Route
          path="/press/20260922"
          element={
            <PageTransition>
              <PressRelease20260922 />
            </PageTransition>
          }
        />
        <Route
          path="/press/20260428"
          element={
            <PageTransition>
              <PressRelease20260428 />
            </PageTransition>
          }
        />
        <Route
          path="/press/20240213"
          element={
            <PageTransition>
              <PressRelease20240213 />
            </PageTransition>
          }
        />
        <Route
          path="/press/smart-manufacturing-ai"
          element={
            <PageTransition>
              <PressReleaseSmartManufacturing />
            </PageTransition>
          }
        />

        <Route path="/news" element={<Navigate to="/blog" replace />} />

        <Route
          path="/contact"
          element={
            <PageTransition>
              <ContactPage />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition>
              <NotFoundPage />
            </PageTransition>
          }
        />
      </Routes>
    </motion.div>
  );
};

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [searchOpen, setSearchOpen] = useState(false);
  const [careersOpen, setCareersOpen] = useState(false);
  const [modalContent, setModalContent] = useState<ModalContent>(null);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollProgressBar />
        <RouteScrollManager />
        <div className="min-h-screen flex flex-col bg-white text-slate-900">
          <Header
            language={language}
            onLanguageChange={setLanguage}
            onOpenSearch={() => setSearchOpen(true)}
          />

          <main className="flex-1">
            <AnimatedRoutes
              onOpenModal={setModalContent}
              onOpenCareers={() => setCareersOpen(true)}
            />
          </main>

          <Footer
            onOpenLegal={(type) =>
              setModalContent({ kind: 'legal', data: type })
            }
          />

          <SearchOverlay
            open={searchOpen}
            language={language}
            onClose={() => setSearchOpen(false)}
            onSelectModal={setModalContent}
          />

          <DetailModal
            content={modalContent}
            onClose={() => setModalContent(null)}
          />

          <CareersDrawer
            open={careersOpen}
            onClose={() => setCareersOpen(false)}
          />

          <ScrollToTopButton />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
