import { useState } from 'react';
import Navbar from './components/Navbar.jsx'; // 👈 Importamos tu componente modular
import HomeDashboard from './pages/HomeDashboard.jsx';
import Catalog from './pages/Catalog.jsx';
import Orders from './pages/Orders.jsx';

function App() {
  // Ajustado a 'home' en minúsculas para coincidir exactamente con el switch-case
  const [currentPage, setCurrentPage] = useState('home'); 
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <HomeDashboard navigateTo={setCurrentPage} />;
      case 'catalog':
        return <Catalog />;
      case 'orders':
        return <Orders />;
      default:
        return <HomeDashboard navigateTo={setCurrentPage} />;
    }
  };

  return (
    <div style={{ 
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',        
      maxWidth: '100%',     
      minHeight: '100vh', 
      backgroundColor: '#0e0e10', 
      color: '#efeff1', 
      fontFamily: 'system-ui, -apple-system, sans-serif',
      margin: 0,
      padding: 0,
      overflowX: 'hidden',  
      overflowY: 'auto'     
    }}>
      
      {/* 👈 ENLAZAMOS EL COMPONENTE MODULAR PASÁNDOLE LA FUNCIÓN DE NAVEGACIÓN */}
      <Navbar navigateTo={setCurrentPage} />

      {/* CUERPO PRINCIPAL FLUIDO */}
      <div style={{ display: 'flex', minHeight: 'calc(100vh - 60px)', width: '100%' }}>
        
        {/* BARRA LATERAL DESPLEGABLE */}
        <aside style={{ 
          width: isSidebarOpen ? '240px' : '60px', 
          backgroundColor: '#1f1f23', 
          borderRight: '1px solid #2f2f35', 
          padding: '1.5rem 0.5rem', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '0.4rem', 
          flexShrink: 0,
          transition: 'width 0.2s ease-in-out',
          position: 'relative'
        }}>
          {/* Botón para colapsar menú */}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            style={{ 
              backgroundColor: '#2a2a2e', 
              border: '1px solid #3f3f46', 
              color: '#adadb8', 
              fontSize: '11px', 
              cursor: 'pointer', 
              padding: '5px 10px', 
              borderRadius: '4px',
              alignSelf: isSidebarOpen ? 'flex-end' : 'center',
              marginBottom: '1rem'
            }}
          >
            {isSidebarOpen ? '◀ Colapsar' : '▶'}
          </button>

          {/* Opción: Inicio */}
          <div 
            onClick={() => setCurrentPage('home')} 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem', 
              padding: '0.75rem 1rem', 
              borderRadius: '6px', 
              cursor: 'pointer', 
              backgroundColor: currentPage === 'home' ? '#9146ff' : 'transparent', 
              color: '#fff', 
              fontWeight: '600', 
              transition: 'background-color 0.2s' 
            }}
          >
            <span>🏠</span> {isSidebarOpen && <span style={{ fontSize: '13px' }}>Inicio</span>}
          </div>

          {/* Opción: Inventario */}
          <div 
            onClick={() => setCurrentPage('catalog')} 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem', 
              padding: '0.75rem 1rem', 
              borderRadius: '6px', 
              cursor: 'pointer', 
              backgroundColor: currentPage === 'catalog' ? '#323239' : 'transparent', 
              transition: 'background-color 0.2s' 
            }}
          >
            <span>📦</span> {isSidebarOpen && <span style={{ fontSize: '13px' }}>Inventario / Catálogo</span>}
          </div>

          {/* Opción: Gestión de Pedidos */}
          <div 
            onClick={() => setCurrentPage('orders')} 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem', 
              padding: '0.75rem 1rem', 
              borderRadius: '6px', 
              cursor: 'pointer', 
              backgroundColor: currentPage === 'orders' ? '#323239' : 'transparent', 
              transition: 'background-color 0.2s' 
            }}
          >
            <span>🛒</span> {isSidebarOpen && <span style={{ fontSize: '13px' }}>Gestión de Pedidos</span>}
          </div>
        </aside>

        {/* CONTENIDO PRINCIPAL DINÁMICO */}
        <main style={{ 
          flexGrow: 1, 
          backgroundColor: '#0e0e10', 
          padding: '2.5rem', 
          minWidth: 0,
          width: '100%'
        }}>
          {renderContent()}
        </main>

      </div>
    </div>
  );
}

export default App;