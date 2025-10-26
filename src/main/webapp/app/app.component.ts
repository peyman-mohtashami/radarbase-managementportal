import {Component, inject, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {ToolbarComponent} from './shared/components/toolbar/toolbar.component';
import {FooterComponent} from "./shared/components/footer/footer.component";
import {SidebarNavComponent} from "./admin/components/sidebar-nav/sidebar-nav.component";
import {LogoComponent} from "./shared/components/logo/logo.component";
import {isMenuOpen} from "./core/store/ui.selectors";
import {Store} from "@ngrx/store";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
    imports: [
        RouterOutlet,
        ToolbarComponent,
        FooterComponent,
        SidebarNavComponent,
    ],
})
export class AppComponent {
    store = inject(Store);
    isMenuOpened = true;

    constructor() {
        this.store.select(isMenuOpen).subscribe((isMenuOpened) => {
            this.isMenuOpened = isMenuOpened;
        });
    }
}
