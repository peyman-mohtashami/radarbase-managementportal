import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'rb-admin',
  template: '<router-outlet />',
  imports: [
    RouterOutlet,
  ]
})
export class AdminComponent {}
