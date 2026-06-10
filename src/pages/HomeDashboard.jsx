import React from 'react';

const HomeDashboard = ({ navigateTo }) => {
  return (
    <div style={{ width: '100%', maxWidth: '1400px', margin: '0 auto', padding: '1rem 0' }}>
      
      {/* SECCIÓN HERO INTRODUCTORIA */}
      <div style={{ 
        textAlign: 'center', 
        padding: '3.5rem 1.5rem', 
        background: 'radial-gradient(circle at top, rgba(145, 70, 255, 0.15) 0%, transparent 70%)',
        marginBottom: '3rem',
        borderRadius: '12px'
      }}>
        <h1 style={{ color: '#fff', fontSize: '36px', fontWeight: '800', margin: '0 0 12px 0', letterSpacing: '-0.5px' }}>
          ¡Te damos la bienvenida a <span style={{ color: '#9146ff' }}>eCommerce-X</span>!
        </h1>
        <p style={{ color: '#adadb8', fontSize: '16px', margin: '0 auto', maxWidth: '650px', lineHeight: '1.6' }}>
          Tu nuevo ecosistema inteligente de microservicios desacoplados. Diseñado para simplificar el control de tus existencias y agilizar el procesamiento de tus flujos de venta en tiempo real.
        </p>
      </div>

      {/* TÍTULO DE SECCIÓN */}
      <h2 style={{ color: '#fff', fontSize: '18px', fontWeight: '700', marginBottom: '1.5rem', paddingLeft: '4px' }}>
        ¿Qué deseas gestionar hoy?
      </h2>

      {/* REJILLA DE TARJETAS DE MÓDULOS DE BIENVENIDA */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', 
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        
        {/* TARJETA 1: ACCESO AL INVENTARIO */}
        <div 
          onClick={() => navigateTo('catalog')}
          style={{ 
            backgroundColor: '#18181b', 
            border: '1px solid #2f2f35', 
            borderRadius: '10px', 
            padding: '2.5rem 2rem',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '240px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#9146ff';
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 10px 20px rgba(145, 70, 255, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#2f2f35';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <div>
            <div style={{ fontSize: '32px', marginBottom: '1rem' }}>📦</div>
            <h3 style={{ color: '#fff', fontSize: '22px', fontWeight: '700', margin: '0 0 10px 0' }}>
              Catálogo e Inventario Automatizado
            </h3>
            <p style={{ color: '#adadb8', fontSize: '13.5px', lineHeight: '1.5', margin: 0 }}>
              Explora el repositorio sincronizado de productos. Filtra existencias, revisa variantes disponibles y visualiza la información extraída directamente de la API externa de okwu.cl.
            </p>
          </div>
          <div style={{ color: '#bf94ff', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '1rem' }}>
            Ir al maestro de inventario ➔
          </div>
        </div>

        {/* TARJETA 2: ACCESO A PEDIDOS */}
        <div 
          onClick={() => navigateTo('orders')}
          style={{ 
            backgroundColor: '#18181b', 
            border: '1px solid #2f2f35', 
            borderRadius: '10px', 
            padding: '2.5rem 2rem',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '240px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#00f5d4';
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 10px 20px rgba(0, 245, 212, 0.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#2f2f35';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <div>
            <div style={{ fontSize: '32px', marginBottom: '1rem' }}>🛒</div>
            <h3 style={{ color: '#fff', fontSize: '22px', fontWeight: '700', margin: '0 0 10px 0' }}>
              Gestión y Control de Pedidos
            </h3>
            <p style={{ color: '#adadb8', fontSize: '13.5px', lineHeight: '1.5', margin: 0 }}>
              Accede al centro operacional de órdenes. Registra nuevos clientes, valida montos totales en USD y lleva un seguimiento estricto del estado de cada transacción comercial.
            </p>
          </div>
          <div style={{ color: '#00f5d4', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '1rem' }}>
            Abrir consola de pedidos ➔
          </div>
        </div>

      </div>

    </div>
  );
};

export default HomeDashboard;