import { useState, useCallback, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { Header, Toast } from './components/shared';
import FloatingAIButton from './components/FloatingAIButton';
import ErrorBoundary from './components/ErrorBoundary';

// Lazy-loaded pages
const HomePage     = lazy(() => import('./components/landing/LandingPage'));
const JourneyPage  = lazy(() => import('./components/JourneyPage'));
const ChatPage     = lazy(() => import('./components/ChatPage'));
const TimelinePage = lazy(() => import('./components/TimelinePage'));
const ChecklistPage= lazy(() => import('./components/ChecklistPage'));
const MythBusterPage=lazy(() => import('./components/MythBusterPage'));
const QuizPage     = lazy(() => import('./components/QuizPage'));
const EVMSimulator = lazy(() => import('./components/EVMSimulator'));

const PageLoader = () => (
  <div style={{ display:'flex', justifyContent:'center', alignItems:'center', minHeight:'40vh' }}>
    <div style={{
      width:32, height:32, borderRadius:'50%',
      border:'3px solid var(--border-subtle)',
      borderTopColor:'var(--blue-glow)',
      animation:'spin 0.8s linear infinite',
    }} aria-label="Loading" />
  </div>
);

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [activeNode, setActiveNode]   = useState(0);
  const [completedNodes, setCompletedNodes] = useState([]);
  const [checklistItems, setChecklistItems] = useState([
    { id:'age',     label:'I am 18+ years old',              phase:'eligibility', icon:'🎂', done:false },
    { id:'citizen', label:'I am an Indian citizen',          phase:'eligibility', icon:'🇮🇳', done:false },
    { id:'form6',   label:'I have submitted Form 6',         phase:'registration', icon:'📝', done:false },
    { id:'epic',    label:'I have received my EPIC/Voter ID', phase:'registration', icon:'🪪', done:false },
    { id:'roll',    label:'My name is on the electoral roll', phase:'electoral-roll', icon:'📋', done:false },
    { id:'booth',   label:'I know my polling booth location', phase:'polling-day', icon:'🏫', done:false },
    { id:'id',      label:'I have valid ID ready for polling day', phase:'polling-day', icon:'🆔', done:false },
    { id:'vvpat',   label:'I understand how to verify my VVPAT slip', phase:'polling-day', icon:'✅', done:false },
  ]);
  const [seniorMode, setSeniorMode] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const toggleChecklist = useCallback((id) => {
    setChecklistItems(prev => prev.map(item =>
      item.id === id ? { ...item, done: !item.done } : item
    ));
  }, []);

  const renderPage = () => {
    const sharedProps = { showToast, setCurrentTab };
    switch (currentTab) {
      case 'home':      return <HomePage {...sharedProps} setActiveNode={setActiveNode} />;
      case 'journey':   return <JourneyPage {...sharedProps} activeNode={activeNode} setActiveNode={setActiveNode} completedNodes={completedNodes} setCompletedNodes={setCompletedNodes} />;
      case 'chat':      return <ChatPage {...sharedProps} />;
      case 'timeline':  return <TimelinePage {...sharedProps} />;
      case 'checklist': return <ChecklistPage {...sharedProps} checklistItems={checklistItems} toggleChecklist={toggleChecklist} />;
      case 'myths':     return <MythBusterPage {...sharedProps} />;
      case 'quiz':      return <QuizPage {...sharedProps} />;
      case 'evm':       return <EVMSimulator {...sharedProps} />;
      default:          return <HomePage {...sharedProps} setActiveNode={setActiveNode} />;
    }
  };

  return (
    <div
      id="app-root"
      className={seniorMode ? 'senior-mode' : ''}
      style={{ 
        minHeight:'100dvh', 
        background:'#000000'
      }}
    >
      {currentTab !== 'home' && <Header currentTab={currentTab} setCurrentTab={setCurrentTab} />}

      <main id="main-content" tabIndex={-1} style={{ minHeight:'100dvh', paddingTop: currentTab !== 'home' ? '60px' : '0' }}>
        <ErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab}
                initial={{ opacity:0, y:12 }}
                animate={{ opacity:1, y:0 }}
                exit={{ opacity:0, y:-8 }}
                transition={{ duration:0.22, ease:'easeOut' }}
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </Suspense>
        </ErrorBoundary>
      </main>

      {currentTab !== 'home' && <FloatingAIButton setCurrentTab={setCurrentTab} />}

      <AnimatePresence>
        {toast && <Toast toast={toast} onDismiss={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}
