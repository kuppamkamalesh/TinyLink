// import { Routes, Route, NavLink } from "react-router-dom";
// import Dashboard from "./pages/Dashboard";
// import StatsPage from "./pages/StatsPage";

// export default function App() {
//   return (
//     <div className="app-shell">
//       <aside className="sidebar">
//         <div className="sidebar-brand">
//           <span className="brand-icon">T</span>
//           <span className="brand-name">TinyLink</span>
//         </div>

//         <nav className="sidebar-nav">
//           <NavLink
//             to="/"
//             end
//             className={({ isActive }) =>
//               "nav-item" + (isActive ? " nav-item-active" : "")
//             }
//           >
//             <span>🏠</span>
//             <span>Dashboard</span>
//           </NavLink>

//           <div className="nav-item nav-item-disabled">
//             <span>📊</span>
//             <span>Analytics</span>
//           </div>

//           <div className="nav-item nav-item-disabled">
//             <span>⚙️</span>
//             <span>Settings</span>
//           </div>
//         </nav>
//       </aside>

//       {/* Main Content Area */}
//       <div className="main">
//         <header className="topbar">
//           <div className="topbar-title">Dashboard</div>
//           <div className="topbar-meta">TinyLink URL Shortener</div>
//         </header>

//         {/* FIX: content must be directly under main */}
//         <div className="content">
//           <Routes>
//             <Route path="/" element={<Dashboard />} />
//             <Route path="/code/:code" element={<StatsPage />} />
//           </Routes>
//         </div>
//       </div>
//     </div>
//   );
// }

import { Routes, Route, NavLink } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import StatsPage from "./pages/StatsPage";

export default function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">T</div>
          <div className="brand-name">TinyLink</div>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              "nav-item" + (isActive ? " nav-item-active" : "")
            }
          >
            🏠 Dashboard
          </NavLink>

          <div className="nav-item nav-item-disabled">📊 Analytics</div>
          <div className="nav-item nav-item-disabled">⚙️ Settings</div>
        </nav>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="topbar-title">Dashboard</div>
          <div className="topbar-meta">TinyLink URL Shortener</div>
        </header>

        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/code/:code" element={<StatsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
