// ============================================================================
// COUPON INPUT COMPONENT
// ============================================================================
// Permite aplicar o eliminar un cupón de descuento en el carrito.
// Muestra feedback visual con animaciones suaves y estados reactivos.
// Usa Signals y TailwindCSS para una experiencia moderna.
// Dependencias: CartFacade (para aplicar/remover cupones)
// ============================================================================

import { Component, Output, EventEmitter, ChangeDetectionStrategy, signal, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('350ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
    transition(':leave', [
        animate('250ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' })),
    ]),
]);
@Component({
    selector: 'app-coupon-input',
    standalone: true,
    imports: [CommonModule, FormsModule],

    template: `
    <div
      class="bg-white border border-gray-100 rounded-2xl shadow-sm p-4 space-y-3 font-inter"
      @fadeSlideIn
    >
      <h3 class="text-sm font-semibold text-gray-900">
        ¿Tienes un cupón de descuento?
      </h3>

      <!-- Input -->
      <div class="flex items-center gap-2">
        <input
          [(ngModel)]="couponCode"
          type="text"
          placeholder="Ingresa tu código"
          class="flex-1 border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black transition-all"
          [readonly]="appliedCoupon()"
        />

        <!-- Apply / Remove button -->
        <button
          *ngIf="!appliedCoupon(); else removeBtn"
          (click)="onApply()"
          class="bg-black text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-800 transition"
        >
          Aplicar
        </button>

        <ng-template #removeBtn>
          <button
            (click)="onRemove()"
            class="bg-red-500 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-red-600 transition"
          >
            Quitar
          </button>
        </ng-template>
      </div>

      <!-- Feedback message -->
      <div *ngIf="message()" [ngClass]="{
            'text-green-600 bg-green-50 border-green-100': isSuccess(),
            'text-red-600 bg-red-50 border-red-100': !isSuccess()
          }"
          class="text-sm border rounded-xl px-3 py-2 mt-2"
          @fadeSlideIn>
        {{ message() }}
      </div>
    </div>
  `,
    styles: [`
    :host {
      display: block;
    }
  `],
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CouponInputComponent {
    /**
     * Cupón actualmente aplicado
     */
    readonly appliedCoupon = input<{
        code: string;
    } | null>(null);

    /**
     * Emite el código de cupón a aplicar
     */
    @Output() apply = new EventEmitter<string>();

    /**
     * Emite el evento para eliminar cupón
     */
    @Output() remove = new EventEmitter<void>();

    // Estado local
    couponCode = '';
    message = signal<string | null>(null);
    isSuccess = signal<boolean>(false);

    /**
     * Aplica un cupón
     */
    onApply(): void {
        if (!this.couponCode.trim()) {
            this.showMessage('Por favor ingresa un código válido.', false);
            return;
        }

        this.apply.emit(this.couponCode.trim());
        this.showMessage(`Cupón "${this.couponCode.trim()}" enviado.`, true);
        this.couponCode = '';
    }

    /**
     * Remueve el cupón actual
     */
    onRemove(): void {
        this.remove.emit();
        this.showMessage('Cupón removido.', false);
    }

    /**
     * Muestra feedback temporal
     */
    private showMessage(msg: string, success: boolean): void {
        this.message.set(msg);
        this.isSuccess.set(success);
        setTimeout(() => this.message.set(null), 3000);
    }
}
