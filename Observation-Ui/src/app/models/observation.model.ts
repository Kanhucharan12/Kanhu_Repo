// src/app/models/observation.model.ts
export interface PropertyModel {
  label: string;
  value: any; // you can change to unknown if you prefer stricter typing
}

export interface ObservationData {
  samplingTime: string; // ISO 8601
  properties: PropertyModel[];
}

export interface Observation {
  id: number;
  name: string;
  datas: ObservationData[]; // keep 'data' — if your API uses 'datas' change here & services accordingly
}

