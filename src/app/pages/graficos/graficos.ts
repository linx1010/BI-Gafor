import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PoChartModule, PoChartType, PoWidgetModule, PoGaugeModule, PoContainerModule } from '@po-ui/ng-components';
import { GraficosService } from './graficos.service';
import { PoGridModule } from '@po-ui/ng-components';


@Component({
  selector: 'app-graficos',
  standalone: true,
  imports: [
    CommonModule,
    PoChartModule,
    PoWidgetModule,
    PoGaugeModule,
    PoContainerModule, 
    PoGridModule
],
  templateUrl: './graficos.html',
  styleUrls: ['./graficos.scss'],
})
export class GraficosComponent implements OnInit {

  kpis: any = {};

  donutSeries: any[] = [];
  chartTypeDonut = PoChartType.Donut;

  evolucaoStackedCategories: string[] = [];
  evolucaoStackedSeries: any[] = [];
  chartTypeBar = PoChartType.Bar;
  stackedOptions = { stacked: true };

  gauge: any = {};

  graficoCombinadoCategories: string[] = [];
  graficoCombinadoSeries: any[] = [];

  miniGraficos: any[] = [];
  chartTypeLine = PoChartType.Line;

  constructor(private service: GraficosService) {}

  ngOnInit() {

    this.kpis = this.service.getKpiCards();

    this.donutSeries = this.service.getDonut();

    const stacked = this.service.getStacked();
    this.evolucaoStackedCategories = stacked.categories;
    this.evolucaoStackedSeries = stacked.series;

    this.gauge = this.service.getGauge();

    const combinado = this.service.getGraficoCombinado();
    this.graficoCombinadoCategories = combinado.categories;
    this.graficoCombinadoSeries = combinado.series;

    this.miniGraficos = this.service.getMiniGraficos();
  }
}
