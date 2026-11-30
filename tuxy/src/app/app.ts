import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuUp } from './share/menu-up/menuUp';
import {provideClientHydration} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
@Component({
  imports: [RouterOutlet, MenuUp],
  selector: 'app-root',
  styleUrls: ['./app.css'],
  templateUrl: './app.html',
})

export class App {
  protected readonly title = signal('tuxy');

}
