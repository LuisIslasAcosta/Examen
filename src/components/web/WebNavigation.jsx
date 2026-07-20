import { NavLink } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { LayoutDashboard, Watch, Activity, Bell, History, Info, Menu } from 'lucide-react';
import { useState } from 'react';
import './WebNavigation.css';

const WebNavigation = () => {
  const { currentView, setCurrentView } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <button 
        className="mobile-menu-btn"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <Menu size={24} />
      </button>
      {isMenuOpen && (
        <div 
          className="menu-overlay active"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
      <nav className={`web-nav ${isMenuOpen ? 'open' : ''}`}>
        <div className="nav-brand">
          <Activity size={28} />
          <span>SportMonitor</span>
        </div>

      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/devices" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          <Watch size={20} />
          <span>Dispositivos</span>
        </NavLink>

        <NavLink to="/monitoring" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          <Activity size={20} />
          <span>Monitoreo</span>
        </NavLink>

        <NavLink to="/notifications" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          <Bell size={20} />
          <span>Notificaciones</span>
        </NavLink>

        <NavLink to="/events" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          <History size={20} />
          <span>Eventos</span>
        </NavLink>

        <NavLink to="/details" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          <Info size={20} />
          <span>Detalles</span>
        </NavLink>
      </div>

      <div className="nav-footer">
        <button 
          className="view-toggle-btn"
          onClick={() => setCurrentView(currentView === 'web' ? 'wearable' : 'web')}
        >
          <span className="toggle-label">Cambiar a:</span>
          <span className="current-view">{currentView === 'web' ? 'Wearable' : 'Web'}</span>
        </button>
      </div>
    </nav>
    </>
  );
};

export default WebNavigation;
