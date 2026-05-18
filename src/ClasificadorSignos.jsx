
import React, { useState, useEffect } from 'react';

// Nuestra base de datos completa con imágenes
const bancoDeSignos = [
  // ÍCONOS 
  { id: 1, concepto: "Dibujo de una cámara en un letrero", imagen: "/camara.png", tipo_correcto: "icono" },
  { id: 2, concepto: "Una pintura o cuadro de un paisaje", imagen: "/cuadroPintura.jpg", tipo_correcto: "icono" },
  { id: 3, concepto: "Una fotografía tuya de perfil", imagen: "/fotoPerfil.jpg", tipo_correcto: "icono" },
  { id: 4, concepto: "Un mapa a escala del metro de la ciudad", imagen: "/metroMapa.jpg", tipo_correcto: "icono" },
  { id: 5, concepto: "Una estatua de bronce de un personaje histórico", imagen: "/estatuaBronce.png", tipo_correcto: "icono" },
  { id: 6, concepto: "Un modelo 3D de un robot cuadrúpedo", imagen: "/modelo3D.jpg", tipo_correcto: "icono" },
  { id: 7, concepto: "El ícono de una carpeta en el escritorio de Windows", imagen: "/carpetaWindows.png", tipo_correcto: "icono" },

  // ÍNDICES 
  { id: 8, concepto: "Huellas de pisadas en un camino de tierra", imagen: "/huellasTierra.png", tipo_correcto: "indice" },
  { id: 9, concepto: "Imagen de una nube negra con un rayo", imagen: "/nubeNegra.png", tipo_correcto: "indice" },
  { id: 10, concepto: "Humo saliendo de una computadora portátil", imagen: "/computadoraHumo.jpg", tipo_correcto: "indice" },
  { id: 11, concepto: "El sonido de una sirena de ambulancia acercándose", imagen: "/ambulanceSound.jpg", tipo_correcto: "indice" },
  { id: 12, concepto: "El cielo oscureciéndose a las 6:00 PM", imagen: "/cieloOscureciendo.jpg", tipo_correcto: "indice" },
  { id: 13, concepto: "Una luz roja intermitente en una placa de hardware", imagen: "/ledRojo.png", tipo_correcto: "indice" },

  // SÍMBOLOS 
  { id: 14, concepto: "Logotipo de Coca-Cola o Apple", imagen: "/logoCocaApple.jpg", tipo_correcto: "simbolo" },
  { id: 15, concepto: "Señales de tránsito normativas", imagen: "/señalNormativa.png", tipo_correcto: "simbolo" },
  { id: 16, concepto: "Escudos heráldicos de una familia", imagen: "/escudosHerádicos.jpg", tipo_correcto: "simbolo" },
  { id: 17, concepto: "El escudo de la UNAM", imagen: "/escudoUnam.png", tipo_correcto: "simbolo" },
  { id: 18, concepto: "La paloma blanca con una rama de olivo (Paz)", imagen: "/palomaConRama.jpg", tipo_correcto: "simbolo" },
  { id: 19, concepto: "El logotipo de la banda Metallica", imagen: "/metallicaLogo.png", tipo_correcto: "simbolo" },
  { id: 20, concepto: "La bandera de México", imagen: "/banderaDeMexico.png", tipo_correcto: "simbolo" }
];

// Función para barajar el arreglo al azar
const mezclarArreglo = (arreglo) => {
  const nuevoArreglo = [...arreglo];
  for (let i = nuevoArreglo.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [nuevoArreglo[i], nuevoArreglo[j]] = [nuevoArreglo[j], nuevoArreglo[i]];
  }
  return nuevoArreglo;
};

