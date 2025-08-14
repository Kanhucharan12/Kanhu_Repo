import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, Observable, switchMap, tap } from 'rxjs';
import { Observation, ObservationData } from '../models/observation.model';
import { environment } from '../environment'; 

@Injectable({ providedIn: 'root' })
export class ObservationService {
  
  private baseUrl = environment.apiUrl;
  private selectedIndexSubject = new BehaviorSubject<number>(0);
  selectedIndex$ = this.selectedIndexSubject.asObservable();
private datas$ = new BehaviorSubject<ObservationData[]>([]);
  constructor(private http: HttpClient) {}

  loadDatas(): void {
    this.getDatas().subscribe(d => this.datas$.next(d));
  }

  getDatas(): Observable<ObservationData[]> {
    return this.http
      .get<Observation>(`${this.baseUrl}/api/Observation/GetObservation`)
      .pipe(map(obs => obs.datas || []));
  }
getDatasStream(): Observable<ObservationData[]> {
    return this.datas$.asObservable();
  }
  /** Updates only one data entry inside the Observation */
  updateData(index: number, payload: ObservationData): Observable<any> {
    return this.getDatas().pipe(
      switchMap(datas => {
        datas[index] = payload;
        const updatedObs: Observation = {
          id: 1,
          name: 'Updated Observation',
          datas
        };
        return this.http
          .put(`${this.baseUrl}/api/Observation/UpdateObservation`, updatedObs)
          .pipe(tap(() => this.datas$.next(datas)));
      })
    );
  }
  selectIndex(i: number) {
    this.selectedIndexSubject.next(i);
  }
}
