import { Injectable } from '@angular/core';
import { PrioridadeItem } from './prioridades.model';

@Injectable({
  providedIn: 'root'
})
export class PrioridadesService {

  getPrioridades(): PrioridadeItem[] {
    return [
      {
        placa: 'ABC-1234',
        frota: 'CAV-01',
        tipoManutencao: 'Preventiva',
        kmAtual: 9800,
        kmPrevisto: 10000,
        dataPrevista: '2026-03-15',
        diasRestantes: -2,
        prioridade: 'vermelho',
        status: 'Vencida',
        osNumero: 'OS-1023'
      },
      {
        placa: 'DEF-5678',
        frota: 'TRK-22',
        tipoManutencao: 'Pneus',
        kmAtual: 45000,
        kmPrevisto: 45000,
        dataPrevista: '2026-03-12',
        diasRestantes: 0,
        prioridade: 'roxo',
        status: 'Bloqueado',
        osNumero: null
      },
      {
        placa: 'GHI-9012',
        frota: 'VAN-07',
        tipoManutencao: 'Emergencial',
        kmAtual: 18500,
        kmPrevisto: 20000,
        dataPrevista: '2026-03-20',
        diasRestantes: 5,
        prioridade: 'amarelo',
        status: 'A vencer',
        osNumero: null
      },
      {
        placa: 'JKL-3456',
        frota: 'CAR-15',
        tipoManutencao: 'Corretiva',
        kmAtual: 12000,
        kmPrevisto: 15000,
        dataPrevista: '2026-04-01',
        diasRestantes: 20,
        prioridade: 'verde',
        status: 'OK',
        osNumero: 'OS-1099'
      }
    ];
  }
}
