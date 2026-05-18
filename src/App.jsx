import React, { useState } from 'react';
import ClasificadorSignos from './ClasificadorSignos';
import Arquitecto from './Arquitecto';
import Memoria from './Memoria';
import Filtro from './Filtro'; 

export default function App() {
  const [pantallaActual, setPantallaActual] = useState('menu');

  if (pantallaActual === 'menu') {
    return (
      <div style={{ fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto', padding: '40px 20px', textAlign: 'center', color: '#ffffff' }}>
        <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>Arcade de Comunicación</h1>
        <p style={{ color: '#aaa', marginBottom: '40px' }}>Selecciona un minijuego para poner a prueba tus conocimientos teóricos. - FES ARAGON</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
          <button 
            onClick={() => setPantallaActual('clasificador')}
            style={{ padding: '20px', width: '300px', fontSize: '20px', backgroundColor: '#e0f7fa', color: '#000', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            🧩 Clasificador Semiótico
          </button>
          
          <button 
            onClick={() => setPantallaActual('arquitecto')}
            style={{ padding: '20px', width: '300px', fontSize: '20px', backgroundColor: '#fff3e0', color: '#000', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            🏗️ El Arquitecto
          </button>

          <button 
            onClick={() => setPantallaActual('memoria')}
            style={{ padding: '20px', width: '300px', fontSize: '20px', backgroundColor: '#f3e5f5', color: '#000', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            🧠 Memoria Instintiva
          </button>

          <button 
            onClick={() => setPantallaActual('filtro')}
            style={{ padding: '20px', width: '300px', fontSize: '20px', backgroundColor: '#e8f5e9', color: '#000', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            ⚡ El Filtro
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ padding: '10px', backgroundColor: '#111', textAlign: 'left' }}>
        <button 
          onClick={() => setPantallaActual('menu')}
          style={{ padding: '8px 15px', backgroundColor: '#333', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          ⬅ Volver al Menú
        </button>
      </div>

      {pantallaActual === 'clasificador' && <ClasificadorSignos />}
      {pantallaActual === 'arquitecto' && <Arquitecto />}
      {pantallaActual === 'memoria' && <Memoria />}
      {pantallaActual === 'filtro' && <Filtro />}
    </div>
  );
}