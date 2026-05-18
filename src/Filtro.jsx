import React, { useState, useEffect } from 'react';

const bancoFiltro = [
  { id: 1, concepto: "Un graffiti en la pared", tipo: "verbal" },
  { id: 2, concepto: "Lenguaje de señas", tipo: "verbal" },
  { id: 3, concepto: "Evitar la mirada", tipo: "noverbal" },
  { id: 4, concepto: "Un correo electrónico", tipo: "verbal" },
  { id: 5, concepto: "Un grito de dolor", tipo: "noverbal" },
  { id: 6, concepto: "Perfume muy fuerte", tipo: "noverbal" },
  { id: 7, concepto: "Vestimenta formal", tipo: "noverbal" },
  { id: 8, concepto: "Un poema recitado", tipo: "verbal" },
  { id: 9, concepto: "Cruzar los brazos", tipo: "noverbal" },
  { id: 10, concepto: "Código Morse", tipo: "verbal" },
  { id: 11, concepto: "Un guiño", tipo: "noverbal" },
  { id: 12, concepto: "Bostezar", tipo: "noverbal" },
  { id: 13, concepto: "Chat de WhatsApp", tipo: "verbal" },
  { id: 14, concepto: "Un apretón de manos", tipo: "noverbal" },
  { id: 15, concepto: "La letra de una canción", tipo: "verbal" }
];

export default function Filtro() {
  const [preguntas, setPreguntas] = useState([]);
  const [index, setIndex] = useState(0);
  const [puntaje, setPuntaje] = useState(0);
  const [tiempo, setTiempo] = useState(3);
  const [juegoTerminado, setJuegoTerminado] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setPreguntas([...bancoFiltro].sort(() => Math.random() - 0.5));
  }, []);

  useEffect(() => {
    if (juegoTerminado || feedback) return;
    if (tiempo === 0) {
      manejarRespuesta('timeout');
      return;
    }
    const timer = setInterval(() => setTiempo(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [tiempo, feedback, juegoTerminado]);

  const manejarRespuesta = (eleccion) => {
    const esCorrecto = eleccion === preguntas[index].tipo;
    if (esCorrecto) setPuntaje(p => p + 1);
    
    setFeedback(esCorrecto ? '✅' : '❌');

    setTimeout(() => {
      if (index + 1 < preguntas.length) {
        setIndex(index + 1);
        setTiempo(3);
        setFeedback(null);
      } else {
        setJuegoTerminado(true);
      }
    }, 800);
  };

  if (preguntas.length === 0) return <div>Cargando...</div>;

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '400px', margin: '0 auto', padding: '20px', textAlign: 'center', color: '#fff' }}>
      <h1>El Filtro</h1>
      <p>¿Verbal o No Verbal? ¡Rápido!</p>

      {juegoTerminado ? (
        <div style={{ padding: '20px', border: '2px solid #646cff', borderRadius: '15px', backgroundColor: '#1a1a1a' }}>
          <h2>Resultados</h2>
          <p style={{ fontSize: '24px' }}>{puntaje} / {preguntas.length}</p>
          <button onClick={() => window.location.reload()} style={{ padding: '10px 20px', borderRadius: '8px', cursor: 'pointer' }}>Reiniciar Arcade</button>
        </div>
      ) : (
        <div style={{ backgroundColor: '#1a1a1a', padding: '30px', borderRadius: '20px', border: '1px solid #333', position: 'relative' }}>
          <div style={{ height: '5px', backgroundColor: '#333', width: '100%', marginBottom: '20px', borderRadius: '10px' }}>
            <div style={{ height: '100%', backgroundColor: tiempo < 2 ? '#ff4d4d' : '#4caf50', width: `${(tiempo / 3) * 100}%`, transition: 'width 1s linear' }} />
          </div>

          <div style={{ height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: 'bold' }}>
            {feedback ? <span style={{ fontSize: '60px' }}>{feedback}</span> : preguntas[index].concepto}
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button onClick={() => manejarRespuesta('noverbal')} style={{ flex: 1, padding: '20px', backgroundColor: '#ff823a', color: '#000', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}>NO VERBAL</button>
            <button onClick={() => manejarRespuesta('verbal')} style={{ flex: 1, padding: '20px', backgroundColor: '#dcfd8b', color: '#000', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}>VERBAL</button>
          </div>
        </div>
      )}
    </div>
  );
}