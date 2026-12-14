import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { AchievementsPage } from './pages/AchievementsPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { DsaMocksPage } from './pages/DsaMocksPage';
import { EventsPage } from './pages/EventsPage';
import { GamesPage } from './pages/GamesPage';
import { HackathonsPage } from './pages/HackathonsPage';
import { HomePage } from './pages/HomePage';
import { InternshipsPage } from './pages/InternshipsPage';
import { MocksPage } from './pages/MocksPage';
import { OurAbstractPage } from './pages/OurAbstractPage';
import { OurGroupsPage } from './pages/OurGroupsPage';
import { ProfilePage } from './pages/ProfilePage';
import { QnaPage } from './pages/QnaPage';
import { ShowcasePage } from './pages/ShowcasePage';

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ShowcasePage />} />
          <Route path="/showcase" element={<ShowcasePage />} />
          <Route
            path="*"
            element={
              <Layout>
                <Routes>
                  <Route path="/hub" element={<HomePage />} />
                  <Route path="/groups" element={<OurGroupsPage />} />
                  <Route path="/documents" element={<DocumentsPage />} />
                  <Route path="/events" element={<EventsPage />} />
                  <Route path="/hackathons" element={<HackathonsPage />} />
                  <Route path="/internships" element={<InternshipsPage />} />
                  <Route path="/mocks" element={<MocksPage />} />
                  <Route path="/dsa-mocks" element={<DsaMocksPage />} />
                  <Route path="/qna" element={<QnaPage />} />
                  <Route path="/games" element={<GamesPage />} />
                  <Route path="/achievements" element={<AchievementsPage />} />
                  <Route path="/abstract" element={<OurAbstractPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Layout>
            }
          />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
