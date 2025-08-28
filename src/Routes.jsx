import React, { Suspense } from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import PersonalTrainerDemo from './pages/personal-trainer-demo';
import HubHomepage from './pages/hub-homepage';
import PremiumGymDemo from './pages/premium-gym-demo';
import CrossFitClubDemo from './pages/cross-fit-club-demo';
import ModernGymDemo from './pages/modern-gym-demo';
import YogaStudioDemo from './pages/yoga-studio-demo';

// Page loading fallback
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-neutral-50">
    <div className="animate-pulse space-y-4">
      <div className="h-8 w-64 bg-gray-200 rounded"></div>
      <div className="space-y-2">
        <div className="h-4 w-48 bg-gray-200 rounded"></div>
        <div className="h-4 w-56 bg-gray-200 rounded"></div>
      </div>
    </div>
  </div>
);

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <RouterRoutes>
            {/* Define your route here */}
            <Route path="/" element={<HubHomepage />} />
            <Route path="/personal-trainer-demo" element={<PersonalTrainerDemo />} />
            <Route path="/hub-homepage" element={<HubHomepage />} />
            <Route path="/premium-gym-demo" element={<PremiumGymDemo />} />
            <Route path="/cross-fit-club-demo" element={<CrossFitClubDemo />} />
            <Route path="/modern-gym-demo" element={<ModernGymDemo />} />
            <Route path="/yoga-studio-demo" element={<YogaStudioDemo />} />
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
