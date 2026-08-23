import React from 'react';
import { KneeCareProvider, useKneeCare } from './context/KneeCareContext';
import { Sidebar } from './components/common/Sidebar';
import { TopNavbar } from './components/common/TopNavbar';
import { AiProcessingModal } from './components/common/AiProcessingModal';

// Views
import { LandingPage } from './components/views/LandingPage';
import { LoginView } from './components/views/LoginView';
import { DashboardView } from './components/views/DashboardView';
import { NewAnalysisWizard } from './components/views/NewAnalysisWizard';
import { AiAnalysisView } from './components/views/AiAnalysisView';
import { AnatomicalMeasurementsView } from './components/views/AnatomicalMeasurementsView';
import { OaAnalysisView } from './components/views/OaAnalysisView';
import { ImplantPlanningView } from './components/views/ImplantPlanningView';
import { ThreeDVisualizationView } from './components/views/ThreeDVisualizationView';
import { VirtualImplantFittingView } from './components/views/VirtualImplantFittingView';
import { DoctorReviewView } from './components/views/DoctorReviewView';
import { ReportView } from './components/views/ReportView';
import { PatientHistoryView } from './components/views/PatientHistoryView';
import { ImplantDatabaseView } from './components/views/ImplantDatabaseView';
import { SettingsView } from './components/views/SettingsView';

const MainAppContent: React.FC = () => {
  const { currentView } = useKneeCare();

  // Standalone public pages
  if (currentView === 'landing') {
    return <LandingPage />;
  }

  if (currentView === 'login') {
    return <LoginView />;
  }

  // Clinical Authenticated Workspace Layout
  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'new-analysis':
        return <NewAnalysisWizard />;
      case 'ai-analysis':
        return <AiAnalysisView />;
      case 'measurements':
        return <AnatomicalMeasurementsView />;
      case 'oa-analysis':
        return <OaAnalysisView />;
      case 'implant-planning':
        return <ImplantPlanningView />;
      case '3d-visualization':
        return <ThreeDVisualizationView />;
      case 'virtual-fitting':
        return <VirtualImplantFittingView />;
      case 'doctor-review':
        return <DoctorReviewView />;
      case 'reports':
        return <ReportView />;
      case 'patients':
        return <PatientHistoryView />;
      case 'implant-database':
        return <ImplantDatabaseView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen bg-[#F6F9FC] text-slate-900 overflow-hidden font-sans antialiased">
      {/* Persistent Sidebar */}
      <Sidebar />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <TopNavbar />

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">{renderCurrentView()}</div>
        </main>
      </div>

      {/* Global AI Ingestion Pipeline Modal */}
      <AiProcessingModal />
    </div>
  );
};

export default function App() {
  return (
    <KneeCareProvider>
      <MainAppContent />
    </KneeCareProvider>
  );
}
