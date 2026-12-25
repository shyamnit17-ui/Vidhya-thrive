import { Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout.jsx';
import { HomePage } from '../pages/HomePage.jsx';
import { SubjectsPage } from '../pages/SubjectsPage.jsx';
import { ChapterListPage } from '../pages/ChapterListPage.jsx';
import { ChapterOverviewPage } from '../pages/ChapterOverviewPage.jsx';
import { TopicRevisionPage } from '../pages/TopicRevisionPage.jsx';
import { TopicQuizPage } from '../pages/TopicQuizPage.jsx';
import { NotFoundPage } from '../pages/NotFoundPage.jsx';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/subjects" element={<SubjectsPage />} />
        <Route path="/subjects/:subjectId" element={<ChapterListPage />} />
        <Route
          path="/subjects/:subjectId/chapters/:chapterId"
          element={<ChapterOverviewPage />}
        />
        <Route
          path="/subjects/:subjectId/chapters/:chapterId/topics/:topicId"
          element={<TopicRevisionPage />}
        />
        <Route
          path="/subjects/:subjectId/chapters/:chapterId/topics/:topicId/quiz"
          element={<TopicQuizPage />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
