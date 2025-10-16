/**
 * Cart Use Cases Collection
 * 
 * Colección de casos de uso para operaciones del carrito.
 * Incluye: remover items, actualizar cantidades, aplicar cupones, sincronizar.
 */

import { Injectable, inject } from '@angular/core';
import { CartRepositoryPort } from '../../domain/ports/cart.repository.port';
import { CartDomainService } from '../../domain/services/cart.domain.service';
import { Cart } from '../../domain/models/cart.model';
import { Coupon } from '../../domain/models/coupon.model';

// ==================== REMOVE FROM CART ====================

export interface RemoveFromCartUseCaseInput {
  itemId: string;
  userId?: string | null;
}

export interface RemoveFromCartUseCaseOutput {
  success: boolean;
  cart?: Cart;
  error?: string;
}

@Injectable({
  providedIn: 'root',
})
export class RemoveFromCartUseCase {
  private readonly repository = inject(CartRepositoryPort);

  async execute(input: RemoveFromCartUseCaseInput): Promise<RemoveFromCartUseCaseOutput> {
    try {
      const { itemId, userId = null } = input;

      const cart = await this.repository.removeItem(userId, itemId);

      return {
        success: true,
        cart,
      };
    } catch (error) {
      console.error('Error en RemoveFromCartUseCase:', error);
      return {
        success: false,
        error: 'Error al remover del carrito',
      };
    }
  }

  async clearCart(userId: string | null): Promise<RemoveFromCartUseCaseOutput> {
    try {
      const cart = await this.repository.clearItems(userId);

      return {
        success: true,
        cart,
      };
    } catch (error) {
      console.error('Error limpiando carrito:', error);
      return {
        success: false,
        error: 'Error al limpiar el carrito',
      };
    }
  }
}

// ==================== UPDATE QUANTITY ====================

export interface UpdateQuantityUseCaseInput {
  itemId: string;
  quantity: number;
  userId?: string | null;
}

export interface UpdateQuantityUseCaseOutput {
  success: boolean;
  cart?: Cart;
  error?: string;
}

@Injectable({
  providedIn: 'root',
})
export class UpdateQuantityUseCase {
  private readonly repository = inject(CartRepositoryPort);
  private readonly domainService = inject(CartDomainService);

  async execute(input: UpdateQuantityUseCaseInput): Promise<UpdateQuantityUseCaseOutput> {
    try {
      const { itemId, quantity, userId = null } = input;

      // Validar cantidad
      if (quantity < 0) {
        return {
          success: false,
          error: 'La cantidad no puede ser negativa',
        };
      }

      if (quantity > this.domainService.getMaxQuantityPerItem()) {
        return {
          success: false,
          error: `La cantidad máxima es ${this.domainService.getMaxQuantityPerItem()}`,
        };
      }

      // Actualizar
      const cart = await this.repository.updateItemQuantity(userId, itemId, quantity);

      return {
        success: true,
        cart,
      };
    } catch (error) {
      console.error('Error en UpdateQuantityUseCase:', error);
      return {
        success: false,
        error: 'Error al actualizar la cantidad',
      };
    }
  }

  async increment(itemId: string, userId: string | null): Promise<UpdateQuantityUseCaseOutput> {
    const cart = await this.repository.getCart(userId);
    const item = cart.items.find(i => i.id === itemId);

    if (!item) {
      return {
        success: false,
        error: 'Item no encontrado',
      };
    }

    return this.execute({
      itemId,
      quantity: item.quantity + 1,
      userId,
    });
  }

  async decrement(itemId: string, userId: string | null): Promise<UpdateQuantityUseCaseOutput> {
    const cart = await this.repository.getCart(userId);
    const item = cart.items.find(i => i.id === itemId);

    if (!item) {
      return {
        success: false,
        error: 'Item no encontrado',
      };
    }

    return this.execute({
      itemId,
      quantity: Math.max(0, item.quantity - 1),
      userId,
    });
  }
}

// ==================== APPLY COUPON ====================

export interface ApplyCouponUseCaseInput {
  couponCode: string;
  userId?: string | null;
}

