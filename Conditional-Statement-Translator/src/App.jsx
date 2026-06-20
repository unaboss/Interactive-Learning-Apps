import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './components/Home';
import ThemeOverview from './components/ThemeOverview';
import TestPage from './components/TestPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/theme/:themeId" element={<ThemeOverview />} />
        <Route path="/theme/:themeId/test/:testId" element={<TestPage />} />
      </Route>
    </Routes>
  );
}
