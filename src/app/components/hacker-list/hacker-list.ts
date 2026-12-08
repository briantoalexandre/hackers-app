import { Component, input, output, computed, signal } from '@angular/core';
import { Hacker } from '../../models/hacker';

@Component({
  selector: 'app-hacker-list',
  imports: [],
  templateUrl: './hacker-list.html',
  styleUrl: './hacker-list.css',
})

export class HackerList {
  // (1) Entrée obligatoire
  readonly hackers = input.required<Hacker[]>();
  // (2) Événements de suppression
  readonly hackerDeleted = output<string>();
  readonly hackersCleared = output<void>();
  // (3) État dérivé
  protected readonly hackerCount = computed(
    () => this.hackers().length
  );
  protected remove(id: string): void {
    this.hackerDeleted.emit(id);
  }
  protected clear(): void {
    if (confirm('Supprimer tous les enregistrements ?')) {
      this.hackersCleared.emit();
    }
  }
}