import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './components/Home';
import ThemeOverview from './components/ThemeOverview';
import TopicView from './components/TopicView';
import Search from './components/Search';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/theme/:themeId" element={<ThemeOverview />} />
        <Route path="/theme/:themeId/topic/:topicId" element={<TopicView />} />
        <Route path="/search" element={<Search />} />
      </Route>
    </Routes>
  );
}
