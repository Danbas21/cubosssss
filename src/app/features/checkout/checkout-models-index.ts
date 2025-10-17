/**
 * Checkout Module - Barrel Exports
 * Exporta todos los elementos públicos del módulo
 */

// Domain
export * from './domain/models/address.model';
export * from './domain/models/payment-method.model';
export * from './domain/models/shipping.model';
export * from './domain/models/order.model';
export * from './domain/models/checkout.model';
export * from './domain/ports/checkout.repository.port';
export * from './domain/services/checkout.domain.service';

// Application - Use Cases
export * from './application/use-cases/address-management.use-cases';
export * from './application/use-cases/payment-management.use-cases';
export * from './application/use-cases/calculate-shipping.use-case';
export * from './application/use-cases/checkout-process.use-cases';

// Application - Facade
export * from './application/checkout.facade';

// Infrastructure
export * from './infrastructure/adapters/firebase-checkout.adapter';
export * from './infrastructure/repositories/checkout.repository.impl';
