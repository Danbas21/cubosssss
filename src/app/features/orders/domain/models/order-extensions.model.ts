
import { OrderStatus } from '../../domain/models/order.model';



export enum OrderSortField {

  CREATED_AT = 'createdAt',

  TOTAL = 'total',

  STATUS = 'status'

}



export enum OrderCarrier {

  FEDEX = 'fedex',

  UPS = 'ups',

  DHL = 'dhl',

  USPS = 'usps'

}



export enum CancellationReason {

  CHANGED_MIND = 'changed_mind',

  FOUND_BETTER_PRICE = 'found_better_price',

  SHIPPING_TOO_SLOW = 'shipping_too_slow',

  INCORRECT_ITEM = 'incorrect_item',

  OTHER = 'other'

}



export enum ReturnReason {

  DEFECTIVE = 'defective',

  DAMAGED = 'damaged',

  WRONG_ITEM = 'wrong_item',

  NOT_AS_DESCRIBED = 'not_as_described',

  OTHER = 'other'

}



export enum ReturnStatus {

  REQUESTED = 'requested',

  APPROVED = 'approved',

  RECEIVED = 'received',

  INSPECTED = 'inspected',

  REJECTED = 'rejected',

  REFUNDED = 'refunded',

  COMPLETED = 'completed'

}



export interface OrderFilters {

  status?: OrderStatus[];

  dateFrom?: Date;

  dateTo?: Date;

  searchQuery?: string;

}



export interface OrderTracking {

  orderId: string;

  trackingNumber: string;

  carrier: OrderCarrier;

  status: string;

  estimatedDelivery?: Date;

  lastUpdate: Date;

  events: Array<{

    timestamp: Date;

    location: string;

    status: string;

    description: string;

  }>;

}



export interface OrderCancellation {

  id: string;

  orderId: string;

  userId: string;

  reason: CancellationReason;

  additionalInfo?: string;

  requestDate: Date;

  status: 'pending' | 'approved' | 'rejected';

  processedDate?: Date;

  refundAmount?: number;

}



export interface OrderReturn {

  id: string;

  orderId: string;

  userId: string;

  reason: ReturnReason;

  items: Array<{

    productId: string;

    quantity: number;

  }>;

  additionalInfo?: string;

  requestDate: Date;

  status: ReturnStatus;

  processedDate?: Date;

  refundAmount?: number;

}



export interface OrderStatistics {

  totalOrders: number;

  totalSpent: number;

  averageOrderValue: number;

  mostOrderedProducts: Array<{

    productId: string;

    name: string;

    count: number;

  }>;

}



export interface ReorderResult {

  success: boolean;

  message?: string;

  cartId?: string;

  unavailableItems?: string[];

}



export interface CreateOrderCancellationDto {

  orderId: string;

  userId: string;

  reason: CancellationReason;

  additionalInfo?: string;

}



export interface CreateOrderReturnDto {

  orderId: string;

  userId: string;

  reason: ReturnReason;

  items: Array<{

    productId: string;

    quantity: number;

  }>;

  additionalInfo?: string;

}



export interface UpdateTrackingDto {

  trackingNumber: string;

  carrier: OrderCarrier;

  status: string;

  estimatedDelivery?: Date;

  events?: Array<{

    timestamp: Date;

    location: string;

    status: string;

    description: string;

  }>;

}

export interface OrderSortOptions {

  field: OrderSortField;

  direction: 'asc' | 'desc';

}