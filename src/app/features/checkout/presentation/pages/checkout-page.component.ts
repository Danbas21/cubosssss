// ============================================================================
// CHECKOUT PAGE COMPONENT
// ============================================================================
// Flujo principal del checkout en formato vertical (acordeón animado).
// Pasos: 1. Envío → 2. Pago → 3. Revisión.
// Usa Angular 20 standalone components, Signals, TailwindCSS y animaciones suaves.
// ============================================================================

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { AddressListComponent } from '../address-list/address-list.component';
import { PaymentMethodListComponent } from '../payment-method-list/payment-method-list.component';
import { OrderReviewComponent } from '../order-review/order-review.component';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
]);

@Component({
    selector: 'app-checkout-page',
    standalone: true,
    imports: [CommonModule, AddressListComponent, PaymentMethodListComponent, OrderReviewComponent],
    template: `
    <section class="container mx-auto px-4 py-8 font-inter max-w-3xl">
      <h1 class="text-2xl md:text-3xl font-semibold mb-6 text-gray-900">Finalizar compra</h1>

      <!-- Step 1: Dirección de envío -->
      <div class="border border-gray-200 rounded-2xl overflow-hidden mb-4 shadow-sm">
        <button
          (click)="toggleStep(1)"
          class="w-full flex justify-between items-center px-5 py-4 text-left bg-gray-50 hover:bg-gray-100 transition"
        >
          <span class="font-semibold text-gray-900 text-base md:text-lg">1. Dirección de envío</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-5 h-5 transition-transform duration-300"
            [class.rotate-180]="currentStep() === 1"
            fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <div *ngIf="currentStep() === 1" class="p-5" @fadeSlideIn>
          <app-address-list (continue)="goToStep(2)"></app-address-list>
        </div>
      </div>

      <!-- Step 2: Método de pago -->
      <div class="border border-gray-200 rounded-2xl overflow-hidden mb-4 shadow-sm">
        <button
          (click)="toggleStep(2)"
          class="w-full flex justify-between items-center px-5 py-4 text-left bg-gray-50 hover:bg-gray-100 transition"
        >
          <span class="font-semibold text-gray-900 text-base md:text-lg">2. Método de pago</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-5 h-5 transition-transform duration-300"
            [class.rotate-180]="currentStep() === 2"
            fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <div *ngIf="currentStep() === 2" class="p-5" @fadeSlideIn>
          <app-payment-method-list (continue)="goToStep(3)" (back)="goToStep(1)"></app-payment-method-list>
        </div>
      </div>

      <!-- Step 3: Revisión final -->
      <div class="border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <button
          (click)="toggleStep(3)"
          class="w-full flex justify-between items-center px-5 py-4 text-left bg-gray-50 hover:bg-gray-100 transition"
        >
          <span class="font-semibold text-gray-900 text-base md:text-lg">3. Revisar y confirmar</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-5 h-5 transition-transform duration-300"
            [class.rotate-180]="currentStep() === 3"
            fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <div *ngIf="currentStep() === 3" class="p-5" @fadeSlideIn>
          <app-order-review (confirm)="onConfirmOrder()" (back)="goToStep(2)"></app-order-review>
        </div>
      </div>
    </section>
  `,
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutPageComponent {
    /**
     * Paso actual del flujo de checkout (1 = envío, 2 = pago, 3 = revisión)
     */
    readonly currentStep = signal(1);

    /**
     * Alterna la visibilidad del paso seleccionado
     */
    toggleStep(step: number): void {
        this.currentStep.update((current) => (current === step ? 0 : step));
    }

    /**
     * Avanza al paso indicado
     */
    goToStep(step: number): void {
        this.currentStep.set(step);
    }

    /**
     * Confirmar pedido
     */
    onConfirmOrder(): void {
        console.log('✅ Pedido confirmado');
        // Aquí podría redirigirse al componente de éxito (checkout-success)
    }
}
