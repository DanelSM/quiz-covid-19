
import { useState } from 'react';

function Busqueda({ onBuscar }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e)=>{
    e.preventDefault();
    if (input.trim()) {
      onBuscar(input);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  );
}

export default Busqueda;
