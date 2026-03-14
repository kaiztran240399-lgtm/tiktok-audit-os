import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './i18n/context';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import ExecutiveOverview from './pages/ExecutiveOverview';
import UnitEconomics from './pages/UnitEconomics';
import GMVSource from './pages/GMVSource';
import AdsPerformance from './pages/AdsPerformance';
import CreativeAudit from './pages/CreativeAudit';
import SKUScaleReadiness from './pages/SKUScaleReadiness';
import DiagnosticEngine from './pages/DiagnosticEngine';
import ActionPlan from './pages/ActionPlan';
import CEOReport from './pages/CEOReport';
import AuditWorkflow from './pages/AuditWorkflow';

export default function App() {
  const [isDemoMode, setIsDemoMode] = useState(true);

  return (
    <LanguageProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div className="min-h-screen bg-gray-50 flex">
          {/* Sidebar */}
          <Sidebar isDemoMode={isDemoMode} onToggleDemo={() => setIsDemoMode(d => !d)} />

          {/* Main Content */}
          <div className="flex-1 ml-64 flex flex-col min-h-screen">
            <Header isDemoMode={isDemoMode} />
            <main className="flex-1 p-8 max-w-[1400px] w-full">
              <Routes>
                <Route path="/" element={<ExecutiveOverview />} />
                <Route path="/unit-economics" element={<UnitEconomics />} />
                <Route path="/gmv-source" element={<GMVSource />} />
                <Route path="/ads-performance" element={<AdsPerformance />} />
                <Route path="/creative-audit" element={<CreativeAudit />} />
                <Route path="/sku-scale" element={<SKUScaleReadiness />} />
                <Route path="/diagnostic" element={<DiagnosticEngine />} />
                <Route path="/action-plan" element={<ActionPlan />} />
                <Route path="/ceo-report" element={<CEOReport />} />
                <Route path="/audit-workflow" element={<AuditWorkflow />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