export default function ClasificadorSignos() {
  const [preguntas, setPreguntas] = useState([]);
  const [preguntaActual, setPreguntaActual] = useState(0);
  const [puntaje, setPuntaje] = useState(0);
  const [racha, setRacha] = useState(0); 
  const [juegoTerminado, setJuegoTerminado] = useState(false);
  const [feedbackVisual, setFeedbackVisual] = useState(null); 

  useEffect(() => {
    setPreguntas(mezclarArreglo(bancoDeSignos));
  }, []);

  const manejarRespuesta = (tipoElegido) => {
    if (feedbackVisual !== null) return;

    const esCorrecto = tipoElegido === preguntas[preguntaActual].tipo_correcto;

    if (esCorrecto) {
      setPuntaje(puntaje + 1);
      setRacha(racha + 1);
      setFeedbackVisual('correcto');
    } else {
      setRacha(0);
      setFeedbackVisual('incorrecto');
    }

    setTimeout(() => {
      setFeedbackVisual(null); 
      
      const siguientePregunta = preguntaActual + 1;
      if (siguientePregunta < preguntas.length) {
        setPreguntaActual(siguientePregunta);
      } else {
        setJuegoTerminado(true);
      }
    }, 1000); 
  };

  const reiniciarJuego = () => {
    setPreguntas(mezclarArreglo(bancoDeSignos)); 
    setPreguntaActual(0);
    setPuntaje(0);
    setRacha(0);
    setFeedbackVisual(null);
    setJuegoTerminado(false);
  };

  if (preguntas.length === 0) return <div>Cargando...</div>;

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '400px', margin: '0 auto', padding: '20px', textAlign: 'center', color: '#ffffff' }}>
      
      <h1>Clasificador</h1>
      <h1>Semiótico</h1>
      
      {juegoTerminado ? (
        <div style={{ padding: '20px', border: '2px solid #555', borderRadius: '10px', marginTop: '20px', backgroundColor: '#1a1a1a' }}>
          <h2>¡Juego Terminado!</h2>
          <p>Tu puntaje final es: <strong>{puntaje} / {preguntas.length}</strong></p>
          <button 
            onClick={reiniciarJuego}
            style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', marginTop: '10px', backgroundColor: '#646cff', color: 'white', border: 'none', borderRadius: '8px' }}
          >
            Jugar de nuevo
          </button>
        </div>
      ) : (
        <div style={{ backgroundColor: '#1a1a1a', padding: '20px', borderRadius: '10px', border: '1px solid #333' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '14px' }}>
            <span>Puntos: {puntaje}</span>
            <span>Racha 🔥: {racha}</span>
            <span>Pregunta: {preguntaActual + 1}/{preguntas.length}</span>
          </div>

          <div style={{ 
            height: '250px', // Aumenté un poco la altura para que quepa bien la imagen y el texto
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            border: '2px dashed #666', 
            borderRadius: '10px',
            marginBottom: '30px',
            padding: '20px',
            fontSize: '18px',
            fontWeight: 'bold',
            backgroundColor: '#242424',
            position: 'relative'
          }}>
            <div style={{ opacity: feedbackVisual ? 0.3 : 1, transition: 'opacity 0.2s', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <img 
                src={preguntas[preguntaActual].imagen} 
                alt={preguntas[preguntaActual].concepto}
                style={{ maxHeight: '120px', marginBottom: '15px', borderRadius: '8px', objectFit: 'contain' }} 
              />
              <span>{preguntas[preguntaActual].concepto}</span>
            </div>

            {feedbackVisual === 'correcto' && (
              <div style={{ position: 'absolute', fontSize: '80px' }}>✅</div>
            )}
            {feedbackVisual === 'incorrecto' && (
              <div style={{ position: 'absolute', fontSize: '80px' }}>❌</div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button 
              onClick={() => manejarRespuesta('icono')}
              style={{ padding: '15px', fontSize: '18px', backgroundColor: '#e0f7fa', color: '#000', border: '1px solid #00bcd4', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Ícono
            </button>
            <button 
              onClick={() => manejarRespuesta('indice')}
              style={{ padding: '15px', fontSize: '18px', backgroundColor: '#f3e5f5', color: '#000', border: '1px solid #9c27b0', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Índice
            </button>
            <button 
              onClick={() => manejarRespuesta('simbolo')}
              style={{ padding: '15px', fontSize: '18px', backgroundColor: '#fff3e0', color: '#000', border: '1px solid #ff9800', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Símbolo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}