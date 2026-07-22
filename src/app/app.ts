import { Component, signal } from '@angular/core';
import { Inscription } from './components/inscription/inscription';
import { Connexion } from './components/connexion/connexion';

@Component({
  selector: 'app-root',
  imports: [ Inscription, Connexion],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tpjour9');
  
}
