/**
 * Checkout Module - Barrel Exports
 * Exporta todos los elementos públicos del módulo
 */

// Domain
export * from '../models/address.model';
export * from '../models/payment-method.model';
export * from '../models/shipping.model';
export * from '../models/order.model';
export * from '../models/checkout.model';
export * from '../ports/checkout.repository.port';
export * from '../services/checkout.domain.service';

// Application - Use Cases
export * from '../../application/use-cases/address-management.use-cases';
export * from '../../application/use-cases/payment-management.use-cases';
export * from '../../application/use-cases/calculate-shipping.use-case';
export * from '../../application/use-cases/checkout-process.use-cases';

// Application - Facade
export * from '../../application/checkout.facade';

// Infrastructure
export * from '../../infrastructure/adapters/firebase-checkout.adapter';
export * from '../../infrastructure/repositories/checkout.repository.impl';
