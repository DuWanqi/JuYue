import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Library from './pages/Library';
import Authors from './pages/Authors';
import PoemDetail from './pages/PoemDetail';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    // HashRouter is used for GitHub Pages compatibility
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="library" element={<Library />} />
          <Route path="authors" element={<Authors />} />
          <Route path="poem/:id" element={<PoemDetail />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;