import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ObservationService } from '../services/observation.service';
import { ObservationData } from '../models/observation.model'; 

@Component({
  selector: 'app-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.css']
})
export class SummaryComponent implements OnInit {
  datas: ObservationData[] = [];
  headers: string[] = [];

  constructor(private svc: ObservationService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.svc.getDatas().subscribe(d => {
      this.datas = d;

      // Fix duplicate label issue (case-insensitive)
      const allLabels = new Map<string, string>(); // key: lowercase, value: original casing
      d.forEach(x => {
        x.properties?.forEach(p => {
          const key = p.label?.toLowerCase().trim();
          if (key && !allLabels.has(key)) {
            allLabels.set(key, p.label.trim());
          }
        });
      });

      this.headers = Array.from(allLabels.values());
    });
  }

  displayValue(row: any, label: string) {
    const p = row.properties?.find((x: any) => x.label?.trim().toLowerCase() === label.trim().toLowerCase());
    return p ? String(p.value) : '';
  }

  editRow(i: number) {
    this.svc.selectIndex(i);
  }
}
