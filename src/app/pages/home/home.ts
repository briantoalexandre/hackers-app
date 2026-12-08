import { Component, inject } from '@angular/core';
import { HackerForm } from '../../components/hacker-form/hacker-form';
import { HackerList } from '../../components/hacker-list/hacker-list';
import { HackerStorage } from '../../services/hacker-storage';
import { NewHacker } from '../../models/hacker';

@Component({
  selector: 'app-home',
  imports: [HackerForm, HackerList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly hackerStorage = inject(HackerStorage);
  // (1) Référence au signal, sans appel
  protected readonly hackers = this.hackerStorage.hackers;
  // (2) Délégation des actions au service
  protected addHacker(hacker: NewHacker): void {
    this.hackerStorage.add(hacker);
  }
  protected removeHacker(id: string): void {
    this.hackerStorage.remove(id);
  }
  protected clearHackers(): void {
    this.hackerStorage.clear();
  }
}
