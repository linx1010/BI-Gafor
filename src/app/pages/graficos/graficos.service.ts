import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GraficosService {

  getKpiCards() {
    return {
      totalGasto: 2000,
      eficiencia: 87,
      manutencoesMes: 42
    };
  }

  // DONUT
  getDonut() {
    return [
      { label: 'Preventivas', data: 58 },
      { label: 'Corretivas', data: 22 },
      { label: 'Pneus', data: 12 },
      { label: 'Outros', data: 8 }
    ];
  }

  // STACKED HORIZONTAL
  getStacked() {
    return {
      categories: [
        'North Region',
        'Central Region',
        'South Region',
        'Southeast Region',
        'Northeast Region'
      ],
      series: [
        { label: 'Year 2014', data: [199, 340, 247, 236, 222] },
        { label: 'Year 2017', data: [221, 252, 225, 241, 225] },
        { label: 'Year 2020', data: [229, 213, 196, 212, 237] },
        { label: 'Year 2023', data: [240, 237, 230, 223, 231] },
        { label: 'Year 2026', data: [235, 270, 239, 255, 242] }
      ]
    };
  }

  // GAUGE (po-gauge)
  getGauge() {
    return {
      value: 87,
      ranges: [
        { from: 0, to: 50, label: 'Baixa', color: '#c00000' },
        { from: 50, to: 80, label: 'Média', color: '#d98e00' },
        { from: 80, to: 100, label: 'Alta', color: '#0a7a0a' }
      ]
    };
  }

  // GRÁFICO COMBINADO
  getGraficoCombinado() {
    return {
      categories: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
      series: [
        {
          label: 'Total de Manutenções',
          data: [16, 20, 17, 25, 28, 34]
        },
        {
          label: 'Mediana',
          data: [12, 13, 14, 15, 16, 17],
          type: 'line'
        }
      ]
    };
  }

  // MINI GRÁFICOS
  getMiniGraficos() {
    return [
      {
        title: 'Pneus',
        categories: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        series: [{ label: 'Pneus', data: [3, 4, 5, 3, 7, 2] }]
      },
      {
        title: 'Motor',
        categories: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        series: [{ label: 'Motor', data: [2, 3, 4, 0, 2, 6] }]
      },
      {
        title: 'Freios',
        categories: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        series: [{ label: 'Freios', data: [1, 2, 2, 3, 1, 4] }]
      }
    ];
  }
}
