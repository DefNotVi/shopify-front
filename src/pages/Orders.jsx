import React, { useState } from 'react';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [client, setClient] = useState('');
  const [total, setTotal] = useState('');

  const handleAddOrder = (e) => {
    e.preventDefault();
    if (!client.trim() || !total.trim()) return;

    // Convertimos a entero para evitar centavos o decimales en pesos chilenos
    const parsedTotal = Math.floor(parseFloat(total));

    const newOrder = {
      id: `EX-${Math.floor(1000 + Math.random() * 9000)}`,
      client: client,
      // Formateo oficial chileno: $15.990 en lugar de $15,990.00
      total: parsedTotal.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' }),
      status: 'Procesando'
    };

    setOrders([...orders, newOrder]);
    setClient('');
    setTotal('');
  };

  return (
    <div style={{ width: '100%', animation: 'fadeIn 0.2s ease-in-out' }}>
      
      {/* ENCABEZADO DE LA SECCIÓN */}
      <div style={{ marginBottom: '2rem' }}>
        <h4 style={{ color: '#fff', fontSize: '20px', fontWeight: '700', margin: '0 0 4px 0' }}>
          Gestión de Pedidos
        </h4>
        <p style={{ color: '#adadb8', fontSize: '12px', margin: 0 }}>
          Procesamiento, validación y seguimiento interno de órdenes de compra en tiempo real.
        </p>
      </div>

      {/* DISEÑO EN DOS COLUMNAS PANORÁMICAS */}
      <div style={{ 
        display: 'flex', 
        gap: '2rem', 
        flexWrap: 'wrap',
        width: '100%'
      }}>
        
        {/* PANEL DEL FORMULARIO */}
        <div style={{ 
          flex: '1 1 350px', 
          backgroundColor: '#18181b', 
          border: '1px solid #2f2f35', 
          borderRadius: '8px', 
          padding: '1.75rem',
          height: 'fit-content'
        }}>
          <h5 style={{ color: '#fff', fontSize: '14px', fontWeight: '700', marginTop: 0, marginBottom: '1.25rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
            Registrar Nueva Orden
          </h5>
          
          <form onSubmit={handleAddOrder} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', color: '#adadb8', fontSize: '11px', fontWeight: '600', marginBottom: '6px' }}>
                NOMBRE DEL CLIENTE
              </label>
              <input 
                type="text" 
                placeholder="Ej. María Jesús González" 
                value={client}
                onChange={(e) => setClient(e.target.value)}
                style={{ 
                  width: '100%', 
                  backgroundColor: '#0e0e10', 
                  border: '1px solid #3f3f46', 
                  borderRadius: '4px', 
                  padding: '10px 12px', 
                  color: '#fff', 
                  fontSize: '13px',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#9146ff'}
                onBlur={(e) => e.target.style.borderColor = '#3f3f46'}
              />
            </div>

            <div>
              <label style={{ display: 'block', color: '#adadb8', fontSize: '11px', fontWeight: '600', marginBottom: '6px' }}>
                MONTO TOTAL (CLP)
              </label>
              <input 
                type="number" 
                step="1" // Forzamos a que incremente de 1 en 1 peso, ideal para CLP
                placeholder="Ej. 18990" 
                value={total}
                onChange={(e) => setTotal(e.target.value)}
                style={{ 
                  width: '100%', 
                  backgroundColor: '#0e0e10', 
                  border: '1px solid #3f3f46', 
                  borderRadius: '4px', 
                  padding: '10px 12px', 
                  color: '#fff', 
                  fontSize: '13px',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#9146ff'}
                onBlur={(e) => e.target.style.borderColor = '#3f3f46'}
              />
            </div>

            <button 
              type="submit"
              style={{ 
                width: '100%', 
                backgroundColor: '#9146ff', 
                color: '#fff', 
                border: 'none', 
                padding: '12px', 
                borderRadius: '4px', 
                fontSize: '13px', 
                fontWeight: '600', 
                cursor: 'pointer',
                marginTop: '0.5rem',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#772ce8'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#9146ff'}
            >
              + Añadir Registro Comercial
            </button>
          </form>
        </div>

        {/* PANEL DE LA TABLA DE REGISTROS */}
        <div style={{ 
          flex: '2 1 600px', 
          backgroundColor: '#18181b', 
          border: '1px solid #2f2f35', 
          borderRadius: '8px', 
          padding: '1.5rem',
          overflow: 'hidden' 
        }}>
          <h5 style={{ color: '#fff', fontSize: '14px', fontWeight: '700', marginTop: 0, marginBottom: '1.25rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
            Consola Operacional de Órdenes
          </h5>

          {orders.length === 0 ? (
            <div style={{ padding: '3rem 0', textAlign: 'center', color: '#71717a', fontSize: '13px', border: '1px dashed #2f2f35', borderRadius: '6px' }}>
              No se registran órdenes activas en el microservicio actualmente.
            </div>
          ) : (
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #2f2f35' }}>
                    <th style={{ padding: '10px', color: '#adadb8', fontWeight: '600' }}>ID REF</th>
                    <th style={{ padding: '10px', color: '#adadb8', fontWeight: '600' }}>TITULAR / CLIENTE</th>
                    <th style={{ padding: '10px', color: '#adadb8', fontWeight: '600' }}>VALOR FACTURADO</th>
                    <th style={{ padding: '10px', color: '#adadb8', fontWeight: '600' }}>ESTADO FLUJO</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #2f2f35', color: '#fff' }}>
                      <td style={{ padding: '12px 10px', fontWeight: '700', color: '#bf94ff' }}>{order.id}</td>
                      <td style={{ padding: '12px 10px' }}>{order.client}</td>
                      <td style={{ padding: '12px 10px', fontWeight: '600' }}>{order.total}</td>
                      <td style={{ padding: '12px 10px' }}>
                        <span style={{ backgroundColor: 'rgba(0, 245, 212, 0.1)', color: '#00f5d4', padding: '3px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Orders;