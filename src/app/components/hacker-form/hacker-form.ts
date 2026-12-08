import { Component, inject, signal, output } from '@angular/core';
import { ReactiveFormsModule, FormGroup,
  FormControl, Validators }
   from '@angular/forms';
import { finalize } from 'rxjs';
import { IpLookup } from '../../services/ip-lookup';
import { NewHacker } from '../../models/hacker';
@Component({
  selector: 'app-hacker-form',
  imports: [ReactiveFormsModule],
  templateUrl: './hacker-form.html',
  styleUrl: './hacker-form.css'
})

export class HackerForm {
  private readonly ipLookup = inject(IpLookup);
  // (1) Événement personnalisé
  readonly hackerCreated = output<NewHacker>();
  // (2) État de la recherche
  protected readonly loading = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly lookupCompleted = signal(false);

  // (3) Validation et formulaire typé
  private readonly ipv4Pattern = /^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)$/;
  protected readonly form = new FormGroup({
    ip: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(this.ipv4Pattern)
      ]
    }),
    countryName: new FormControl('', {
      nonNullable: true
    }),
    regionName: new FormControl('', {
      nonNullable: true
    }),
    city: new FormControl('', {
      nonNullable: true
    })
  });
  // (4) Recherche asynchrone
  protected lookup(): void {
    if (this.form.controls.ip.invalid || this.loading()) {
      this.form.controls.ip.markAsTouched();
      return;
    }
    this.loading.set(true);
    this.errorMessage.set('');
    this.lookupCompleted.set(false);
    this.form.patchValue({
      countryName: '',
      regionName: '',
      city: ''
    });
    this.ipLookup.lookup(this.form.controls.ip.value.trim())
      .pipe(
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: (hacker) => {
          this.form.patchValue(hacker);
          this.lookupCompleted.set(true);
        },
        error: (error) => {
          this.errorMessage.set(
            error.message || 'La recherche a échoué.'
          );
        }
      });
  }
  protected save(): void {
    if (this.form.invalid ||
      !this.lookupCompleted() ||
      this.loading()) {
      return;
    }
    const hacker: NewHacker = this.form.getRawValue();
    this.hackerCreated.emit(hacker);
    this.reset();
  }
  protected reset(): void {
    this.form.reset();
    this.errorMessage.set('');
    this.lookupCompleted.set(false);
  }
  // (6) Invalidation du résultat précédent
  protected onIpChanged(): void {
    this.lookupCompleted.set(false);
    this.errorMessage.set('');
    this.form.patchValue({
      countryName: '',
      regionName: '',
      city: ''
    });
  }
}