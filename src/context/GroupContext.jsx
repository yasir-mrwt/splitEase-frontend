import { createContext, useContext, useState, useEffect } from "react";

const GroupContext = createContext();

export const useGroup = () => {
  const context = useContext(GroupContext);
  if (!context) {
    throw new Error("useGroup must be used within a GroupProvider");
  }
  return context;
};

export const GroupProvider = ({ children }) => {
  const [groups, setGroups] = useState(() => {
    const saved = localStorage.getItem("splitease-groups");
    return saved ? JSON.parse(saved) : [];
  });

  const [currentGroup, setCurrentGroup] = useState(null);

  useEffect(() => {
    localStorage.setItem("splitease-groups", JSON.stringify(groups));
  }, [groups]);

  const createGroup = (groupName, members) => {
    const newGroup = {
      id: Date.now().toString(),
      name: groupName,
      members: members.map((name, index) => ({
        id: `member-${Date.now()}-${index}`,
        name,
        avatar: getRandomAvatar(),
      })),
      expenses: [],
      createdAt: new Date().toISOString(),
    };

    setGroups([...groups, newGroup]);
    setCurrentGroup(newGroup);
    return newGroup;
  };

  const getGroup = (groupId) => {
    return groups.find((g) => g.id === groupId);
  };

  const addExpense = (groupId, expense) => {
    setGroups(
      groups.map((group) => {
        if (group.id === groupId) {
          const newExpense = {
            id: `expense-${Date.now()}`,
            ...expense,
            createdAt: new Date().toISOString(),
          };

          const updatedGroup = {
            ...group,
            expenses: [...group.expenses, newExpense],
          };

          if (currentGroup?.id === groupId) {
            setCurrentGroup(updatedGroup);
          }

          return updatedGroup;
        }
        return group;
      })
    );
  };

  const deleteExpense = (groupId, expenseId) => {
    setGroups(
      groups.map((group) => {
        if (group.id === groupId) {
          const updatedGroup = {
            ...group,
            expenses: group.expenses.filter((e) => e.id !== expenseId),
          };

          if (currentGroup?.id === groupId) {
            setCurrentGroup(updatedGroup);
          }

          return updatedGroup;
        }
        return group;
      })
    );
  };

  const updateGroup = (groupId, updates) => {
    setGroups(
      groups.map((group) => {
        if (group.id === groupId) {
          const updatedGroup = { ...group, ...updates };
          if (currentGroup?.id === groupId) {
            setCurrentGroup(updatedGroup);
          }
          return updatedGroup;
        }
        return group;
      })
    );
  };

  const value = {
    groups,
    currentGroup,
    setCurrentGroup,
    createGroup,
    getGroup,
    addExpense,
    deleteExpense,
    updateGroup,
  };

  return (
    <GroupContext.Provider value={value}>{children}</GroupContext.Provider>
  );
};

const getRandomAvatar = () => {
  const colors = [
    "bg-coral-400",
    "bg-teal-400",
    "bg-cream-400",
    "bg-purple-400",
    "bg-blue-400",
    "bg-green-400",
    "bg-yellow-400",
    "bg-pink-400",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};
