import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CicloDeVidaComponent } from './ciclo-de-vida/ciclo-de-vida.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, CicloDeVidaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true
})
export class App {
  protected readonly title = signal('ejemplos_ciclo_vida');
  mostrar = true;
  valor = 0;

  toggleMostrar() {
    this.mostrar = !this.mostrar;
  }

  cambiarValor() {
    this.valor++;
  }
}
