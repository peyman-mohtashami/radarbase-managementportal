import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {ToolbarComponent} from './shared/components/toolbar/toolbar.component';
import {FooterComponent} from "./shared/components/footer/footer.component";
import {SidebarNavComponent} from "./admin/components/sidebar-nav/sidebar-nav.component";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [
    RouterOutlet,
    ToolbarComponent,
    FooterComponent,
    SidebarNavComponent,
    FormsModule,
  ],
})
export class AppComponent {
    isMenuOpened = true;
}
