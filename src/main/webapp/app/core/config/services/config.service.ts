import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { Observable, of } from "rxjs";
import { catchError, map, tap } from 'rxjs/operators';

import { DEFAULT_CONFIG } from '../consts/default-config.const';
import { environment } from '../../../../environments/environment';
import {Store} from "@ngrx/store";
import {ConfigActions} from "../store/action.types";
import {ConfigState} from "../models/config.model";
import {provideImgixLoader} from "@angular/common";

@Injectable({providedIn: 'root'})
export class ConfigService {
  constructor(
    private http: HttpClient,
    private store: Store<ConfigState>) {}

  init(): Observable<ConfigState> {
    const configUrl = 'https://peyman-mohtashami.github.io/radarbase-console-config/assets/config/config.json';

    return new Observable<ConfigState>(observer => {
      fetch(configUrl, {
        mode: 'cors',  // Enable CORS
        headers: {
          'Accept': 'application/json'
        }
      })
        .then(response => response.json())
        .then(config => {
          console.log('Class: ConfigService, Function: , Line 31 config' , config);
          const validatedConfig = this.validateConfig(config);
          this.store.dispatch(ConfigActions.setConfig(validatedConfig));
          observer.next(validatedConfig);
          observer.complete();
        })
        .catch(error => {
          console.log('Error fetching config:', error);
          const defaultConfig = DEFAULT_CONFIG;
          this.store.dispatch(ConfigActions.setConfig(defaultConfig));
          observer.next(defaultConfig);
          observer.complete();
        });
    });
    // const configUrl = 'https://peyman-mohtashami.github.io/radarbase-console-config/assets/config/config.json';
    // // Use jsonp instead of regular http.get
    // return this.http.jsonp<string>(configUrl, 'callback').pipe(
    //   map((config) => {
    //     console.log('Class: ConfigService, Function: config, Line 24 ' , config);
    //     return this.validateConfig(JSON.parse(config))
    //   }),
    //   catchError(() => {
    //     console.log('Class: ConfigService, Function: , Line 29 ' , );
    //     return of(DEFAULT_CONFIG)
    //   }),
    //   tap((config) => {
    //     this.store.dispatch(ConfigActions.setConfig(config))
    //   }),
    // )

    // // get config file path from appconfig mp
    // const configUrl = 'https://peyman-mohtashami.github.io/radarbase-console-config/assets/config/config.json';
    // // get the config file from the path
    // return this.http.get<string>(configUrl).pipe(
    //       map((config) => {
    //         console.log('Class: ConfigService, Function: config, Line 24 ' , config);
    //         return this.validateConfig(JSON.parse(config))
    //       }),
    //       catchError(() => {
    //         console.log('Class: ConfigService, Function: , Line 29 ' , );
    //         return of(DEFAULT_CONFIG)
    //       }),
    //       tap((config) => {
    //           console.log('Class: ConfigService, Function: , Line 29 config' , config);
    //         this.store.dispatch(ConfigActions.setConfig(config))
    //       }),
    // )
    // store the config in store


      // const url = 'http://localhost/appconfig/api/global/config/ManagementPortalapp';
      // const token = localStorage.getItem('access_token');
      // const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
      // return this.http.get<string>(url, {headers}).pipe(
      //       map((config) => this.validateConfig(JSON.parse(config))),
      //       catchError(() => of(DEFAULT_CONFIG)),
      //       tap((config) => {
      //           console.log('Class: ConfigService, Function: , Line 24 config' , config);
      //         this.store.dispatch(ConfigActions.setConfig(config))
      //       }),
      // )
    return this.http.get<ConfigState>(environment.configUrl || "assets/config/config.json").pipe(
      map((config) => this.validateConfig(config)),
      catchError(() => of(DEFAULT_CONFIG)),
      tap((config) => {
        this.store.dispatch(ConfigActions.setConfig(config))
      }),
    );
  }

  protected validateConfig(config: ConfigState): ConfigState {
    //TODO implement validation
    return config;
    if (config.logo) {
      return config;
    }
    return DEFAULT_CONFIG;
  }
}
