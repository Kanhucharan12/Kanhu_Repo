import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { SummaryComponent } from './summary/summary.component';
import { DetailedComponent } from './detailed/detailed.component'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MatTabsModule,   // for mat-tab-group and mat-tab
    SummaryComponent, // your custom standalone component
    DetailedComponent // your custom standalone component
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Observation-Ui';
}
