

import TechTriviaApp from './pages/TechTriviaApp';

const AppContent = () => {

  return (
    <div className={`min-h-screen transition-colors duration-300 bg-white text-black`}>
    
      <main>
    <TechTriviaApp />
      </main>
    
    </div>
  );
};

const App = () => {
  return (
    
      <AppContent />
    
  );
};

export default App;