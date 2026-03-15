import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class KpisService {

  getKpis() {
    return {
      preventivasVencidas: 12,
      preventivasProximas: 8,
      preventivasOk: 34,
      preventivasBloqueadas: 3,
      osPendentes: 5,
      preventivasPneus: 4
    };
  }
}
