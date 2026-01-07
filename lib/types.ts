export interface User {
  userId: number;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  token: string;
  expiresAt: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  discountPrice?: number;
  mainImageUrl?: string;
  averageRating: number;
  reviewCount: number;
  shopName: string;
  categoryName: string;
}

export interface ProductDetail extends Product {
  description: string;
  stock: number;
  images: string[];
  viewCount: number;
  shop: {
    id: number;
    name: string;
    logoUrl?: string;
  };
  category: {
    id: number;
    name: string;
    slug: string;
  };
  createdAt: string;
}

export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  itemTotal: number;
}

export interface Cart {
  id: number;
  items: CartItem[];
  totalAmount: number;
}

export interface Order {
  id: number;
  orderNumber: string;
  totalAmount: number;
  status: string;
  itemCount: number;
  createdAt: string;
}

export interface OrderDetail extends Omit<Order, 'itemCount'> {
  items: {
    productId: number;
    productName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    imageUrl?: string;
  }[];
  shippingAddress: string;
  shippingCity: string;
}