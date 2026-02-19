import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar'; 
import Hero from './components/Hero';
import MediaIntelligence from './components/MediaIntelligence';
import AnalysisResults from './components/AnalysisResults';
import Infrastructure from './components/Infrastructure';
import Sidebar from './components/Sidebar';
import DashboardHome from './components/DashboardHome';
import Research from './components/Research';
import ThreatDefense from './components/ThreatDefense';
import BlockchainIntegrity from './components/BlockchainIntegrity';
import AccessControl from './components/AccessControl';
import Settings from './components/Settings';
import FraudCompliance from './components/FraudCompliance';
import Billing from './components/Billing';
import BillingCheckout from './components/BillingCheckout';
import ContactSales from './components/ContactSales';
import SocialIntegrations from './components/SocialIntegrations';
import CommandPalette from './components/CommandPalette';
import { AppView, ScanResult } from './types';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Bell, ChevronRight, Home, Menu, X, LogOut } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string>('Analyst');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleScanComplete = (result: ScanResult) => {
    setScanResult(result);
    setCurrentView(AppView.FORENSICS);
  };

  const handleStart = () => {
    setCurrentView(AppView.DASHBOARD);
  };

  const getBreadcrumbs = () => {
    const path = [{ label: 'Home', view: AppView.DASHBOARD }];
    
    // Map views to breadcrumb trails
    switch (currentView) {
        case AppView.MEDIA_INTEL: path.push({ label: 'Detection Center', view: AppView.MEDIA_INTEL }); break;
        case AppView.FORENSICS: 
             path.push({ label: 'Detection Center', view: AppView.MEDIA_INTEL });
             path.push({ label: 'Forensic Lab', view: AppView.FORENSICS }); 
             break;
        case AppView.THREAT_DEFENSE: path.push({ label: 'Threat Intelligence', view: AppView.THREAT_DEFENSE }); break;
        case AppView.RESEARCH: path.push({ label: 'Research', view: AppView.RESEARCH }); break;
        case AppView.BLOCKCHAIN: path.push({ label: 'Authenticity & Provenance', view: AppView.BLOCKCHAIN }); break;
        case AppView.SOCIAL_INTEGRATIONS: path.push({ label: 'Social Shield', view: AppView.SOCIAL_INTEGRATIONS }); break;
        case AppView.FRAUD_COMPLIANCE: path.push({ label: 'Fraud & Compliance', view: AppView.FRAUD_COMPLIANCE }); break;
        case AppView.INFRASTRUCTURE: path.push({ label: 'Infrastructure', view: AppView.INFRASTRUCTURE }); break;
        case AppView.ACCESS_CONTROL: path.push({ label: 'Access Control', view: AppView.ACCESS_CONTROL }); break;
        case AppView.BILLING: path.push({ label: 'Billing', view: AppView.BILLING }); break;
        case AppView.BILLING_CHECKOUT: 
             path.push({ label: 'Billing', view: AppView.BILLING }); 
             path.push({ label: 'Checkout', view: AppView.BILLING_CHECKOUT }); 
             break;
        case AppView.CONTACT_SALES:
             path.push({ label: 'Billing', view: AppView.BILLING });
             path.push({ label: 'Contact Sales', view: AppView.CONTACT_SALES });
             break;
        case AppView.SETTINGS: path.push({ label: 'Settings', view: AppView.SETTINGS }); break;
    }
    return path;
  };

  const renderContent = () => {
    switch (currentView) {
        case AppView.DASHBOARD: return <DashboardHome />;
        case AppView.MEDIA_INTEL: return <MediaIntelligence onScanComplete={handleScanComplete} />;
        case AppView.FORENSICS: return scanResult ? <AnalysisResults result={scanResult} /> : <MediaIntelligence onScanComplete={handleScanComplete} />;
        case AppView.RESEARCH: return <Research />;
        case AppView.THREAT_DEFENSE: return <ThreatDefense />;
        case AppView.BLOCKCHAIN: return <BlockchainIntegrity />;
        case AppView.SOCIAL_INTEGRATIONS: return <SocialIntegrations />;
        case AppView.FRAUD_COMPLIANCE: return <FraudCompliance />;
        case AppView.INFRASTRUCTURE: return <Infrastructure />;
        case AppView.ACCESS_CONTROL: return <AccessControl />;
        case AppView.BILLING: return <Billing setView={setCurrentView} setSelectedPlan={setSelectedPlan} />;
        case AppView.BILLING_CHECKOUT: return (
          <BillingCheckout 
            plan={selectedPlan} 
            price={selectedPlan === 'Analyst' ? 149 : selectedPlan === 'Agency' ? 499 : 50} 
            cycle="MONTHLY" 
            onBack={() => setCurrentView(AppView.BILLING)}
            onComplete={() => setCurrentView(AppView.DASHBOARD)}
          />
        );
        case AppView.CONTACT_SALES: return <ContactSales onBack={() => setCurrentView(AppView.BILLING)} onSend={() => setCurrentView(AppView.BILLING)} />;
        case AppView.SETTINGS: return <Settings />;
        default: return <DashboardHome />;
    }
  };

  if (currentView === AppView.LANDING) {
    return (
        <div className="min-h-screen bg-background font-sans text-slate-200">
            <Navbar currentView={currentView} setView={setCurrentView} />
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Hero onStart={handleStart} />
            </motion.div>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans text-slate-200 selection:bg-primary/30 flex overflow-hidden">
      <CommandPalette isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      
      <div className="hidden md:block w-64 flex-shrink-0">
         <Sidebar currentView={currentView} setView={setCurrentView} />
      </div>

      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className="h-16 border-b border-white/5 bg-surface/50 backdrop-blur-md flex items-center justify-between px-6 z-30">
            <div className="flex items-center gap-2 text-sm text-slate-500">
                <button className="md:hidden mr-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    <Menu size={20} />
                </button>
                {getBreadcrumbs().map((crumb, idx) => (
                    <React.Fragment key={crumb.label}>
                        {idx > 0 && <ChevronRight size={14} />}
                        <button 
                            onClick={() => crumb.view && setCurrentView(crumb.view)}
                            className={`hover:text-white transition-colors ${idx === getBreadcrumbs().length - 1 ? 'text-white font-medium' : ''}`}
                        >
                            {crumb.label}
                        </button>
                    </React.Fragment>
                ))}
            </div>

            <div className="flex items-center gap-4">
                <button 
                    onClick={() => setCurrentView(AppView.LANDING)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs text-slate-400 hover:text-white hover:border-white/10 transition-colors group"
                    title="Exit to Landing"
                >
                    <LogOut size={14} className="group-hover:text-primary transition-colors" />
                    <span className="hidden sm:inline">Exit</span>
                </button>
                <div className="h-6 w-px bg-white/10 mx-1" />
                <button 
                    onClick={() => setIsSearchOpen(true)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs text-slate-400 hover:text-white hover:border-white/10 transition-colors"
                >
                    <Search size={14} />
                    <span className="hidden sm:inline">Search...</span>
                    <span className="hidden sm:inline ml-2 px-1.5 py-0.5 rounded bg-white/10 font-mono text-[10px]">⌘K</span>
                </button>
                <button className="relative text-slate-400 hover:text-white transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-primary" />
                </button>
            </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 md:p-8 scroll-smooth">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentView}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="max-w-7xl mx-auto pb-20"
                >
                    {renderContent()}
                </motion.div>
            </AnimatePresence>
        </main>
      </div>
      
      <AnimatePresence>
          {isMobileMenuOpen && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 md:hidden">
                  <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
                  <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} className="absolute inset-y-0 left-0 w-64 bg-surface border-r border-white/5">
                      <button className="absolute top-4 right-4 text-slate-400" onClick={() => setIsMobileMenuOpen(false)}><X size={20} /></button>
                      <Sidebar currentView={currentView} setView={(v) => { setCurrentView(v); setIsMobileMenuOpen(false); }} />
                  </motion.div>
              </motion.div>
          )}
      </AnimatePresence>
    </div>
  );
};

export default App;