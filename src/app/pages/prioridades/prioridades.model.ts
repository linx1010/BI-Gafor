export interface PrioridadeItem {
  placa: string;
  frota: string;
  tipoManutencao: string; // Preventiva, Emergencial, Pneus, etc.
  kmAtual: number;
  kmPrevisto: number;
  dataPrevista: string;
  diasRestantes: number;
  prioridade: 'verde' | 'amarelo' | 'vermelho' | 'roxo';
  status: string;
  osNumero?: string | null;
}
