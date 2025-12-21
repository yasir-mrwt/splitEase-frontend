import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://split-ease-backend-ten.vercel.app/api/v1";

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor for error handling
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.error?.message || "An error occurred";
    console.error("API Error:", message);
    throw new Error(message);
  }
);

// ==================== GROUP ENDPOINTS ====================

/**
 * Create a new group
 * @param {Object} groupData - { name, members: string[], currency? }
 * @returns {Promise<Object>} Created group data
 */
export const createGroup = async (groupData) => {
  const response = await api.post("/groups", groupData);
  return response.data;
};

/**
 * Get group by share ID
 * @param {string} shareId - Group share ID
 * @returns {Promise<Object>} Group data with members and expenses
 */
export const getGroupByShareId = async (shareId) => {
  const response = await api.get(`/groups/${shareId}`);
  return response.data;
};

/**
 * Get group by MongoDB ID
 * @param {string} groupId - Group MongoDB ID
 * @returns {Promise<Object>} Group data with members and expenses
 */
export const getGroupById = async (groupId) => {
  const response = await api.get(`/groups/id/${groupId}`);
  return response.data;
};

/**
 * Update group details
 * @param {string} groupId - Group ID
 * @param {Object} updates - { name?, currency? }
 * @returns {Promise<Object>} Updated group data
 */
export const updateGroup = async (groupId, updates) => {
  const response = await api.patch(`/groups/${groupId}`, updates);
  return response.data;
};

/**
 * Get settlement information for a group
 * @param {string} groupId - Group ID
 * @returns {Promise<Object>} Settlement data with balances and required payments
 */
export const getGroupSettlement = async (groupId) => {
  const response = await api.get(`/groups/${groupId}/settlement`);
  return response.data;
};

// ==================== EXPENSE ENDPOINTS ====================

/**
 * Create a new expense
 * @param {Object} expenseData - { description, amount, paidBy, splitBetween, groupId }
 * @returns {Promise<Object>} Created expense data
 */
export const createExpense = async (expenseData) => {
  const response = await api.post("/expenses", expenseData);
  return response.data;
};

/**
 * Get all expenses for a group
 * @param {string} groupId - Group ID
 * @param {Object} options - { page?, limit? }
 * @returns {Promise<Object>} Expenses with pagination
 */
export const getExpensesByGroup = async (groupId, options = {}) => {
  const { page = 1, limit = 50 } = options;
  const response = await api.get(`/expenses/group/${groupId}`, {
    params: { page, limit },
  });
  return response.data;
};

/**
 * Update an expense
 * @param {string} expenseId - Expense ID
 * @param {Object} updates - { description?, amount?, paidBy?, splitBetween? }
 * @returns {Promise<Object>} Updated expense data
 */
export const updateExpense = async (expenseId, updates) => {
  const response = await api.patch(`/expenses/${expenseId}`, updates);
  return response.data;
};

/**
 * Delete an expense
 * @param {string} expenseId - Expense ID
 * @returns {Promise<Object>} Success response
 */
export const deleteExpense = async (expenseId) => {
  const response = await api.delete(`/expenses/${expenseId}`);
  return response.data;
};

/**
 * Get expense statistics for a group
 * @param {string} groupId - Group ID
 * @returns {Promise<Object>} Statistics data
 */
export const getExpenseStats = async (groupId) => {
  const response = await api.get(`/expenses/group/${groupId}/stats`);
  return response.data;
};

// ==================== MEMBER ENDPOINTS ====================

/**
 * Add a new member to a group
 * @param {Object} memberData - { name, groupId, avatar? }
 * @returns {Promise<Object>} Created member data
 */
export const addMember = async (memberData) => {
  const response = await api.post("/members", memberData);
  return response.data;
};

/**
 * Get all members of a group
 * @param {string} groupId - Group ID
 * @returns {Promise<Object>} Members list
 */
export const getMembersByGroup = async (groupId) => {
  const response = await api.get(`/members/group/${groupId}`);
  return response.data;
};

/**
 * Update a member
 * @param {string} memberId - Member ID
 * @param {Object} updates - { name?, avatar? }
 * @returns {Promise<Object>} Updated member data
 */
export const updateMember = async (memberId, updates) => {
  const response = await api.patch(`/members/${memberId}`, updates);
  return response.data;
};

/**
 * Remove a member from a group
 * @param {string} memberId - Member ID
 * @returns {Promise<Object>} Success response
 */
export const removeMember = async (memberId) => {
  const response = await api.delete(`/members/${memberId}`);
  return response.data;
};

// ==================== HEALTH CHECK ====================

/**
 * Check API health status
 * @returns {Promise<Object>} Health status
 */
export const checkHealth = async () => {
  const response = await api.get("/health");
  return response.data;
};

export default api;
