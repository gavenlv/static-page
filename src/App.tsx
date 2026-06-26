import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center font-mono text-text-secondary">
              <div className="text-center">
                <div className="text-neon-cyan text-xs tracking-[0.3em] uppercase mb-2">
                  // 404
                </div>
                <div>Route not found.</div>
              </div>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}
