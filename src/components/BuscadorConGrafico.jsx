import { useState } from 'react';
import axios from 'axios';
import Busqueda from './Busqueda';
import GraficoCovid from './GraficoCovid';

function BuscadorConGrafico() {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState('');

  const buscarDatos = async (pais) => {
    try {
      const res = await axios.get(`https://disease.sh/v3/covid-19/countries/${pais}`);
      setDatos(res.data);
      setError('');
    } catch (e) {
      setError('Pais no encontrado');
      setDatos(null);
    }
  };

  return (
    <div>
      <h1>Busca un pais</h1>
      <Busqueda onBuscar={buscarDatos} />
      {error && <p>{error}</p>}
      <GraficoCovid datos={datos} />
    </div>
  );
}

export default BuscadorConGrafico;

