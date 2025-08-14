import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormArray, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ObservationService } from '../services/observation.service';
import { ObservationData, PropertyModel } from '../models/observation.model';

@Component({
  selector: 'app-detailed', // <-- matches <app-detail> in your template
 
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './detailed.component.html',
  styleUrls: ['./detailed.component.css']
})
export class DetailedComponent implements OnInit, OnDestroy {
  datas: ObservationData[] = [];
  form!: FormGroup;
  selectedIndex = 0;
  private sub?: Subscription;
  propTypes: string[] = [];

  constructor(public svc: ObservationService, private fb: FormBuilder) {}

  ngOnInit() {
    // empty form first
    this.form = this.fb.group({
      samplingTime: [''],
      properties: this.fb.array([])
    });

    this.loadDatas();
    this.sub = this.svc.selectedIndex$.subscribe(i => {
      this.selectedIndex = i;
      this.buildFormForIndex(i);
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  loadDatas() {
    this.svc.getDatas().subscribe(d => {
      this.datas = d || [];
      this.buildFormForIndex(this.selectedIndex);
    });
  }

  buildFormForIndex(index: number) {
    if (!this.datas.length || index < 0 || index >= this.datas.length) {
      this.form = this.fb.group({ samplingTime: [''], properties: this.fb.array([]) });
      return;
    }

    const selected = this.datas[index];
    this.propTypes = (selected.properties || []).map((p: PropertyModel) => typeof p.value);

    const props = (selected.properties || []).map((p: PropertyModel) =>
      this.fb.group({ label: [p.label], value: [p.value] })
    );

    this.form = this.fb.group({
      samplingTime: [selected.samplingTime],
      properties: this.fb.array(props)
    });
  }

  get properties(): FormArray {
    return this.form.get('properties') as FormArray;
  }

  typeFor(i: number) {
    const t = this.propTypes[i];
    if (t) return t;
    const v = this.properties.at(i).get('value')!.value;
    return typeof v;
  }

  save() {
    if (!this.datas || this.selectedIndex < 0 || this.selectedIndex >= this.datas.length) return;
    const fv = this.form.value;
    const props = fv.properties.map((p: any, idx: number) => {
      const t = this.propTypes[idx];
      let val: any = p.value;
      if (t === 'number') val = Number(p.value);
      else if (t === 'boolean') val = !!p.value;
      else val = p.value;
      return { label: p.label, value: val };
    });

    const payload: ObservationData = { samplingTime: fv.samplingTime, properties: props };
    this.svc.updateData(this.selectedIndex, payload).subscribe(() => {
      alert('Saved successfully');
      this.loadDatas();
      window.location.reload();

    });
  }
}
