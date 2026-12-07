import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { HackerForm } from './components/hacker-form/hacker-form';
import { HackerList } from './components/hacker-list/hacker-list';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, HackerForm, HackerList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
