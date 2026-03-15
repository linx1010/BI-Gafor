import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import {
  PoMenuItem,
  PoMenuModule,
  PoPageModule,
  PoToolbarModule,
} from '@po-ui/ng-components';

import {KpisComponent} from './pages/kpis/kpis';
import {GraficosComponent} from './pages/graficos/graficos';
import {PrioridadesComponent} from './pages/prioridades/prioridades';
import {AutoUpdateComponent} from './pages/auto-update/auto-update';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    PoToolbarModule,
    PoMenuModule,
    PoPageModule,
    KpisComponent,
    GraficosComponent,
    PrioridadesComponent,
    AutoUpdateComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {

  activePage: string = 'kpis';
  pageTitle: string = 'KPI`s';

  readonly pageTitles: any = {
    kpis: 'KPI`s',
    graficos: 'Gráficos',
    prioridades: 'Prioridades',
    auto: 'Atualização Automática'
  };

  readonly menus: Array<PoMenuItem> = [
    { label: 'KPI`s', action: () => this.changePage('kpis'), icon:'an an-radio-signal'},
    { label: 'Graficos', action: () => this.changePage('graficos'), icon:'an an-chart-line' },
    { label: 'Prioridades', action: () => this.changePage('prioridades'), icon:'an an-flag' },
    { label: 'Atualização Automática', action: () => this.changePage('auto'), icon:'an an-arrows-clockwise' },
  ];

  changePage(page: string) {
    this.activePage = page;
    this.pageTitle = this.pageTitles[page];
  }
}
