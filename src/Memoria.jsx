import React, { useState, useEffect } from 'react';

// Base de datos de los pares. Cada par comparte un 'pairId'
const paresOriginales = [
  { id: 1, text: "Leones marcando con orina", type: "ejemplo", pairId: "quimica" },
  { id: 2, text: "Comunicación Química", type: "categoria", pairId: "quimica" },
  
  { id: 3, text: "Danza de cortejo de aves", type: "ejemplo", pairId: "kinesica" },
  { id: 4, text: "Kinésica / Movimiento", type: "categoria", pairId: "kinesica" },
  
  { id: 5, text: "Lenguaje de señas", type: "ejemplo", pairId: "verbal" },
  { id: 6, text: "Comunicación Verbal", type: "categoria", pairId: "verbal" },
  
  { id: 7, text: "Canto de un grillo", type: "ejemplo", pairId: "auditiva" },
  { id: 8, text: "Comunicación Auditiva", type: "categoria", pairId: "auditiva" },
  
  { id: 9, text: "Un abrazo entre amigos", type: "ejemplo", pairId: "tactil" },
  { id: 10, text: "Comunicación Táctil", type: "categoria", pairId: "tactil" },
  
  { id: 11, text: "Luz de una luciérnaga", type: "ejemplo", pairId: "visual" },
  { id: 12, text: "Comunicación Visual", type: "categoria", pairId: "visual" }
];

// Función para barajar
const mezclarCartas = (arreglo) => {
  const mezclado = [...arreglo].sort(() => Math.random() - 0.5);
  return mezclado.map(carta => ({ ...carta, isFlipped: false, isMatched: false }));
};

export default function Memoria() {
  const [cartas, setCartas] = useState([]);
  const [cartasVolteadas, setCartasVolteadas] = useState([]);
  const [paresEncontrados, setParesEncontrados] = useState(0);
  const [movimientos, setMovimientos] = useState(0);

  // Iniciar el juego
  useEffect(() => {
    setCartas(mezclarCartas(paresOriginales));
  }, []);

  const manejarClickCarta = (index) => {
    // Evitar clics en cartas ya volteadas, ya emparejadas o si ya hay 2 volteadas
    if (cartas[index].isFlipped || cartas[index].isMatched || cartasVolteadas.length === 2) return;

    // Voltear la carta
    const nuevasCartas = [...cartas];
    nuevasCartas[index].isFlipped = true;
    setCartas(nuevasCartas);

    const nuevasVolteadas = [...cartasVolteadas, index];
    setCartasVolteadas(nuevasVolteadas);

    // Si ya volteamos 2 cartas, verificamos si son par
    if (nuevasVolteadas.length === 2) {
      setMovimientos(movimientos + 1);
      const [index1, index2] = nuevasVolteadas;

      if (nuevasCartas[index1].pairId === nuevasCartas[index2].pairId) {
        // ¡Hicieron Match!
        nuevasCartas[index1].isMatched = true;
        nuevasCartas[index2].isMatched = true;
        setCartas(nuevasCartas);
        setCartasVolteadas([]);
        setParesEncontrados(paresEncontrados + 1);
      } else {
        // No hicieron Match, las regresamos después de 1 segundo
        setTimeout(() => {
          nuevasCartas[index1].isFlipped = false;
          nuevasCartas[index2].isFlipped = false;
          setCartas(nuevasCartas);
          setCartasVolteadas([]);
        }, 1000);
      }
    }
  };

  const reiniciarJuego = () => {
    setCartas(mezclarCartas(paresOriginales));
    setCartasVolteadas([]);
    setParesEncontrados(0);
    setMovimientos(0);
  };

  const juegoTerminado = paresEncontrados === paresOriginales.length / 2;

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto', padding: '20px', textAlign: 'center', color: '#ffffff' }}>
      <h1>Memoria Instintiva</h1>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', padding: '0 20px' }}>
        <span>Movimientos: {movimientos}</span>
        <span>Pares: {paresEncontrados} / {paresOriginales.length / 2}</span>
      </div>

      {juegoTerminado ? (
        <div style={{ padding: '20px', border: '2px solid #4caf50', borderRadius: '10px', backgroundColor: '#1a1a1a', marginTop: '20px' }}>
          <h2 style={{ color: '#4caf50' }}>¡Memoria Perfecta! ✅</h2>
          <p>Completaste todos los pares en {movimientos} movimientos.</p>
          <button 
            onClick={reiniciarJuego}
            style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', marginTop: '10px', backgroundColor: '#646cff', color: 'white', border: 'none', borderRadius: '8px' }}
          >
            Jugar de nuevo
          </button>
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '15px', 
          padding: '10px' 
        }}>
          {cartas.map((carta, index) => (
            <div 
              key={index}
              onClick={() => manejarClickCarta(index)}
              style={{
                height: '100px',
                backgroundColor: carta.isFlipped || carta.isMatched ? (carta.type === 'categoria' ? '#9c27b0' : '#00bcd4') : '#333',
                color: carta.isFlipped || carta.isMatched ? '#fff' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '10px',
                borderRadius: '8px',
                cursor: carta.isMatched ? 'default' : 'pointer',
                fontWeight: 'bold',
                fontSize: '14px',
                boxShadow: carta.isFlipped || carta.isMatched ? 'none' : '2px 2px 5px rgba(0,0,0,0.5)',
                transition: 'all 0.3s',
                transform: carta.isFlipped || carta.isMatched ? 'rotateY(0deg)' : 'rotateY(180deg)'
              }}
            >
              {(carta.isFlipped || carta.isMatched) ? carta.text : '?'}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}