import { Injectable } from '@angular/core';
import {
  Resolve,
  ActivatedRouteSnapshot,
} from '@angular/router';
import { Observable } from "rxjs";
// import { QueryParams } from '@ngrx/data';

import { ProtocolService } from './protocol.service';
import { Store } from "@ngrx/store";
import {AppProtocol} from "../models/protocol";

@Injectable({providedIn: 'root'})
export class ProtocolsResolver implements Resolve<AppProtocol[]> {
  constructor(private entityService: ProtocolService, private store: Store) {
    console.log(8, "ProtocolsResolver constructor")
  }

  resolve(route: ActivatedRouteSnapshot):
    | Observable<AppProtocol[]>
    | Promise<AppProtocol[]>
    | AppProtocol[] {
    // const params: QueryParams = { ...route.queryParams };
    return this.entityService.getAll();
    // return this.entityService.getWithQuery(params);
  }
}
