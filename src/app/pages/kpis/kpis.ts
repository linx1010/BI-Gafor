import { Component, OnInit } from '@angular/core';
import { PoWidgetModule, PoInfoModule } from '@po-ui/ng-components';
import { KpisService } from './kpis.service';

@Component({
  selector: 'app-kpis',
  standalone: true,
  imports: [PoWidgetModule, PoInfoModule],
  templateUrl: './kpis.html',
  styleUrls: ['./kpis.scss'],
})
export class KpisComponent implements OnInit {

  kpis: any = {};

  constructor(private kpisService: KpisService) {}

  ngOnInit() {
    this.kpis = this.kpisService.getKpis();
  }
}
