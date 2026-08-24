import { useState } from 'react';

function App() {
  // 1. Estado para el color de fondo
  const [color, setColor] = useState('white');

  // 2. Estados para la posición del círculo (X, Y)
  const [posicion, setPosicion] = useState({ x: 200, y: 200 });
  const [estaArrastrando, setEstaArrastrando] = useState(false);

  // --- Lógica del cambio de fondo (al hacer clic) ---
  function cambiarColor() {
    if (color === 'white') {
      setColor('black');
    } else if (color === 'black') {
      setColor('#FFBF00'); // Ámbar
    } else {
      setColor('white');
    }
  }

  // --- Lógica para arrastrar con el ratón ---
  function iniciarArrastre(e) {
    setEstaArrastrando(true);
  }

  function moverCirculo(e) {
    if (estaArrastrando) {
      // Centramos la posición en el medio del círculo (restando la mitad de su tamaño: 75px)
      setPosicion({
        x: e.clientX - 75,
        y: e.clientY - 75
      });
    }
  }

  function detenerArrastre() {
    setEstaArrastrando(false);
  }

  return (
    // El contenedor principal escucha cuándo se mueve o se suelta el ratón
    <div
      onMouseMove={moverCirculo}
      onMouseUp={detenerArrastre}
      style={{
        backgroundColor: color,
        minHeight: '100vh',
        width: '100vw',
        position: 'relative', // Permite posicionar el círculo en coordenadas exactas
        overflow: 'hidden',
        userSelect: 'none', // Evita que se seleccione texto al arrastrar
        transition: 'background-color 0.3s ease'
      }}
    >
      {/* El Círculo que funciona como Botón y Objeto Arrastrable */}
      <div
        onMouseDown={iniciarArrastre}
        onClick={cambiarColor}
        style={{
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          backgroundColor: '#3498db',
          position: 'absolute', // Posicionamiento libre en pantalla
          left: `${posicion.x}px`,
          top: `${posicion.y}px`,
          cursor: estaArrastrando ? 'grabbing' : 'pointer',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: 'white',
          fontWeight: 'bold',
          boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
        }}
      >
        ¡Hazme clic o arrástrame!
      </div>
    </div>
  );
}

export default App;