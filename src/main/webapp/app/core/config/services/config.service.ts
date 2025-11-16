import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { Observable, of } from "rxjs";
import {catchError, map, switchMap, tap} from 'rxjs/operators';

import { DEFAULT_CONFIG } from '../consts/default-config.const';
import { environment } from '../../../../environments/environment';
import {Store} from "@ngrx/store";
import {ConfigActions} from "../store/action.types";
import {ConfigState} from "../models/config.model";
import {provideImgixLoader} from "@angular/common";
import {RadarConfigBundle} from "../../../admin/entities/config/models/config";
import {
  getGlobalConfiguration,
  getProjectConfiguration,
  getSubjectConfiguration
} from "../../../admin/entities/config/mock/mock-configs";

@Injectable({providedIn: 'root'})
export class ConfigService {
  constructor(
    private http: HttpClient,
    private store: Store<ConfigState>) {}

  init(): Observable<ConfigState> {
    const accessToken = localStorage.getItem('access_token');
    // const accessToken = "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdWQiOlsicmVzX2FwcGNvbmZpZyIsInJlc19yZXN0QXV0aG9yaXplciIsInJlc19NYW5hZ2VtZW50UG9ydGFsIiwicmVzX3VwbG9hZCJdLCJzb3VyY2VzIjpbXSwicm9sZXMiOlsiUk9MRV9TWVNfQURNSU4iXSwiYXV0aG9yaXRpZXMiOlsiUk9MRV9TWVNfQURNSU4iXSwic2NvcGUiOlsiU09VUkNFVFlQRS5DUkVBVEUiLCJTT1VSQ0VUWVBFLlJFQUQiLCJTT1VSQ0VUWVBFLlVQREFURSIsIlNPVVJDRVRZUEUuREVMRVRFIiwiU09VUkNFREFUQS5DUkVBVEUiLCJTT1VSQ0VEQVRBLlJFQUQiLCJTT1VSQ0VEQVRBLlVQREFURSIsIlNPVVJDRURBVEEuREVMRVRFIiwiU09VUkNFLkNSRUFURSIsIlNPVVJDRS5SRUFEIiwiU09VUkNFLlVQREFURSIsIlNPVVJDRS5ERUxFVEUiLCJTVUJKRUNULkNSRUFURSIsIlNVQkpFQ1QuUkVBRCIsIlNVQkpFQ1QuVVBEQVRFIiwiU1VCSkVDVC5ERUxFVEUiLCJVU0VSLkNSRUFURSIsIlVTRVIuUkVBRCIsIlVTRVIuVVBEQVRFIiwiVVNFUi5ERUxFVEUiLCJST0xFLkNSRUFURSIsIlJPTEUuUkVBRCIsIlJPTEUuVVBEQVRFIiwiUk9MRS5ERUxFVEUiLCJQUk9KRUNULkNSRUFURSIsIlBST0pFQ1QuUkVBRCIsIlBST0pFQ1QuVVBEQVRFIiwiUFJPSkVDVC5ERUxFVEUiLCJPUkdBTklaQVRJT04uQ1JFQVRFIiwiT1JHQU5JWkFUSU9OLlJFQUQiLCJPUkdBTklaQVRJT04uVVBEQVRFIiwiT1JHQU5JWkFUSU9OLkRFTEVURSIsIk9BVVRIQ0xJRU5UUy5DUkVBVEUiLCJPQVVUSENMSUVOVFMuUkVBRCIsIk9BVVRIQ0xJRU5UUy5VUERBVEUiLCJPQVVUSENMSUVOVFMuREVMRVRFIiwiQVVESVQuUkVBRCIsIkFVVEhPUklUWS5SRUFEIiwiTUVBU1VSRU1FTlQuUkVBRCIsIk1FQVNVUkVNRU5ULkNSRUFURSJdLCJzdWIiOiJhZG1pbiIsImlzcyI6Ik1hbmFnZW1lbnRQb3J0YWwiLCJ1c2VyX25hbWUiOiJhZG1pbiIsImNsaWVudF9pZCI6Ik1hbmFnZW1lbnRQb3J0YWxhcHAiLCJncmFudF90eXBlIjoicGFzc3dvcmQiLCJleHAiOjE3NjMyOTk5NzcsImlhdCI6MTc2MzI4NTU3N30.ZZFHtjQ7DfXgiaeZapUmdxWP2fuegnxYuCI9DsUi4HIYoA2UKZ9keVGhjJ_gik917DpzSb5MOU9gPWllGeR--Q";


    const appConfigBaseUrl = 'http://localhost/appconfig/api';
    const managementClientId = 'ManagementPortalapp';
    const appConfigUrl = `${appConfigBaseUrl}/global/config/${managementClientId}`;

    // Wrap fetch-based logic into an Observable
    return new Observable<ConfigState>((observer) => {
      fetch(appConfigUrl, {
        method: 'GET',
        headers: {
          ...(accessToken ? {Authorization: `Bearer ${accessToken}`} : {})
        }
      })
        .then(async (response) => {
          if (!response.ok) {
            throw new Error(`AppConfig request failed with status ${response.status}`);
          }

          const bundle = await response.json() as {
            config: { name: string; value: string }[];
          };

          const configEntry = bundle.config?.find(c => c.name === 'config');

          if (!configEntry?.value) {
            throw new Error('No "config" entry in AppConfig bundle');
          }

          fetch(configEntry.value, {
            method: 'GET',
          })
            .then(async (configResponse) => {
              if (!configResponse.ok) {
                throw new Error(`ConfigUrl request failed with status ${configResponse.status}`);
              }
              try {
                const parsed = await configResponse.json();
                const validated = this.validateConfig(parsed);
                console.log('Class: ConfigService, Function: , Line 67 validated' , validated);
                this.store.dispatch(ConfigActions.setConfig(validated));
                observer.next(validated);
                observer.complete();
              } catch {
                throw new Error('Failed to parse config JSON from configUrl***');
              }
            }).catch(() => {
            this.store.dispatch(ConfigActions.setConfig(DEFAULT_CONFIG));
            observer.next(DEFAULT_CONFIG);
            observer.complete();
            })
        })
        .catch(() => {
          this.store.dispatch(ConfigActions.setConfig(DEFAULT_CONFIG));
          observer.next(DEFAULT_CONFIG);
          observer.complete();
        });
    })
  }

