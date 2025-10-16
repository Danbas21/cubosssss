// ============================================================================
// PAYMENT METHOD FORM COMPONENT
// ============================================================================
// Formulario para agregar un nuevo método de pago (tarjeta, PayPal o efectivo).
// Incluye validaciones básicas y animaciones suaves.
// Usa Angular 20 standalone components, Signals, TailwindCSS y FormsModule.
// ============================================================================

import { Component, Output, EventEmitter, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { PaymentMethod } from '#features/checkout/domain/models/payment-method.model';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
]);

@Component({
    selector: 'app-payment-method-form',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <form
      (ngSubmit)="onSubmit()"
      class="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 space-y-4 font-inter"
      @fadeSlideIn
    >
      <h3 class="text-gray-900 font-semibold text-base md:text-lg">
        Agregar nuevo método de pago
      </h3>

      <!-- Tipo de método -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Tipo de método</label>
        <select
          [(ngModel)]="model.type"
          name="type"
          class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-black outline-none"
          required
        >
          <option value="">Selecciona un tipo</option>
          <option value="CARD">Tarjeta de crédito / débito</option>
          <option value="PAYPAL">PayPal</option>
          <option value="CASH">Pago contra entrega</option>
        </select>
      </div>

      <!-- Campos de tarjeta -->
      <div *ngIf="model.type === 'CARD'" class="space-y-3">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Número de tarjeta</label>
          <input
            [(ngModel)]="model.cardNumber"
            name="cardNumber"
            type="text"
            maxlength="16"
            pattern="^[0-9]{16}$"
            class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-black outline-none"
            placeholder="1234 5678 9012 3456"
            required
          />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Expiración</label>
            <input
              [(ngModel)]="model.expiry"
              name="expiry"
              type="text"
              maxlength="5"
              pattern="^(0[1-9]|1[0-2])\\/\\d{2}$"
              class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-black outline-none"
              placeholder="MM/AA"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">CVV</label>
            <input
              [(ngModel)]="model.cvv"
              name="cvv"
              type="password"
              maxlength="3"
              pattern="^[0-9]{3}$"
              class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-black outline-none"
              placeholder="123"
              required
            />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Nombre del titular</label>
          <input
            [(ngModel)]="model.holderName"
            name="holderName"
            type="text"
            class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-black outline-none"
            placeholder="Juan Pérez"
            required
          />
        </div>
      </div>

      <!-- PayPal -->
      <div *ngIf="model.type === 'PAYPAL'" class="space-y-2">
        <label class="block text-sm font-medium text-gray-700 mb-1">Correo de PayPal</label>
        <input
          [(ngModel)]="model.paypalEmail"
          name="paypalEmail"
          type="email"
          class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-black outline-none"
          placeholder="correo@ejemplo.com"
          required
        />
      </div>

      <!-- Buttons -->
      <div class="flex justify-end gap-3 pt-3">
        <button
          type="button"
          (click)="cancel.emit()"
          class="px-5 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
        >
          Cancelar
        </button>
        <button
          type="submit"
          class="px-6 py-2 bg-black text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition"
        >
          Guardar método
        </button>
      </div>
    </form>
  `,
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentMethodFormComponent {
    @Output() saved = new EventEmitter<PaymentMethod>();
    @Output() cancel = new EventEmitter<void>();

    /** Modelo del método de pago */
    model: any = {
        type: '',
        cardNumber: '',
        expiry: '',
        cvv: '',
        holderName: '',
        paypalEmail: '',
    };

    /**
     * Enviar el método al componente padre
     */
    onSubmit(): void {
        const id = `pm_${Date.now()}`;
        let method: PaymentMethod = {
            id,
            type: this.model.type,
            isDefault: false,
            provider: '',
        };

        if (this.model.type === 'CARD') {
            method = {
                ...method,
                provider: 'Tarjeta',
                cardLast4: this.model.cardNumber.slice(-4),
                cardBrand: this.detectBrand(this.model.cardNumber),
            };
        } else if (this.model.type === 'PAYPAL') {
            method = {
                ...method,
                provider: 'PayPal',
            };
        } else {
            method.provider = 'Efectivo';
        }

        this.saved.emit(method);
        this.resetForm();
    }

    /**
     * Detecta marca de tarjeta (simplificado)
     */
    private detectBrand(num: string): string {
        if (num.startsWith('4')) return 'visa';
        if (num.startsWith('5')) return 'mastercard';
        return 'desconocida';
    }

    /**
     * Limpia el formulario
     */
    private resetForm(): void {
        this.model = {
            type: '',
            cardNumber: '',
            expiry: '',
            cvv: '',
            holderName: '',
            paypalEmail: '',
        };
    }
}
