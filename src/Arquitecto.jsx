import React, { useState, useEffect } from 'react';

// El orden teórico correcto basado en el modelo básico
const ORDEN_CORRECTO = ['Fuente', 'Emisor', 'Mensaje', 'Canal', 'Receptor'];

// Función para barajar las piezas al inicio
const mezclarArreglo = (arreglo) => {
  const nuevo = [...arreglo];
  for (let i = nuevo.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [nuevo[i], nuevo[j]] = [nuevo[j], nuevo[i]];
  }
  return nuevo;
};

export default function Arquitecto() {
  // Estado para las casillas vacías (donde se soltarán las piezas)
  const [casillas, setCasillas] = useState([null, null, null, null, null]);
  
  // Estado para las piezas disponibles en la zona inferior
  const [piezasDisponibles, setPiezasDisponibles] = useState([]);
  
  // Estados para el resultado
  const [juegoTerminado, setJuegoTerminado] = useState(false);
  const [esGanador, setEsGanador] = useState(false);

  // Al cargar, barajamos las piezas
  useEffect(() => {
    setPiezasDisponibles(mezclarArreglo(ORDEN_CORRECTO));
  }, []);

  // --- LÓGICA DE ARRASTRAR Y SOLTAR ---

  // Cuando empezamos a arrastrar una pieza
  const manejarDragStart = (e, pieza, origen, indexOrigen) => {
    // Guardamos qué pieza es y de dónde viene (de las 'disponibles' o de una 'casilla')
    e.dataTransfer.setData('pieza', pieza);
    e.dataTransfer.setData('origen', origen);
    e.dataTransfer.setData('indexOrigen', indexOrigen);
  };

  // Permitir que se pueda soltar sobre un elemento
  const manejarDragOver = (e) => {
    e.preventDefault();
  };

  // Cuando soltamos una pieza en una casilla
  const manejarDropCasilla = (e, indexDestino) => {
    e.preventDefault();
    const pieza = e.dataTransfer.getData('pieza');
    const origen = e.dataTransfer.getData('origen');
    const indexOrigen = parseInt(e.dataTransfer.getData('indexOrigen'), 10);

    // Si la casilla ya tiene algo, no dejamos soltar (para mantenerlo simple)
    if (casillas[indexDestino] !== null) return;

    const nuevasCasillas = [...casillas];
    nuevasCasillas[indexDestino] = pieza;

    if (origen === 'disponibles') {
      // La quitamos de las disponibles
      const nuevasDisponibles = piezasDisponibles.filter((p) => p !== pieza);
      setPiezasDisponibles(nuevasDisponibles);
    } else if (origen === 'casillas') {
      // La movemos de una casilla a otra
      nuevasCasillas[indexOrigen] = null;
    }

    setCasillas(nuevasCasillas);
  };

  // Cuando soltamos una pieza de regreso a la zona de disponibles
  const manejarDropDisponibles = (e) => {
    e.preventDefault();
    const pieza = e.dataTransfer.getData('pieza');
    const origen = e.dataTransfer.getData('origen');
    const indexOrigen = parseInt(e.dataTransfer.getData('indexOrigen'), 10);

    if (origen === 'casillas') {
      // La quitamos de la casilla
      const nuevasCasillas = [...casillas];
      nuevasCasillas[indexOrigen] = null;
      setCasillas(nuevasCasillas);
      
      // La regresamos a disponibles
      setPiezasDisponibles([...piezasDisponibles, pieza]);
    }
  };

  // --- LÓGICA DE VERIFICACIÓN ---
  const verificarOrden = () => {
    // Comprobamos si las casillas coinciden exactamente con el ORDEN_CORRECTO
    const esCorrecto = casillas.every((pieza, index) => pieza === ORDEN_CORRECTO[index]);
    setEsGanador(esCorrecto);
    setJuegoTerminado(true);
  };

  const reiniciarJuego = () => {
    setCasillas([null, null, null, null, null]);
    setPiezasDisponibles(mezclarArreglo(ORDEN_CORRECTO));
    setJuegoTerminado(false);
    setEsGanador(false);
  };

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto', padding: '20px', textAlign: 'center', color: '#ffffff' }}>
      <h1>El Arquitecto</h1>
      <p style={{ color: '#aaa', marginBottom: '30px' }}>Arrastra las piezas para armar el modelo de comunicación en orden.</p>

      {/* ZONA DE CASILLAS (El Diagrama) */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '40px', flexWrap: 'wrap' }}>
        {casillas.map((pieza, index) => (
          <div 
            key={`casilla-${index}`}
            onDragOver={manejarDragOver}
            onDrop={(e) => manejarDropCasilla(e, index)}
            style={{ 
              width: '100px', 
              height: '100px', 
              border: '2px dashed #666', 
              borderRadius: '8px', 
              backgroundColor: '#1a1a1a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}
          >
            {/* Si hay una pieza en la casilla, la renderizamos */}
            {pieza && (
              <div 
                draggable
                onDragStart={(e) => manejarDragStart(e, pieza, 'casillas', index)}
                style={{ 
                  width: '90%', 
                  height: '90%', 
                  backgroundColor: '#00bcd4', 
                  color: '#000', 
                  borderRadius: '5px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontWeight: 'bold', 
                  cursor: 'grab' 
                }}
              >
                {pieza}
              </div>
            )}
            
            {/* Flecha visual entre casillas (excepto en la última) */}
            {index < 4 && (
              <div style={{ position: 'absolute', right: '-15px', color: '#666', fontSize: '20px' }}>➔</div>
            )}
          </div>
        ))}
      </div>

      {/* ZONA DE PIEZAS DISPONIBLES */}
      <div 
        onDragOver={manejarDragOver}
        onDrop={manejarDropDisponibles}
        style={{ 
          minHeight: '120px', 
          border: '1px solid #333', 
          borderRadius: '10px', 
          padding: '20px', 
          backgroundColor: '#242424',
          display: 'flex',
          justifyContent: 'center',
          gap: '15px',
          flexWrap: 'wrap'
        }}
      >
        {piezasDisponibles.length === 0 ? (
          <span style={{ color: '#666', alignSelf: 'center' }}>Zona vacía. ¡Verifica tu diagrama!</span>
        ) : (
          piezasDisponibles.map((pieza, index) => (
            <div 
              key={`disp-${index}`}
              draggable
              onDragStart={(e) => manejarDragStart(e, pieza, 'disponibles', index)}
              style={{ 
                padding: '10px 20px', 
                backgroundColor: '#ff9800', 
                color: '#000', 
                borderRadius: '8px', 
                fontWeight: 'bold', 
                cursor: 'grab',
                height: '40px',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              {pieza}
            </div>
          ))
        )}
      </div>

      {/* CONTROLES Y RESULTADOS */}
      <div style={{ marginTop: '30px' }}>
        {!juegoTerminado ? (
          <button 
            onClick={verificarOrden}
            disabled={piezasDisponibles.length > 0} // Solo se puede verificar si ya puso todas las piezas
            style={{ 
              padding: '12px 25px', 
              fontSize: '18px', 
              fontWeight: 'bold', 
              backgroundColor: piezasDisponibles.length > 0 ? '#444' : '#4caf50', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: piezasDisponibles.length > 0 ? 'not-allowed' : 'pointer' 
            }}
          >
            Verificar Diagrama
          </button>
        ) : (
          <div style={{ padding: '20px', border: `2px solid ${esGanador ? '#4caf50' : '#f44336'}`, borderRadius: '10px', backgroundColor: '#1a1a1a' }}>
            <h2 style={{ color: esGanador ? '#4caf50' : '#f44336' }}>
              {esGanador ? '¡Arquitectura Perfecta! ✅' : 'Hay una falla de comunicación '}
            </h2>
            {!esGanador && <p>El orden correcto es: Fuente ➔ Emisor ➔ Mensaje ➔ Canal ➔ Receptor</p>}
            <button 
              onClick={reiniciarJuego}
              style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', marginTop: '10px', backgroundColor: '#646cff', color: 'white', border: 'none', borderRadius: '8px' }}
            >
              Reconstruir de nuevo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}