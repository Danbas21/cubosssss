// ============================================================================
// CART PAGE COMPONENT
// ============================================================================
// Presentación principal del carrito de compras.
// Estructura de dos columnas: lista de productos (izquierda) y resumen (derecha).
// Usa Angular 20 standalone components, Signals y animaciones suaves.
// Dependencias: CartFacade, CartItemComponent, CartSummaryComponent, CouponInputComponent, EmptyCartComponent
// ============================================================================

import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CartFacade } from '#features/cart/application/cart.facade';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { CartItemComponent } from '../components/cart-item.component';
import { CartSummaryComponent } from '../components/cart-summary.component';
import { CouponInputComponent } from '../components/coupon-input.component';
import { EmptyCartComponent } from '../components/empty-cart.component';
import { LoadingComponent } from "#app/shared/components/loading/loading.component.js";

// ============================================================================
// ANIMATION: fadeSlideIn
// ============================================================================
const fadeSlideIn = trigger('fadeSlideIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
    ]),
    transition(':leave', [
        animate('250ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' })),
    ]),
]);

@Component({
    selector: 'app-cart-page',
    standalone: true,
    imports: [
        CommonModule,
        CartItemComponent,
        CartSummaryComponent,
        CouponInputComponent,
        EmptyCartComponent,
        LoadingComponent
    ],
    template: `
    <section class="container mx-auto px-4 py-8 font-inter">
      <h1 class="text-2xl md:text-3xl font-semibold mb-6 text-gray-900">Tu carrito</h1>

      <!-- Loading indicator -->
      <div *ngIf="facade.isLoading()" class="flex justify-center py-10">
        <app-loading></app-loading>
      </div>

      <!-- Empty state -->
      <app-empty-cart
        *ngIf="!facade.isLoading() && facade.isEmpty()"
        @fadeSlideIn>
      </app-empty-cart>

      <!-- Main grid -->
      <div
        *ngIf="!facade.isLoading() && !facade.isEmpty()"
        class="grid grid-cols-1 lg:grid-cols-3 gap-8"
        @fadeSlideIn
      >
        <!-- LEFT COLUMN: Cart items -->
        <div class="lg:col-span-2 space-y-4">
          @for (item of facade.items(); track item.id) {
            <app-cart-item
              [item]="item"
              (remove)="facade.removeItem(item.id)"
              (increment)="facade.increment(item.id)"
              (decrement)="facade.decrement(item.id)"
              [@fadeSlideIn]>
            </app-cart-item>
          }
        </div>

        <!-- RIGHT COLUMN: Summary -->
        <div class="lg:col-span-1 lg:sticky lg:top-20 h-fit space-y-4">
          <app-coupon-input
            [appliedCoupon]="facade.appliedCoupon()"
            (apply)="facade.applyCoupon($event)"
            (remove)="facade.removeCoupon()"
            [@fadeSlideIn]>
          </app-coupon-input>

          <!-- <app-cart-summary
            [summary]="facade.summary()"
            [freeShippingMsg]="facade.freeShippingMessage()"
            [qualifiesForFreeShipping]="facade.qualifiesForFreeShipping()"
            (checkout)="onCheckout()"
            [@fadeSlideIn]>
          </app-cart-summary> -->
        </div>
      </div>
    </section>
  `,
    styles: [`
    :host {
      display: block;
      min-height: calc(100vh - 120px);
      background-color: #fafafa;
    }
  `],
    animations: [fadeSlideIn],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartPageComponent {
    readonly facade = inject(CartFacade);

    /**
     * Evento de navegación al checkout
     */
    onCheckout(): void {
        // En una implementación real usaríamos el router:
        // this.router.navigate(['/checkout']);
        console.log('→ Ir al checkout');
    }
}
