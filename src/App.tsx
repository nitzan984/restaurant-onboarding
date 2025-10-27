import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { OnboardingPage, GridPage } from './pages';
import { LanguageToggle } from './components/ui/LanguageToggle';
import { type View, navigateTo } from './utils/navigation';

function App() {
  const { t } = useTranslation();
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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card shadow-sm sticky top-0 z-10 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold text-foreground">🍽️ {t('nav.appTitle')}</h1>
            <nav className="flex gap-4">
              <button
                onClick={() => navigate('grid')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'grid'
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t('nav.restaurants')}
              </button>
              <button
                onClick={() => navigate('onboarding')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'onboarding'
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t('nav.addNew')}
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
