import ReactECharts from 'echarts-for-react';

function GraficoCovid({ datos }) {
  if (!datos || !datos.country || !datos.cases) return null;

  const option = {
    title: {
      text: `covid 19 en ${datos.country}`,
    },
    tooltip: {
      trigger: 'item',
    },
    series: [
      {
        name: 'Estadisticas',
        type: 'pie',
        data: [
          { value: datos.cases, name: 'total de casos' },
          { value: datos.deaths, name: 'Muertes' },
          { value: datos.recovered, name: 'Curados' },
        ],
      },
    ],
  };

  return <ReactECharts option={option} />;
}

export default GraficoCovid;
