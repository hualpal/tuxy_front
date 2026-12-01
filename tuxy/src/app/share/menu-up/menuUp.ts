import { Component, signal, viewChild ,NgModule} from '@angular/core';
import{Menu, MenuContent, MenuItem} from '@angular/aria/menu';
import { from } from 'rxjs';
import { OverlayModule}  from '@angular/cdk/overlay';
@Component({
  imports: [Menu, MenuContent, MenuItem, OverlayModule],
  selector: 'app-menu-up',
  styleUrl: './menuUp.css',
  templateUrl: './menuUp.html',
})
export class MenuUp {
  hasInteracted = signal(false);
  updateMenu = viewChild<Menu<string>>('updateMenu');

 // bordadosMenu = viewChild<Menu<string>>('bordadosMenu');

  menuRopa = viewChild<Menu<string>>('menuRopa');
}
