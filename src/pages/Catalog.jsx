import { useState, useEffect } from 'react';
import api from '../services/api';

const Catalog = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);

  const fallbackProducts = [
    { nombre: "Labial Matte Liquido - Nude Rose", precioRegular: 8990, precioOferta: 6990, variantes: ["Tono 01", "Tono 02"], stock: 14, urlImagen: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=400&q=80" },
    { nombre: "Labial Hidratante Glossy Velvet", precioRegular: 9990, precioOferta: null, variantes: ["Estándar"], stock: 25, urlImagen: "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=400&q=80" },
    { nombre: "Labial Crayón Alta Fijación Red", precioRegular: 7990, precioOferta: 5990, variantes: ["Crimson", "Scarlet"], stock: 0, urlImagen: "https://images.unsplash.com/photo-1542452255191-c85a98f2c5d1?auto=format&fit=crop&w=400&q=80" },
    { nombre: "Tinta de Labios Soft Tint Cherry", precioRegular: 6490, precioOferta: null, variantes: ["Cereza", "Frutilla"], stock: 8, urlImagen: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80" }
  ];

  useEffect(() => {
    api.get('/productos')
      .then((response) => {
        if (response.data && response.data.length > 0) {
          setProducts(response.data);
        } else {
          setProducts(fallbackProducts);
          setIsFallback(true);
        }
        setLoading(false);
      })
      .catch(() => {
        setProducts(fallbackProducts);
        setIsFallback(true);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 0', color: '#adadb8' }}>
        <div className="spinner-border spinner-border-sm text-light mb-2" role="status"></div>
        <div style={{ fontSize: '13px' }}>Sincronizando registros con okwu.cl...</div>
      </div>
    );
  }

  return (
    <div style={{ width: '100%' }}>
      {/* HEADER DE LA SECCIÓN */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h4 style={{ color: '#fff', fontSize: '20px', fontWeight: '700', margin: '0 0 4px 0' }}>Maestro de Productos</h4>
          <p style={{ color: '#adadb8', fontSize: '12px', margin: 0 }}>Datos extraídos, normalizados y persistidos desde la plataforma Shopify externa[cite: 8].</p>
        </div>
        {isFallback && (
          <span style={{ backgroundColor: 'rgba(255, 184, 0, 0.1)', color: '#ffb800', border: '1px solid rgba(255, 184, 0, 0.3)', fontSize: '11px', padding: '6px 12px', borderRadius: '4px', fontWeight: '600' }}>
            ⚠️ Modo Demostración (Offline)
          </span>
        )}
      </div>

      {/* REJILLA GRID REPOSITORIO COMPLETO AL 100% DE ANCHO */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', 
        gap: '1.25rem',
        width: '100%'
      }}>
        {products.map((item, index) => (
          <div key={index} style={{ backgroundColor: '#18181b', border: '1px solid #2f2f35', borderRadius: '6px', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
            
            {/* CONTENEDOR DE IMAGEN */}
            <div style={{ position: 'relative', width: '100%', pt: '70%', backgroundColor: '#0e0e10', borderBottom: '1px solid #2f2f35' }}>
              <img 
                src={item.urlImagen || 'https://via.placeholder.com/300x170'} 
                alt={item.nombre}
                style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }}
              />
              
              <span style={{ position: 'absolute', top: '10px', left: '10px', backgroundColor: isFallback ? '#3a3a3d' : '#5b32a6', color: '#fff', fontSize: '9px', fontWeight: '700', padding: '3px 6px', borderRadius: '3px', letterSpacing: '0.5px' }}>
                {isFallback ? 'MOCK_DATA' : 'CONECTADO API'}
              </span>

              <span style={{ position: 'absolute', bottom: '10px', right: '10px', backgroundColor: item.stock > 0 ? 'rgba(0, 245, 212, 0.15)' : 'rgba(235, 4, 0, 0.2)', color: item.stock > 0 ? '#00f5d4' : '#ff4f4d', fontSize: '11px', fontWeight: '600', padding: '2px 6px', borderRadius: '3px' }}>
                {item.stock > 0 ? `Stock: ${item.stock} u.` : 'Sin Existencias'}
              </span>
            </div>

            {/* DETALLES TÉCNICOS */}
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
              <span style={{ color: '#757575', display: 'block', fontWeight: '700', fontSize: '10px', letterSpacing: '0.5px', marginBottom: '4px' }}>
                SKU_REF_{index + 1042}
              </span>
              
              <div style={{ color: '#fff', fontSize: '13px', fontWeight: '600', marginBottom: '4px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '38px', lineHeight: '1.4' }} title={item.nombre}>
                {item.nombre}
              </div>
              
              <div style={{ color: '#adadb8', fontSize: '11px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginBottom: '1rem' }}>
                Variantes: {item.variantes?.join(' | ') || 'Estándar'}
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid #2f2f35' }}>
                <div>
                  <div style={{ fontSize: '10px', color: '#adadb8' }}>Precio Base</div>
                  <span style={{ color: '#fff', fontSize: '15px', fontWeight: '700' }}>${item.precioRegular}</span>
                </div>
                {item.precioOferta && (
                  <span style={{ backgroundColor: '#eb0400', color: '#fff', fontSize: '9px', fontWeight: '700', padding: '3px 6px', borderRadius: '3px', textTransform: 'uppercase' }}>
                    Liquidación
                  </span>
                )}
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Catalog;