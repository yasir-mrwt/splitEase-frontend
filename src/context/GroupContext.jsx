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
   * THIS IS THE FIXED VERSION - PRESERVES ORIGINAL LOGIC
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
        // It's a shareId (8 chars), use the regular route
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
   */
  const getGroupByShareId = async (shareId) => {
    // Just call getGroup - it already handles shareId
    return getGroup(shareId);
  };

  /**
   * Add an expense to a group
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
   * Add a new member to the group
   */
  const addMember = async (groupId, memberName) => {
    setLoading(true);
    setError(null);

    try {
      // Add the member
      await api.addMember({
        name: memberName,
        groupId: groupId,
      });

      // Refresh group data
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
   * Remove a member from the group
   */
  const removeMember = async (groupId, memberId) => {
    setLoading(true);
    setError(null);

    try {
      // Remove the member
      await api.removeMember(memberId);

      // Refresh group data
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
    addMember,
    removeMember,
    updateGroup,
    getSettlement,
  };

  return (
    <GroupContext.Provider value={value}>{children}</GroupContext.Provider>
  );
};
