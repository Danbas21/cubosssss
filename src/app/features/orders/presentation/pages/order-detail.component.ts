// ============================================================================
// ORDER DETAIL COMPONENT
// ============================================================================
// Muestra el detalle completo de una orden seleccionada.
// Incluye timeline de estados, productos, totales y acciones (cancelar/devolver).
// Usa Angular 20 standalone components, Signals, TailwindCSS y animaciones suaves.
// ============================================================================

import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { OrderFacade } from '#features/orders/application/order.facade';
import { CartFacade } from '#features/cart/application/cart.facade';

const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
]);

@Component({
    selector: 'app-order-detail',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section class="container mx-auto px-4 py-8 font-inter" @fadeSlideIn>
      <button
        (click)="back.emit()"
        class="mb-5 text-sm text-gray-600 hover:text-black transition"
      >
        ← Volver a mis órdenes
      </button>

      <!-- Header -->
      <div class="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 mb-6">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 class="text-xl font-semibold text-gray-900 mb-1">Orden #{{ order().orderNumber }}</h1>
            <p class="text-sm text-gray-500">Fecha: {{ order().createdAt | date:'mediumDate' }}</p>
          </div>
          <span
            class="mt-3 sm:mt-0 px-3 py-1 rounded-full text-xs font-semibold"
            [ngClass]="getStatusClass(order().status)"
          >
            {{ getStatusLabel(order().status) }}
          </span>
        </div>
      </div>

      <!-- Timeline -->
      <div class="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 mb-6">
        <h3 class="text-sm font-semibold text-gray-900 mb-4">Estatus del pedido</h3>
        <div class="flex items-center justify-between relative">
          @for (step of timelineSteps(); track step.label) {
            <div class="flex-1 flex flex-col items-center text-center">
              <div
                class="w-8 h-8 flex items-center justify-center rounded-full mb-2"
                [ngClass]="{
                  'bg-green-500 text-white': step.completed,
                  'bg-gray-200 text-gray-500': !step.completed
                }"
              >
                <svg *ngIf="step.completed" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p class="text-xs text-gray-600">{{ step.label }}</p>
            </div>
          }
        </div>
      </div>

      <!-- Products -->
      <div class="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 mb-6">
        <h3 class="text-sm font-semibold text-gray-900 mb-4">Productos</h3>
        <div class="divide-y divide-gray-100">
          @for (item of order().items; track item.id) {
            <div class="flex items-center justify-between py-4">
              <div class="flex items-center gap-3">
                <img
                  [src]="item.imageUrl || '/assets/placeholder.png'"
                  alt=""
                  class="w-16 h-16 rounded-lg object-cover"
                />
                <div>
                  <p class="text-gray-900 font-medium text-sm">{{ item.name }}</p>
                  <p class="text-gray-500 text-xs">x{{ item.quantity }}</p>
                </div>
              </div>
              <p class="text-gray-900 text-sm font-semibold">{{ format(item.subtotal) }}</p>
            </div>
          }
        </div>
      </div>

      <!-- Totals -->
      <div class="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 space-y-2 mb-6">
        <div class="flex justify-between text-sm text-gray-600">
          <span>Subtotal</span>
          <span>{{ format(order().subtotal) }}</span>
        </div>
        <div class="flex justify-between text-sm text-gray-600">
          <span>IVA (16%)</span>
          <span>{{ format(order().tax) }}</span>
        </div>
        <div class="flex justify-between text-sm text-gray-600">
          <span>Envío</span>
          <span>{{ order().shippingCost > 0 ? format(order().shippingCost) : 'Gratis' }}</span>
        </div>
        <hr class="my-2 border-gray-200" />
        <div class="flex justify-between text-base text-gray-900 font-semibold">
          <span>Total</span>
          <span>{{ format(order().total) }}</span>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex flex-wrap justify-end gap-3">
        <button
          *ngIf="order().status === 'DELIVERED'"
          (click)="return.emit(order().id)"
          class="px-5 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
        >
          Solicitar devolución
        </button>

        <button
          *ngIf="order().status === 'PENDING'"
          (click)="cancel.emit(order().id)"
          class="px-5 py-2 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 transition"
        >
          Cancelar pedido
        </button>
      </div>
    </section>
  `,
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderDetailComponent {
    private readonly facade = inject(OrderFacade);
    private readonly cart = inject(CartFacade);

    @Input({ required: true }) order = this.facade.orders.arguments.selectedOrder;
    @Output() back = new EventEmitter<void>();
    @Output() cancel = new EventEmitter<string>();
    @Output() return = new EventEmitter<string>();

    /**
     * Pasos del timeline visual
     */
    timelineSteps = () => [
        { label: 'Procesando', completed: this.order().status !== 'PENDING' },
        { label: 'Enviado', completed: ['SHIPPED', 'DELIVERED'].includes(this.order().status) },
        { label: 'Entregado', completed: this.order().status === 'DELIVERED' },
    ];

    /**
     * Formatea precios con el dominio
     */
    format(value: number): string {
        return this.cart.formatPrice(value);
    }

    /**
     * Etiqueta visual del estado
     */
    getStatusLabel(status: string): string {
        switch (status) {
            case 'PENDING': return 'En proceso';
            case 'SHIPPED': return 'Enviado';
            case 'DELIVERED': return 'Entregado';
            case 'CANCELLED': return 'Cancelado';
            default: return 'Desconocido';
        }
    }

    /**
     * Color del badge según estado
     */
    getStatusClass(status: string): string {
        switch (status) {
            case 'PENDING': return 'bg-yellow-100 text-yellow-700';
            case 'SHIPPED': return 'bg-blue-100 text-blue-700';
            case 'DELIVERED': return 'bg-green-100 text-green-700';
            case 'CANCELLED': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-600';
        }
    }
}
