
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Order, Review, User, OrderStatus } from './types';
import { MOCK_ORDERS, MOCK_REVIEWS, MOCK_USERS } from './constants';

interface AppContextType {
  orders: Order[];
  reviews: Review[];
  users: User[];
  cancelOrder: (orderId: string) => void;
  completeOrder: (orderId: string) => void;
  addReview: (review: Review, orderId: string) => void;
  getOrderById: (id: string) => Order | undefined;
  getUserByUsername: (username: string) => User | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [users] = useState<User[]>(MOCK_USERS);

  const cancelOrder = (orderId: string) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
  };

  const completeOrder = (orderId: string) => {
    setOrders(prev => prev.map(o => 
      o.id === orderId ? { ...o, status: OrderStatus.Delivered } : o
    ));
  };

  const addReview = (review: Review, orderId: string) => {
    setReviews(prev => [review, ...prev]);
    setOrders(prev => prev.map(o => 
      o.id === orderId ? { ...o, isReviewed: true } : o
    ));
  };

  const getOrderById = (id: string) => {
    return orders.find(o => o.id === id);
  };

  const getUserByUsername = (username: string) => {
    return users.find(u => u.username === username);
  };

  return (
    <AppContext.Provider value={{ orders, reviews, users, cancelOrder, completeOrder, addReview, getOrderById, getUserByUsername }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
