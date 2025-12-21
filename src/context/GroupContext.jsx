import { createContext, useContext, useState } from "react";
import * as api from "../services/api";

const GroupContext = createContext();

export const useGroup = () => {
  const context = useContext(GroupContext);
  if (!context) {
    throw new Error("useGroup must be used within a GroupProvider");
  }
  return context;
};

export const GroupProvider = ({ children }) => {
  const [currentGroup, setCurrentGroup] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Create a new group
   * @param {string} groupName - Name of the group
   * @param {string[]} members - Array of member names
   * @returns {Promise<Object>} Created group data
   */
  const createGroup = async (groupName, members) => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.createGroup({
        name: groupName,
        members: members,
        currency: "USD",
      });

      const group = response.group;
      setCurrentGroup(group);
      return group;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Get group by ID (handles both shareId and MongoDB ID)
   * @param {string} groupId - Group share ID or MongoDB ID
   * @returns {Promise<Object>} Group data
   */
  const getGroup = async (groupId) => {
    setLoading(true);
    setError(null);

    try {
      let response;

      // Check if it's a MongoDB ObjectId (24 hex characters) or shareId (8 characters)
      const isMongoId = /^[0-9a-fA-F]{24}$/.test(groupId);

      if (isMongoId) {
        // It's a MongoDB ID, use the /id/ route
        response = await api.getGroupById(groupId);
      } else {
        // It's a shareId, use the regular route
        response = await api.getGroupByShareId(groupId);
      }

      const group = response.group;
      setCurrentGroup(group);
      return group;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Get group by share ID (for URL-based access)
   * @param {string} shareId - Group share ID from URL
   * @returns {Promise<Object>} Group data
   */
  const getGroupByShareId = async (shareId) => {
    return getGroup(shareId); // Use the unified getGroup function
  };

  /**
   * Add an expense to a group
   * @param {string} groupId - Group ID (MongoDB ID)
   * @param {Object} expense - Expense data
   * @returns {Promise<Object>} Updated group data
   */
  const addExpense = async (groupId, expense) => {
    setLoading(true);
    setError(null);

    try {
      // Create the expense
      await api.createExpense({
        ...expense,
        groupId: groupId,
      });

      // Refresh the group data - always use MongoDB ID for this
      const response = await api.getGroupById(groupId);
      const updatedGroup = response.group;
      setCurrentGroup(updatedGroup);
      return updatedGroup;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Delete an expense
   * @param {string} groupId - Group ID (MongoDB ID)
   * @param {string} expenseId - Expense ID to delete
   * @returns {Promise<Object>} Updated group data
   */
  const deleteExpense = async (groupId, expenseId) => {
    setLoading(true);
    setError(null);

    try {
      // Delete the expense
      await api.deleteExpense(expenseId);

      // Refresh the group data - always use MongoDB ID for this
      const response = await api.getGroupById(groupId);
      const updatedGroup = response.group;
      setCurrentGroup(updatedGroup);
      return updatedGroup;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update group details
   * @param {string} groupId - Group ID
   * @param {Object} updates - Updates to apply
   * @returns {Promise<Object>} Updated group data
   */
  const updateGroup = async (groupId, updates) => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.updateGroup(groupId, updates);
      const updatedGroup = response.group;
      setCurrentGroup(updatedGroup);
      return updatedGroup;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Get settlement information
   * @param {string} groupId - Group ID (MongoDB ID)
   * @returns {Promise<Object>} Settlement data
   */
  const getSettlement = async (groupId) => {
    setLoading(true);
    setError(null);

    try {
      // Settlement always uses MongoDB ID
      const response = await api.getGroupSettlement(groupId);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    currentGroup,
    setCurrentGroup,
    loading,
    error,
    createGroup,
    getGroup,
    getGroupByShareId,
    addExpense,
    deleteExpense,
    updateGroup,
    getSettlement,
  };

  return (
    <GroupContext.Provider value={value}>{children}</GroupContext.Provider>
  );
};
