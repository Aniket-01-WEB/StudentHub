import { mockApiCall } from './axios';
import { mockEarnings, mockTransactions } from '../data/mockData';

// GET /api/wallet
export const getWallet = async () => {
  return mockApiCall(mockEarnings, 500);
};

// GET /api/wallet/transactions
export const getTransactions = async () => {
  return mockApiCall({ transactions: mockTransactions, total: mockTransactions.length }, 700);
};

// POST /api/wallet/withdraw
export const withdrawFunds = async (amount, method) => {
  return mockApiCall({
    message: `₹${amount} withdrawal initiated via ${method}. Will be processed in 2-3 business days.`,
    success: true,
  }, 1000);
};
