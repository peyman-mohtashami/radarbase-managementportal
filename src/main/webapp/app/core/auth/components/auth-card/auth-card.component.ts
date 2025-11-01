import {Component, OnInit} from '@angular/core';
import {MatCard, MatCardContent} from "@angular/material/card";
import {BrandingComponent} from "../branding/branding.component";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {tap} from "rxjs/operators";

@Component({
  selector: 'rb-auth-card',
  templateUrl: './auth-card.component.html',
  imports: [
    MatCard,
    MatCardContent,
    BrandingComponent
  ],
})
export class AuthCardComponent implements OnInit{
  // constructor(private http: HttpClient) {

  // }
  ngOnInit(): void {
    // console.log('Class: AuthCardComponent, Function: ngOnInit');
    // const token = localStorage.getItem('access_token');
    // const headers = new HttpHeaders()
    //   .set('Authorization', `Bearer ${token}`)
    //   .set('Content-Type', 'application/json')
    //   .set('Accept', 'application/json');
    //
    // this.http.get<string>('/appconfig/api/global/config/ManagementPortalapp', {
    //   headers,
    //   withCredentials: true
    // }).pipe(
    //   tap((config) => {
    //     console.log('Config received:', config);
    //   }),
    // ).subscribe({
    //   next: (res) => {
    //     console.log('Response:', res);
    //   },
    //   error: (error) => {
    //     console.error('Error:', error);
    //   }
    // });
  }
}
