// ============================================================================
// PAYMENT METHOD LIST COMPONENT
// ============================================================================
// Lista de métodos de pago del usuario.
// Permite seleccionar, agregar o editar métodos de pago y avanzar al paso final.
// Usa Angular 20 standalone components, Signals, TailwindCSS y animaciones suaves.
// ============================================================================

import { Component, Output, EventEmitter, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { PaymentMethodFormComponent } from '../components/payment-method-form.component';
import { CheckoutFacade } from '#features/checkout/application/checkout.facade';
import { PaymentMethod, PaymentMethodType, PaymentProvider, CardBrand } from '#features/checkout/domain/models/payment-method.model';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
]);

@Component({
    selector: 'app-payment-method-list',
    standalone: true,
    imports: [CommonModule, PaymentMethodFormComponent],
    template: `
    <div class="space-y-4" @fadeSlideIn>
      <!-- Métodos existentes -->
      <div *ngIf="methods().length > 0; else emptyState">
        <h3 class="text-gray-900 font-semibold mb-3">Selecciona un método de pago</h3>

        <div class="space-y-3">
          @for (method of methods(); track method.id) {
            <div
              (click)="selectMethod(method)"
              class="border rounded-2xl p-4 cursor-pointer transition-all duration-200 flex items-center justify-between"
              [class.border-black]="selectedId() === method.id"
              [class.bg-gray-50]="selectedId() === method.id"
              [class.hover:border-gray-400]="selectedId() !== method.id"
            >
              <div class="space-y-1">
                <p class="text-gray-900 font-medium text-sm md:text-base">
                  {{ getMethodLabel(method) }}
                </p>
                <p class="text-gray-500 text-xs">
                  {{ method.provider || 'Método estándar' }}
                </p>
              </div>
              <div class="text-sm text-gray-500">
                <span *ngIf="method.cardLast4">•••• {{ method.cardLast4 }}</span>
              </div>
            </div>
          }
        </div>

        <div class="flex justify-between items-center mt-6">
          <button
            (click)="showForm.set(true)"
            class="text-sm font-semibold text-black hover:underline"
          >
            + Agregar nuevo método
          </button>

          <div class="flex gap-2">
            <button
              (click)="back.emit()"
              class="px-5 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
            >
              Atrás
            </button>
            <button
              (click)="continue.emit()"
              [disabled]="!selectedId()"
              class="bg-black text-white px-6 py-2 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-all disabled:opacity-50"
            >
              Continuar
            </button>
          </div>
        </div>
      </div>

      <!-- Formulario -->
      <div *ngIf="showForm()" class="mt-6" @fadeSlideIn>
        <app-payment-method-form
          (saved)="onMethodSaved($event)"
          (cancel)="showForm.set(false)">
        </app-payment-method-form>
      </div>

      <!-- Estado vacío -->
      <ng-template #emptyState>
        <div class="text-center py-10 text-gray-500">
          <p class="mb-4">No tienes métodos de pago guardados.</p>
          <button
            (click)="showForm.set(true)"
            class="bg-black text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-gray-800 transition"
          >
            Agregar método
          </button>
        </div>
      </ng-template>
    </div>
  `,
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentMethodListComponent {
    private readonly facade = inject(CheckoutFacade);

    @Output() continue = new EventEmitter<void>();
    @Output() back = new EventEmitter<void>();

    /** Métodos simulados (signal) */
    readonly methods = signal<PaymentMethod[]>([

        {
            id: 'pm_002',
            type: PaymentMethodType.PAYPAL,
            provider: PaymentProvider.PAYPAL,
            isDefault: false,
            userId: '',
            createdAt: new Date(),
            updatedAt: new Date()
        },
    ]);

    /** Método seleccionado */
    readonly selectedId = signal<string | null>(null);

    /** Control de formulario */
    readonly showForm = signal(false);

    /**
     * Selecciona un método
     */
    selectMethod(method: PaymentMethod): void {
        this.selectedId.set(method.id);
    }

    /**
     * Cuando se guarda un nuevo método
     */
    onMethodSaved(newMethod: PaymentMethod): void {
        this.methods.update((list) => [...list, newMethod]);
        this.selectedId.set(newMethod.id);
        this.showForm.set(false);
    }

    /**
     * Genera la etiqueta legible del método
     */
    getMethodLabel(method: PaymentMethod): string {
        switch (method.type) {
            case PaymentMethodType.CARD: return `Tarjeta •••• ${method.cardLast4 || ''}`;
            case PaymentMethodType.PAYPAL: return 'Cuenta PayPal';
            default: return 'Método de pago';
        }
    }
}
