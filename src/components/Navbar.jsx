import React from 'react';

const Navbar = ({ navigateTo }) => { // 👈 Recibimos la función de navegación aquí
  return (
    <nav style={{ 
      height: '60px', 
      backgroundColor: '#18181b', 
      borderBottom: '1px solid #2f2f35', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      padding: '0 2rem',
      width: '100%',
      boxSizing: 'border-box'
    }}>
      {/* Lado Izquierdo: Identidad (Clickeable para volver al Inicio) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div 
          onClick={() => navigateTo('home')} // 👈 Redirige a Home
          style={{ 
            backgroundColor: '#9146ff', 
            color: '#fff', 
            fontWeight: '900', 
            padding: '0.3rem 0.7rem', 
            borderRadius: '6px', 
            fontSize: '1.3rem',
            letterSpacing: '0.5px',
            cursor: 'pointer', // 👈 Cursor de enlace
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#772ce8'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#9146ff'}
        >
          eX
        </div>
        <div 
          onClick={() => navigateTo('home')} // 👈 Redirige a Home
          style={{ display: 'flex', flexDirection: 'column', cursor: 'pointer' }} // 👈 Cursor de enlace
        >
          <span style={{ fontSize: '15px', fontWeight: '700', color: '#fff', lineHeight: '1.2' }}>
            eCommerce-X
          </span>
          <span style={{ fontSize: '11px', color: '#adadb8' }}>
            Gestión de Operaciones
          </span>
        </div>
      </div>

      {/* Centro: Barra de Búsqueda Estética */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        width: '400px', 
        backgroundColor: '#252529', 
        border: '1px solid #3f3f46',
        borderRadius: '6px', 
        padding: '6px 12px',
        gap: '8px'
      }}>
        <span style={{ color: '#adadb8', fontSize: '14px' }}>🔍</span>
        <input 
          type="text" 
          placeholder="Buscar órdenes, productos o SKUs..." 
          style={{ 
            backgroundColor: 'transparent', 
            border: 'none', 
            color: '#fff', 
            fontSize: '13px', 
            width: '100%', 
            outline: 'none' 
          }} 
          disabled 
        />
      </div>

      {/* Lado Derecho: Entorno de Trabajo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'right' }}>
          <span style={{ fontSize: '12px', fontWeight: '600', color: '#fff' }}>Terminal TAITE 9</span>
          <span style={{ fontSize: '10px', color: '#00f5d4', fontWeight: '700' }}>● EN LÍNEA</span>
        </div>
        <div style={{ 
          width: '36px', 
          height: '36px', 
          backgroundColor: '#3f3f46', 
          color: '#fff',
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          fontWeight: '700', 
          fontSize: '13px',
          border: '2px solid #52525b'
        }}>
          AD
        </div>
      </div>
    </nav>
  );
};

export default Navbar;