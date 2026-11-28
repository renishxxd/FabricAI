import React, { useState, useEffect, useCallback, useRef } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import Dashboard from './pages/Dashboard.jsx';
import NewInspection from './pages/NewInspection.jsx';
import AnalysisResults from './pages/AnalysisResults.jsx';
import About from './pages/About.jsx';
import { checkConnection } from './services/ollamaService.js';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [currentImage, setCurrentImage] = useState(null); // Holds uploaded image object
  const [inspections, setInspections] = useState([]);
  const [ollamaStatus, setOllamaStatus] = useState({
    connected: false,
    checking: false,
    hasModel: false,
    error: null,
  });

  const checkingRef = useRef(false); // Prevent concurrent checks

  // Load session storage on mount
  useEffect(() => {
    const stored = sessionStorage.getItem('fabric_inspections');
    if (stored) {
      try {
        setInspections(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse stored inspections', e);
      }
    }
  }, []);

  // Persist inspections to sessionStorage whenever they change
  useEffect(() => {
    sessionStorage.setItem('fabric_inspections', JSON.stringify(inspections));
  }, [inspections]);

  // Initial Ollama status check on app load
  useEffect(() => {
    refreshOllamaStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refreshOllamaStatus = useCallback(async () => {
    if (checkingRef.current) return; // avoid overlapping checks
    checkingRef.current = true;
    setOllamaStatus((prev) => ({ ...prev, checking: true, error: null }));
    const result = await checkConnection();
    setOllamaStatus({
      connected: result.connected,
      checking: false,
      hasModel: result.hasModel,
      error: result.error || null,
    });
    checkingRef.current = false;
  }, []);

  const handleRefreshStatus = () => {
    refreshOllamaStatus();
  };

  const handleImageSelected = (image) => {
    setCurrentImage(image);
    setActivePage('new-inspection');
  };

  const [selectedInspectionId, setSelectedInspectionId] = useState(null);

  const handleSelectInspection = (insp) => {
    setSelectedInspectionId(insp.id);
    setActivePage('analysis-results');
  };

  const handleAddInspection = (inspection) => {
    const newInsp = { ...inspection, id: Date.now() };
    setInspections((prev) => [newInsp, ...prev]);
    setSelectedInspectionId(newInsp.id);
    setCurrentImage(null);
    setActivePage('analysis-results');
  };

  const activeInspection = inspections.find((i) => i.id === selectedInspectionId) || inspections[0] || null;

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return (
          <Dashboard
            onStartInspection={() => setActivePage('new-inspection')}
            ollamaStatus={ollamaStatus}
            inspections={inspections}
            onSelectInspection={handleSelectInspection}
          />
        );
      case 'new-inspection':
        return (
          <NewInspection
            image={currentImage}
            onImageSelected={handleImageSelected}
            onAddInspection={handleAddInspection}
            ollamaStatus={ollamaStatus}
            setOllamaStatus={setOllamaStatus}
          />
        );
      case 'analysis-results':
        return (
          <AnalysisResults
            inspection={activeInspection}
            onStartNew={() => setActivePage('new-inspection')}
          />
        );
      case 'about':
        return <About />;
      default:
        return (
          <Dashboard
            onStartInspection={() => setActivePage('new-inspection')}
            ollamaStatus={ollamaStatus}
            inspections={inspections}
            onSelectInspection={handleSelectInspection}
          />
        );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden font-sans">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        hasActiveResult={inspections.length > 0}
        inspectionCount={inspections.length}
        ollamaStatus={ollamaStatus}
      />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header
          activePage={activePage}
          ollamaStatus={ollamaStatus}
          onRefreshStatus={handleRefreshStatus}
          isRefreshing={ollamaStatus.checking}
        />
        <main className="flex-1 overflow-y-auto bg-slate-50">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
