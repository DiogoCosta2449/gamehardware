import { buildNewOrder, updateOrderWithStatus } from '../utils/orderUtils';
import { loadJson, saveJson } from './storage';

const ORDERS_KEY = 'gh_orders';

export function getStoredOrders() {
  return loadJson(ORDERS_KEY, []);
}

export function persistOrders(orders) {
  saveJson(ORDERS_KEY, orders);
}

export function createOrder(cart, customerInfo, paymentMethod, total) {
  return buildNewOrder(cart, customerInfo, paymentMethod, total);
}

export function applyOrderStatus(order, newStatus) {
  return updateOrderWithStatus(order, newStatus);
}