export interface ApplyCouponUseCaseOutput {
  success: boolean;
  cart?: Cart;
  coupon?: Coupon;
  error?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ApplyCouponUseCase {
  private readonly repository = inject(CartRepositoryPort);
  private readonly domainService = inject(CartDomainService);

  async execute(input: ApplyCouponUseCaseInput): Promise<ApplyCouponUseCaseOutput> {
    try {
      const { couponCode, userId = null } = input;

      // Validar código
      if (!couponCode || couponCode.trim().length < 3) {
        return {
          success: false,
          error: 'Código de cupón inválido',
        };
      }

      // Obtener carrito
      const cart = await this.repository.getCart(userId);

      if (cart.isEmpty) {
        return {
          success: false,
          error: 'El carrito está vacío',
        };
      }

      // Aplicar cupón
      const result = await this.repository.applyCoupon(userId, couponCode);

      // Validar cupón para el carrito
      const validation = this.domainService.validateCouponForCart(
        result.coupon,
        result.cart,
        userId || undefined
      );

      if (!validation.isValid) {
        // Remover cupón si no es válido
        await this.repository.removeCoupon(userId);
        
        return {
          success: false,
          error: validation.error,
        };
      }

      return {
        success: true,
        cart: result.cart,
        coupon: result.coupon,
      };
    } catch (error: any) {
      console.error('Error en ApplyCouponUseCase:', error);
      return {
        success: false,
        error: error.message || 'Error al aplicar el cupón',
      };
    }
  }

  async removeCoupon(userId: string | null): Promise<ApplyCouponUseCaseOutput> {
    try {
      const cart = await this.repository.removeCoupon(userId);

      return {
        success: true,
        cart,
      };
    } catch (error) {
      console.error('Error removiendo cupón:', error);
      return {
        success: false,
        error: 'Error al remover el cupón',
      };
    }
  }
}

// ==================== SYNC CART ====================

export interface SyncCartUseCaseInput {
  localUserId?: string | null;
  remoteUserId: string;
}

export interface SyncCartUseCaseOutput {
  success: boolean;
  cart?: Cart;
  error?: string;
  merged?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class SyncCartUseCase {
  private readonly repository = inject(CartRepositoryPort);

  async execute(input: SyncCartUseCaseInput): Promise<SyncCartUseCaseOutput> {
    try {
      const { localUserId = null, remoteUserId } = input;

      // Sincronizar carritos
      const cart = await this.repository.syncCarts(localUserId, remoteUserId);

      return {
        success: true,
        cart,
        merged: cart.items.length > 0,
      };
    } catch (error) {
      console.error('Error en SyncCartUseCase:', error);
      return {
        success: false,
        error: 'Error al sincronizar carritos',
      };
    }
  }

  async migrateGuestCart(
    guestCartId: string,
    userId: string
  ): Promise<SyncCartUseCaseOutput> {
    try {
      const cart = await this.repository.migrateGuestCart(guestCartId, userId);

      return {
        success: true,
        cart,
        merged: true,
      };
    } catch (error) {
      console.error('Error migrando carrito guest:', error);
      return {
        success: false,
        error: 'Error al migrar el carrito',
      };
    }
  }
}

// ==================== VALIDATE STOCK ====================

export interface ValidateStockUseCaseOutput {
  success: boolean;
  cart?: Cart;
  hasIssues: boolean;
  issuesCount: number;
  error?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ValidateStockUseCase {
  private readonly repository = inject(CartRepositoryPort);

  async execute(userId: string | null): Promise<ValidateStockUseCaseOutput> {
    try {
      const result = await this.repository.validateStock(userId);

      return {
        success: true,
        cart: result.cart,
        hasIssues: result.itemsWithIssues.length > 0,
        issuesCount: result.itemsWithIssues.length,
      };
    } catch (error) {
      console.error('Error validando stock:', error);
      return {
        success: false,
        hasIssues: false,
        issuesCount: 0,
        error: 'Error al validar stock',
      };
    }
  }
}
