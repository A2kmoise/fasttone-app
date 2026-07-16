import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DemoPage } from './pages/demo';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DemoPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
