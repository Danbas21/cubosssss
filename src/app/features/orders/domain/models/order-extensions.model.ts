
import { OrderStatus, RefundMethod } from '../../domain/models/order.model';



export enum OrderSortField {

  CREATED_AT = 'createdAt',

  TOTAL = 'total',

  STATUS = 'status'

}



export enum OrderCarrier {

  FEDEX = 'fedex',

  UPS = 'ups',

  DHL = 'dhl',

  USPS = 'usps',
  ESTAFETA = "ESTAFETA",
  REPACK = "REPACK",
  MENSAJERIA_LOCAL = "MENSAJERIA_LOCAL",
  OTHER = "OTHER",
  PAQUETEXPRESS = "PAQUETEXPRESS"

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

  OTHER = 'other',
  CHANGED_MIND = "CHANGED_MIND",
  DAMAGED_IN_SHIPPING = "DAMAGED_IN_SHIPPING",
  QUALITY_ISSUE = "QUALITY_ISSUE"

}



export enum ReturnStatus {

  REQUESTED = 'requested',

  APPROVED = 'approved',

  RECEIVED = 'received',

  INSPECTED = 'inspected',

  REJECTED = 'rejected',

  REFUNDED = 'refunded',

  COMPLETED = 'completed',
  PENDING_APPROVAL = "PENDING_APPROVAL",
  SHIPPING_LABEL_SENT = "SHIPPING_LABEL_SENT",
  IN_TRANSIT = "IN_TRANSIT",
  INSPECTING = "INSPECTING"

}



export interface OrderFilters {
  minAmount?: number;
  maxAmount?: number;

  status?: OrderStatus[];

  dateFrom?: Date;

  dateTo?: Date;

  searchQuery?: string;

}



export interface OrderTracking {

  id: string;
  userId: string;
  PENDING: false,
  orderId: string;

  trackingNumber: string;

  carrier: OrderCarrier;

  status: string;

  estimatedDelivery?: Date;

  lastUpdate: Date;
  currentLocation: string;
  lastUpdated: Date;
  checkpoints: any;
  events: Array<{

    timestamp: Date;

    location: string;

    status: string;

    description: string;

  }>;

}



export interface OrderCancellation {
  PENDING: string;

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
    condition: ProductCondition;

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
  notes: any;

  orderId: string;

  userId: string;

  reason: CancellationReason;

  additionalInfo?: string;

}



export interface CreateOrderReturnDto {
  notes: any;
  photos: any;

  orderId: string;

  userId: string;

  reason: ReturnReason;

  items: Array<{
    orderItemId: any;

    productId: string;

    quantity: number;

  }>;

  additionalInfo?: string;

}


export enum ShippingStatus {
  LABEL_CREATED = 'LABEL_CREATED',
  PICKED_UP = 'PICKED_UP',
  IN_TRANSIT = 'IN_TRANSIT',
  OUT_FOR_DELIVERY = 'OUT_FOR_DELIVERY',
  DELIVERED = 'DELIVERED',
  DELIVERY_ATTEMPTED = 'DELIVERY_ATTEMPTED',
  EXCEPTION = 'EXCEPTION',
  RETURNED_TO_SENDER = 'RETURNED_TO_SENDER'
}

export interface UpdateTrackingDto {
  description: string;
  location: any;

  trackingNumber: string;

  carrier: OrderCarrier;

  status: ShippingStatus;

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


export interface ShippingStatusType {

  LABEL_CREATED: 'LABEL_CREATED';

  PICKED_UP: 'PICKED_UP';

  IN_TRANSIT: 'IN_TRANSIT';

  OUT_FOR_DELIVERY: 'OUT_FOR_DELIVERY';

  DELIVERED: 'DELIVERED';
}




export enum OrderCondition {
  NEW = 'NEW',

  USED = 'USED',

  REFURBISHED = 'REFURBISHED',
}


export interface ReturnShippingInfo {
  carrier: OrderCarrier;
  trackingNumber?: string;
  labelUrl?: string;
  shippedAt?: Date;
  deliveredAt?: Date;
  status?: ShippingStatus;
}

export interface ReturnItem {
  productId: string;
  quantity: number;
  orderItemId?: string;
}

export interface OrderReturn {

  id: string;

  orderId: string;

  userId: string;

  items: Array<{
    productId: string;
    quantity: number;
    condition: ProductCondition;
  }>;

  reason: ReturnReason;

  notes?: string;

  photos?: string[];

  status: ReturnStatus;

  requestedAt: Date;

  approvedAt?: Date;

  rejectedAt?: Date;

  completedAt?: Date;

  refundAmount?: number;

  refundMethod: RefundMethod;

  returnShipping?: ReturnShippingInfo;

}



export interface OrderCancellation {

  orderId: string;

  requestDate: Date;

  requestedBy: string;

  reason: CancellationReason;

  notes?: string;

  status: 'pending' | 'approved' | 'rejected';

  processedAt?: Date;

  refundAmount?: number;

  refundedAt?: Date;

}

export type ProductConditions =
  | 'NEW'
  | 'OPEN_BOX'
  | 'USED_LIKE_NEW'
  | 'USED_GOOD'
  | 'USED_FAIR'
  | 'DAMAGED';




export interface ProductCondition {
  condition: ProductConditions;
  description?: string;


}
