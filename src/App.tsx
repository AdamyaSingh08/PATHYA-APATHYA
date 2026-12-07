import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ConditionsPage } from './pages/ConditionsPage';
import { ConditionDetailPage } from './pages/ConditionDetailPage';
import { FoodExplorerPage } from './pages/FoodExplorerPage';
import { CombinationsPage } from './pages/CombinationsPage';
import { ComparePage } from './pages/ComparePage';
import { AskAyurvedaPage } from './pages/AskAyurvedaPage';
import { MealPlannerPage } from './pages/MealPlannerPage';
import { LearnAyurvedaPage } from './pages/LearnAyurvedaPage';
import { QuizPage } from './pages/QuizPage';
import { ReferencesPage } from './pages/ReferencesPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/conditions" element={<ConditionsPage />} />
            <Route path="/conditions/:slug" element={<ConditionDetailPage />} />
            <Route path="/foods" element={<FoodExplorerPage />} />
            <Route path="/combinations" element={<CombinationsPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/ask" element={<AskAyurvedaPage />} />
            <Route path="/meal-planner" element={<MealPlannerPage />} />
            <Route path="/learn" element={<LearnAyurvedaPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/references" element={<ReferencesPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
