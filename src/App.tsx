import { useState, useEffect } from 'react';
import { OnboardingPage, GridPage } from './pages';
import { LanguageToggle } from './components/ui/LanguageToggle';
import { type View, navigateTo } from './utils/navigation';

function App() {
  const [currentView, setCurrentView] = useState<View>('grid');

  useEffect(() => {
    const handleNavigate = (e: Event) => {
      const view = (e as CustomEvent).detail as View;
      setCurrentView(view);
      window.history.pushState({}, '', view === 'grid' ? '/' : '/onboarding');
    };

    window.addEventListener('navigate', handleNavigate);
    return () => window.removeEventListener('navigate', handleNavigate);
  }, []);

  const navigate = (view: View) => {
    navigateTo(view);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold text-gray-900">🍽️ Restaurant Onboarding</h1>
            <nav className="flex gap-4">
              <button
                onClick={() => navigate('grid')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'grid'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Restaurants
              </button>
              <button
                onClick={() => navigate('onboarding')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'onboarding'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Add New
              </button>
            </nav>
          </div>
          <LanguageToggle />
        </div>
      </header>

      {/* Main Content */}
      <main>
        {currentView === 'grid' && <GridPage />}
        {currentView === 'onboarding' && <OnboardingPage />}
      </main>
    </div>
  );
}

export default App;
