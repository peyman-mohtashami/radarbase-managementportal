import {RadarOption} from "../../../../shared/components/mat-dynamic-input/mat-dynamic-input.component";

export interface RadarProtocol extends Record<string, any> {
  name: string;
  type?: string;
  showIntroduction?: boolean;
  showInCalendar?: boolean;
  isDemo?: boolean;
  order?: number;
  questionnaire: {
    repository?: string;
    name?: string;
    avsc?: string; //questionnaire
  };
  startText?: Record<string, string>;
  endText?: Record<string, string>;
  warn?: Record<string, string>;
  estimatedCompletionTime?: number;
  protocol: RadarSubProtocol;
  // description?: string;
  // createdAt?: string;
  // modifiedAt?: string;
  // createdBy?: string;
  // modifiedBy?: string;
  // attributes?: Record<string, string>;
}

export interface RadarSubProtocol {
  repeatProtocol: {
    unit: string;
    amount: number;
  };
  repeatQuestionnaire: {
    unit: string;
    unitsFromZero: number[];
  };
  reminders?: {
    unit: string;
    amount: number;
    repeat: number;
    // title?: Record<string, string>;
    // text?: Record<string, string>;
  };
  // clinicalProtocol?: {
  //   requiresInClinicCompletion?: boolean;
  //   repeatAfterClinicVisit?: {
  //     unit?: string;
  //     unitsFromZero?: number[];
  //   };
  // };
  notification?: {
    title?: Record<string, string>;
    text?: Record<string, string>;
  };
  completionWindow: {
    unit: string;
    amount: number;
  };
}

export interface AppProtocol extends RadarProtocol {
  // id?: number | string;
  _name: string;
  _search?: string;
  languages: RadarOption[];
  onDemand: boolean;
}