  // init(): Observable<ConfigState> {
  //   // get config url from appconfig
  //   // if available get config from the url
  //   //  if success => validate => store the config in store
  //   //  else => get config from the default url
  //   //    if success => validate => store the config in store
  //   //    else => use default config
  //   // else get config from the default url
  //   //  if success => store the config in store
  //   //  else => use default config
  //
  //   // const accessToken = localStorage.getItem('access_token');
  //   const accessToken = "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdWQiOlsicmVzX2FwcGNvbmZpZyIsInJlc19yZXN0QXV0aG9yaXplciIsInJlc19NYW5hZ2VtZW50UG9ydGFsIiwicmVzX3VwbG9hZCJdLCJzb3VyY2VzIjpbXSwicm9sZXMiOlsiUk9MRV9TWVNfQURNSU4iXSwiYXV0aG9yaXRpZXMiOlsiUk9MRV9TWVNfQURNSU4iXSwic2NvcGUiOlsiU09VUkNFVFlQRS5DUkVBVEUiLCJTT1VSQ0VUWVBFLlJFQUQiLCJTT1VSQ0VUWVBFLlVQREFURSIsIlNPVVJDRVRZUEUuREVMRVRFIiwiU09VUkNFREFUQS5DUkVBVEUiLCJTT1VSQ0VEQVRBLlJFQUQiLCJTT1VSQ0VEQVRBLlVQREFURSIsIlNPVVJDRURBVEEuREVMRVRFIiwiU09VUkNFLkNSRUFURSIsIlNPVVJDRS5SRUFEIiwiU09VUkNFLlVQREFURSIsIlNPVVJDRS5ERUxFVEUiLCJTVUJKRUNULkNSRUFURSIsIlNVQkpFQ1QuUkVBRCIsIlNVQkpFQ1QuVVBEQVRFIiwiU1VCSkVDVC5ERUxFVEUiLCJVU0VSLkNSRUFURSIsIlVTRVIuUkVBRCIsIlVTRVIuVVBEQVRFIiwiVVNFUi5ERUxFVEUiLCJST0xFLkNSRUFURSIsIlJPTEUuUkVBRCIsIlJPTEUuVVBEQVRFIiwiUk9MRS5ERUxFVEUiLCJQUk9KRUNULkNSRUFURSIsIlBST0pFQ1QuUkVBRCIsIlBST0pFQ1QuVVBEQVRFIiwiUFJPSkVDVC5ERUxFVEUiLCJPUkdBTklaQVRJT04uQ1JFQVRFIiwiT1JHQU5JWkFUSU9OLlJFQUQiLCJPUkdBTklaQVRJT04uVVBEQVRFIiwiT1JHQU5JWkFUSU9OLkRFTEVURSIsIk9BVVRIQ0xJRU5UUy5DUkVBVEUiLCJPQVVUSENMSUVOVFMuUkVBRCIsIk9BVVRIQ0xJRU5UUy5VUERBVEUiLCJPQVVUSENMSUVOVFMuREVMRVRFIiwiQVVESVQuUkVBRCIsIkFVVEhPUklUWS5SRUFEIiwiTUVBU1VSRU1FTlQuUkVBRCIsIk1FQVNVUkVNRU5ULkNSRUFURSJdLCJzdWIiOiJhZG1pbiIsImlzcyI6Ik1hbmFnZW1lbnRQb3J0YWwiLCJ1c2VyX25hbWUiOiJhZG1pbiIsImNsaWVudF9pZCI6Ik1hbmFnZW1lbnRQb3J0YWxhcHAiLCJncmFudF90eXBlIjoicGFzc3dvcmQiLCJleHAiOjE3NjMyMzU0OTksImlhdCI6MTc2MzIyMTA5OX0.lMmDwi_C2xsVy8oQZ51oQNUzaZ-KUz8XiMs_m3r-seHcBGVEFoGJGW9vthEIpHi8etyNI72_CzBF90eNJL9rnw"
  //
  //   console.log('Class: ConfigService, Function: init, Line 37 accessToken' , accessToken);
  //   const headers = accessToken
  //     ? new HttpHeaders().set('Authorization', `Bearer ${accessToken}`)
  //     : new HttpHeaders();
  //   console.log('Class: ConfigService, Function: init, Line 41 headers' , headers);
  //   const appConfigBaseUrl = 'http://localhost/appconfig/api';
  //   const managementPortalClientId = 'ManagementPortalapp';
  //   const defaultConfigUrl = environment.configUrl || 'assets/config/config.json';
  //   console.log('Class: ConfigService, Function: init, Line 45 defaultConfigUrl' , defaultConfigUrl);
  //
  //   // 1) Try to get config from the appconfig backend
  //   return this.http.get<RadarConfigBundle>(
  //     `${appConfigBaseUrl}/global/config/${managementPortalClientId}`,
  //     { headers }
  //   ).pipe(
  //     // 2) Extract the "config" entry (a JSON string)
  //     map((configBundle) => {
  //       console.log('Class: ConfigService, Function: , Line 54 configBundle' , configBundle);
  //       const configEntry = configBundle.config.find(c => c.name === 'config');
  //       console.log('Class: ConfigService, Function: , Line 56 configEntry' , configEntry);
  //       return configEntry?.value as string | undefined;
  //     }),
  //     // 3) If we have a JSON string, parse and use it; otherwise fall back to default URL
  //     switchMap((configJson) => {
  //       console.log('Class: ConfigService, Function: , Line 61 configJson' , configJson);
  //       if (!configJson) {
  //         // No config value in the bundle → go to default URL
  //         return this.loadConfigFromUrl(defaultConfigUrl);
  //       }
  //
  //       try {
  //         const parsed = JSON.parse(configJson) as ConfigState;
  //         console.log('Class: ConfigService, Function: , Line 69 parsed' , parsed);
  //         const validated = this.validateConfig(parsed);
  //         console.log('Class: ConfigService, Function: , Line 71 validated' , validated);
  //         return of(validated);
  //       } catch (e) {
  //         console.error('Error parsing config from appconfig, falling back to default URL', e);
  //         return this.loadConfigFromUrl(defaultConfigUrl);
  //       }
  //     }),
  //     // 4) If the call to appconfig fails at all, fall back to default URL
  //     catchError((err) => {
  //       console.error('Error fetching config from appconfig, falling back to default URL', err);
  //       return this.loadConfigFromUrl(defaultConfigUrl);
  //     }),
  //     // 5) Store the final config in NgRx
  //     tap((config) => {
  //       console.log('Class: ConfigService, Function: confi, Line 85 config' , config);
  //       this.store.dispatch(ConfigActions.setConfig(config));
  //     }),
  //   );
  // }

  private async loadConfigFromUrlWithFetch(url: string): Promise<ConfigState> {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Config request failed with status ${response.status}`);
    }

    const config = await response.json() as ConfigState;
    return this.validateConfig(config);
  }

  protected validateConfig(config: ConfigState): ConfigState {
    // Example minimal validation
    if (!config || !config.logo) {
      return DEFAULT_CONFIG;
    }
    return config;
  }

  // /**
  //  * Load config JSON from a given URL.
  //  * If it fails, fall back to DEFAULT_CONFIG.
  //  */
  // private loadConfigFromUrl(url: string): Observable<ConfigState> {
  //   return this.http.get<ConfigState>(url).pipe(
  //     map((config) => this.validateConfig(config)),
  //     catchError((err) => {
  //       console.error('Error fetching config from URL, using DEFAULT_CONFIG', err);
  //       return of(DEFAULT_CONFIG);
  //     }),
  //   );
  // }
  //
  // protected validateConfig(config: ConfigState): ConfigState {
  //   // TODO: extend validation as needed
  //   if (!config || !config.logo) {
  //     return DEFAULT_CONFIG;
  //   }
  //   return config;
  // }
}
