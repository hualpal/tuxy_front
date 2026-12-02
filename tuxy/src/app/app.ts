import { Component, signal, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuUp } from './share/menu-up/menuUp';
import {Header} from './share/header/header';
import {provideClientHydration} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
@Component({
  imports: [RouterOutlet, MenuUp, Header],
  selector: 'app-root',
  styleUrls: ['./app.css'],
  templateUrl: './app.html',
})

export class App {


}
