import { Injectable, signal } from '@angular/core';
import { Hacker, NewHacker } from '../models/hacker';
@Injectable({
  providedIn: 'root'
})
export class HackerStorage {
  // (1) Initialisation et encapsulation
  private readonly storageKey = 'hackers';
  private readonly _hackers = signal<Hacker[]>(this.load());
  readonly hackers = this._hackers.asReadonly();
  // (2) Chargement des données persistantes
  private load(): Hacker[] {
    const data = localStorage.getItem(this.storageKey);
    if (data === null) {
      return [];
    }
    return JSON.parse(data) as Hacker[];
  }
  // (3) Sauvegarde des données
  private save(hackers: Hacker[]): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(hackers)
    );
    this._hackers.set(hackers);
  }
  // (4) Ajout d'un enregistrement
  add(newHacker: NewHacker): Hacker {
    const hacker: Hacker = {
      ...newHacker,
      id: crypto.randomUUID()
    };
    this.save([...this._hackers(), hacker]);
    return hacker;
  }
  // (5) Suppression d'un enregistrement
  remove(id: string): void {
    this.save(
      this._hackers().filter(hacker => hacker.id !== id)
    );
  }
  // Suppression de tous les enregistrements
  clear(): void {
    this.save([]);
  }
}