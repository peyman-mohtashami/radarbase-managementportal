import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'rb-admin',
  templateUrl: './admin.component.html',
  imports: [
    RouterOutlet,
  ]
})
export class AdminComponent {}
