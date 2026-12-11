import { Injectable, signal } from '@angular/core';
import { ToastMessage, ToastVariant } from '../models/toast.model';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 1;
  private readonly toastsSignal = signal<ToastMessage[]>([]);

  readonly toasts = this.toastsSignal.asReadonly();

  show(variant: ToastVariant, title: string, message: string, durationMs = 3800): void {
    const id = this.nextId++;
    const toast: ToastMessage = { id, variant, title, message };

    this.toastsSignal.update((current) => [...current.slice(-3), toast]);

    window.setTimeout(() => {
      this.dismiss(id);
    }, durationMs);
  }

  dismiss(id: number): void {
    this.toastsSignal.update((current) => current.filter((item) => item.id !== id));
  }
}
