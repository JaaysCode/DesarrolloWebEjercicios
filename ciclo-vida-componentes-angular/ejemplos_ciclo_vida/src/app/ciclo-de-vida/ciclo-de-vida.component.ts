import { Component, Input, OnInit, OnChanges, SimpleChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ciclo-de-vida',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="ciclo-vida">
      <h2>Ciclo de Vida Angular</h2>
      <button (click)="cambiarValor()">Cambiar valor de @Input</button>
      <ul>
        <li *ngFor="let evento of eventos">{{ evento }}</li>
      </ul>
    </div>
  `,
  styles: [`.ciclo-vida { border: 1px solid #888; padding: 1rem; margin: 1rem 0; background: #f9f9f9; }`]
})
export class CicloDeVidaComponent implements OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  @Input() valor: any = 0;
  eventos: string[] = [];

  private log(msg: string) {
    this.eventos.push(msg);
    console.log(msg);
  }

  constructor() {
    this.log('constructor');
  }

  private separarHooks = false;

  private separarEnViewInit = false;

  ngOnChanges(changes: SimpleChanges): void {
    // Si el cambio viene del padre, marca para separar antes de ngAfterViewInit
    if (changes['valor'] && !changes['valor'].firstChange) {
      setTimeout(() => {
        this.separarEnViewInit = true;
      });
    }
    this.log('ngOnChanges');
  }

  ngOnInit(): void {
    this.log('ngOnInit');
  }

  ngDoCheck(): void {
    this.log('ngDoCheck');
  }

  ngAfterContentInit(): void {
    this.log('ngAfterContentInit');
  }

  ngAfterContentChecked(): void {
    this.log('ngAfterContentChecked');
  }

  ngAfterViewInit(): void {
    if (this.separarEnViewInit) {
      this.eventos.push('-------------------------');
      this.separarEnViewInit = false;
    }
    this.log('ngAfterViewInit');
  }

  ngAfterViewChecked(): void {
    this.log('ngAfterViewChecked');
  }

  ngOnDestroy(): void {
    // Mostrar en pantalla el hook antes de destruir
    this.eventos.push('ngOnDestroy');
    console.log('ngOnDestroy');
  }

  cambiarValor() {
    this.valor++;
  }
}
