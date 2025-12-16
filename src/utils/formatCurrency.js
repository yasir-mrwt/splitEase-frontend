/**
 * Format a number as currency
 * @param {number} amount - The amount to format
 * @param {string} currency - Currency code (default: USD)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = "USD") => {
  const symbols = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    INR: "₹",
    PKR: "Rs",
  };

  const symbol = symbols[currency] || "$";
  const formattedAmount = Math.abs(amount).toFixed(2);

  return `${symbol}${formattedAmount}`;
};

/**
 * Calculate split amounts for expenses
 * @param {number} totalAmount - Total expense amount
 * @param {Array} participants - Array of participant objects
 * @param {boolean} equalSplit - Whether to split equally
 * @returns {Object} Split amounts per participant
 */
export const calculateSplit = (
  totalAmount,
  participants,
  equalSplit = true
) => {
  if (equalSplit) {
    const perPerson = totalAmount / participants.length;
    return participants.reduce((acc, participant) => {
      acc[participant.id] = perPerson;
      return acc;
    }, {});
  }

  return {};
};

/**
 * Calculate balances between group members
 * @param {Array} expenses - Array of expense objects
 * @param {Array} members - Array of member objects
 * @returns {Object} Balance summary
 */
export const calculateBalances = (expenses, members) => {
  const balances = {};

  members.forEach((member) => {
    balances[member.id] = 0;
  });

  expenses.forEach((expense) => {
    const { paidBy, amount, splitBetween } = expense;
    const splitAmount = amount / splitBetween.length;

    balances[paidBy] += amount;

    splitBetween.forEach((memberId) => {
      balances[memberId] -= splitAmount;
    });
  });

  return balances;
};

/**
 * Simplify debts between members
 * @param {Object} balances - Balance object from calculateBalances
 * @param {Array} members - Array of member objects
 * @returns {Array} Array of settlement transactions
 */
export const simplifyDebts = (balances, members) => {
  const settlements = [];
  const memberMap = members.reduce((acc, member) => {
    acc[member.id] = member.name;
    return acc;
  }, {});

  const creditors = [];
  const debtors = [];

  Object.entries(balances).forEach(([memberId, balance]) => {
    if (balance > 0.01) {
      creditors.push({ id: memberId, amount: balance });
    } else if (balance < -0.01) {
      debtors.push({ id: memberId, amount: Math.abs(balance) });
    }
  });

  creditors.sort((a, b) => b.amount - a.amount);
  debtors.sort((a, b) => b.amount - a.amount);

  let i = 0;
  let j = 0;

  while (i < creditors.length && j < debtors.length) {
    const creditor = creditors[i];
    const debtor = debtors[j];

    const settleAmount = Math.min(creditor.amount, debtor.amount);

    settlements.push({
      from: debtor.id,
      fromName: memberMap[debtor.id],
      to: creditor.id,
      toName: memberMap[creditor.id],
      amount: settleAmount,
    });

    creditor.amount -= settleAmount;
    debtor.amount -= settleAmount;

    if (creditor.amount < 0.01) i++;
    if (debtor.amount < 0.01) j++;
  }

  return settlements;
};
