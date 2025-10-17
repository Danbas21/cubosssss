/**
 * Orders Module - Barrel Exports
 * Exporta todos los elementos públicos del módulo
 */

// Domain
export * from '../models/order-extensions.model';
export * from '../ports/order.repository.port';
export * from '../services/order.domain.service';

// Re-export Order models from Checkout


// Application - Use Cases
export * from '../../application/use-cases/order-management.use-cases';
export * from '../../application/use-cases/order-tracking.use-cases';
export * from '../../application//use-cases/order-cancellation-return.use-cases';

// Application - Facade
export * from '../../application/order.facade';

// Infrastructure
export * from '../../infrastructure/adapters/firebase-order.adapter';
export * from '../../infrastructure/repositories/order.repository.impl';
