/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  listPrice?: number;
  category: string;
  image: string;
  rating: number;
  reviews: Review[];
  sizes: string[];
  colors: string[]; // hex values or names
  colorNames?: string[];
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem {
  id: string; // combination of productId_size_color
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
  paymentMethod: 'credit' | 'paypal' | 'bit';
}

export interface Order {
  id: string;
  date: string;
  items: {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
    size: string;
    color: string;
    image: string;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
  customerDetails: CustomerDetails;
  status: 'PENDING' | 'PREPARING' | 'SHIPPED' | 'DELIVERED';
}
