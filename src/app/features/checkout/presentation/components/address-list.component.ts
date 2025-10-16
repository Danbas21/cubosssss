// ============================================================================
// ADDRESS LIST COMPONENT
// ============================================================================
// Muestra las direcciones guardadas del usuario y permite seleccionar una
// o agregar una nueva. Es el paso 1 del checkout (envío).
// Usa Angular 20 standalone components, Signals, TailwindCSS y animaciones suaves.
// ============================================================================

import { Component, Output, EventEmitter, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';

import { CheckoutFacade } from '#features/checkout/application/checkout.facade';
import { Address } from '#features/checkout/domain/models/address.model';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
]);

@Component({
    selector: 'app-address-list',
    standalone: true,
    imports: [CommonModule,],
    template: `
    <div class="space-y-4" @fadeSlideIn>
      <!-- Listado de direcciones -->
     
        <h3 class="text-gray-900 font-semibold mb-3">Selecciona una dirección de envío</h3>
        <div class="space-y-3">
          @for (address of addresses(); track address.id) {
            <div
              (click)="selectAddress(address)"
              class="border rounded-2xl p-4 cursor-pointer transition-all duration-200"
              [class.border-black]="selectedId() === address.id"
              [class.bg-gray-50]="selectedId() === address.id"
              [class.hover:border-gray-400]="selectedId() !== address.id"
            >
              <p class="font-medium text-gray-900">{{ address.fullName }}</p>
              <p class="text-gray-600 text-sm">{{ address.street }}, {{ address.city }}, {{ address.state }}</p>
              <p class="text-gray-500 text-xs">CP {{ address.postalCode }} • {{ address.phoneNumber }}</p>
            </div>
          }
        </div>

        <div class="flex justify-between items-center mt-6">
          <button
            (click)="showForm.set(true)"
            class="text-sm font-semibold text-black hover:underline"
          >
            + Agregar nueva dirección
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

      <!-- Formulario de dirección -->
      <div *ngIf="showForm()" class="mt-6" @fadeSlideIn>
    

      <!-- Estado vacío -->
      <ng-template #emptyState>
        <div class="text-center py-10 text-gray-500">
          <p class="mb-4">Aún no tienes direcciones guardadas.</p>
          <button
            (click)="showForm.set(true)"
            class="bg-black text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-gray-800 transition"
          >
            Agregar dirección
          </button>
        </div>
      </ng-template>
    </div>
  `,
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddressListComponent {
    private readonly facade = inject(CheckoutFacade);

    @Output() continue = new EventEmitter<void>();

    /** Direcciones disponibles (signal simulado del facade) */
    readonly addresses = signal<Address[]>([




    ]);

    /** Dirección seleccionada */
    readonly selectedId = signal<string | null>(null);

    /** Control de formulario */
    readonly showForm = signal(false);

    /**
     * Selecciona una dirección existente
     */
    selectAddress(address: Address): void {
        this.selectedId.set(address.id);
    }

    /**
     * Cuando se guarda una nueva dirección desde el formulario
     */
    onAddressSaved(newAddress: Address): void {
        this.addresses.update((list) => [...list, newAddress]);
        this.selectedId.set(newAddress.id);
        this.showForm.set(false);
    }
}
