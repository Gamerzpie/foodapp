// FIX: Replaced mock data content with proper TypeScript type definitions.
// This resolves the circular dependency and exports the necessary types for the application.

export enum UserRole {
    ADMIN = 'ADMIN',
    VENDOR = 'VENDOR',
    CUSTOMER = 'CUSTOMER',
    DELIVERY_MAN = 'DELIVERY_MAN',
}

export enum OrderStatus {
    PENDING = 'PENDING',
    PROCESSING = 'PROCESSING',
    SHIPPED = 'SHIPPED',
    OUT_FOR_DELIVERY = 'OUT_FOR_DELIVERY',
    DELIVERED = 'DELIVERED',
    CANCELLED = 'CANCELLED',
    RETURNED = 'RETURNED',
}

export enum SystemMode {
    SINGLE_VENDOR = 'SINGLE_VENDOR',
    MULTI_VENDOR = 'MULTI_VENDOR',
}

export interface Zone {
    id: string;
    name: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    password?: string;
    phone: string;
    role: UserRole;
    avatar: string;
    zoneId: string;
    idCardImageUrl?: string;
    licenseImageUrl?: string;
}

export interface Product {
    id: string;
    name: string;
    price: number;
    stock: number;
    vendorId: string;
    imageUrl: string;
    description: string;
    zoneId: string;
    rating?: number;
    reviewCount?: number;
    discountPrice?: number;
    assignedDeliveryManId?: string;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface OrderItem {
    productId: string;
    name: string;
    quantity: number;
    price: number;
}

export interface Order {
    id: string;
    userId: string;
    vendorId: string;
    zoneId: string;
    items: OrderItem[];
    total: number;
    status: OrderStatus;
    date: Date;
    customerName: string;
    deliveryAddress: string;
    orderType: 'ONLINE' | 'POS';
    deliveryManId?: string;
}

export interface Delivery {
    id: string;
    orderId: string;
    deliveryManId: string;
    status: OrderStatus;
}

export interface Category {
    id: string;
    name: string;
    imageUrl: string;
}

export interface Banner {
    id: string;
    imageUrl: string;
    title: string;
    text: string;
}

export interface ChatMessage {
    id: string;
    senderId: string;
    receiverId?: string;
    text: string;
    timestamp: Date;
}

export interface ChatConversation {
    customerId: string;
    vendorId: string;
    customerName: string;
    messages: ChatMessage[];
    hasUnreadAdminMessage: boolean;
    hasUnreadCustomerMessage: boolean;
}

export interface Notification {
    id: string;
    userId: string;
    message: string;
    timestamp: Date;
    read: boolean;
}
