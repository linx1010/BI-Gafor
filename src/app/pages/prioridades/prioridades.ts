import { Component, OnInit } from '@angular/core';
import { PoTableModule, PoTagModule, PoTagType } from "@po-ui/ng-components";
import { PrioridadesService } from './prioridades.service';
import { PrioridadeItem } from './prioridades.model';

@Component({
  selector: 'app-prioridades',
  standalone: true,
  imports: [PoTableModule, PoTagModule],
  templateUrl: './prioridades.html',
  styleUrls: ['./prioridades.scss'],
})
export class PrioridadesComponent implements OnInit {

  itens: PrioridadeItem[] = [];

  columns = [
    { property: 'placa', label: 'Placa' },
    { property: 'frota', label: 'Frota' },
    { property: 'tipoManutencao', label: 'Tipo' },
    { property: 'kmAtual', label: 'KM Atual' },
    { property: 'kmPrevisto', label: 'KM Previsto' },
    { property: 'dataPrevista', label: 'Data Prevista', type: 'date' },
    { property: 'diasRestantes', label: 'Dias Restantes' },
    { property: 'status', label: 'Status' },
    { property: 'prioridade', label: 'Prioridade', type: 'label',
      labels: [
          { value: 'roxo', color: 'purple', label: 'Roxo', icon:'an an-biohazard' },
          { value: 'vermelho', color: 'red', label: 'Vermelho', icon:'an an-warning'},
          { value: 'amarelo', color: ' yellow', label: 'Amarelo', icon:'an an-exclamation-mark' },
          { value: 'verde', label: 'Verde', type: PoTagType.Success },
          { value: 'stock', color: 'rgb(201, 53, 125)', label: 'Stock', icon: 'an an-package' }
        ]
     },
    { property: 'osNumero', label: 'OS' }
  ];

  constructor(private prioridadesService: PrioridadesService) {}

  ngOnInit() {
    this.itens = this.prioridadesService.getPrioridades();
  }

  getTagType(prioridade: string): PoTagType {
    switch (prioridade) {
      case 'verde': return PoTagType.Success;
      case 'amarelo': return PoTagType.Warning;
      case 'vermelho': return PoTagType.Danger;
      case 'preto': return PoTagType.Neutral;
      default: return PoTagType.Neutral;
    }
  }
}
