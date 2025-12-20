/**
 * Format currency to display
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: USD)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = "USD") => {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return formatter.format(amount);
};

/**
 * Calculate balances for all members in a group
 * This matches the backend calculation logic
 * @param {Array} expenses - Array of expense objects
 * @param {Array} members - Array of member objects
 * @returns {Object} Balance for each member (positive = owed, negative = owes)
 */
export const calculateBalances = (expenses, members) => {
  const balances = {};

  // Initialize balances for all members
  members.forEach((member) => {
    const memberId = member.id || member._id;
    balances[memberId] = 0;
  });

  // Calculate balances based on expenses
  expenses.forEach((expense) => {
    const paidById = expense.paidBy.id || expense.paidBy._id || expense.paidBy;
    const splitBetweenIds = expense.splitBetween.map((m) => m.id || m._id || m);
    const splitAmount = expense.amount / splitBetweenIds.length;

    // Add full amount to payer's balance
    balances[paidById] = (balances[paidById] || 0) + expense.amount;

    // Subtract split amount from each member who shares the expense
    splitBetweenIds.forEach((memberId) => {
      balances[memberId] = (balances[memberId] || 0) - splitAmount;
    });
  });

  return balances;
};

/**
 * Simplify debts using greedy algorithm
 * Minimizes the number of transactions needed to settle
 * @param {Object} balances - Balance object from calculateBalances
 * @param {Array} members - Array of member objects
 * @returns {Array} Array of settlement transactions
 */
export const simplifyDebts = (balances, members) => {
  const settlements = [];
  const creditors = [];
  const debtors = [];

  // Create member map for quick lookup
  const memberMap = {};
  members.forEach((member) => {
    const memberId = member.id || member._id;
    memberMap[memberId] = member;
  });

  // Separate creditors (people who should receive money) and debtors (people who owe money)
  Object.entries(balances).forEach(([memberId, balance]) => {
    if (balance > 0.01) {
      // Someone owes them money
      creditors.push({ id: memberId, amount: balance });
    } else if (balance < -0.01) {
      // They owe someone money
      debtors.push({ id: memberId, amount: Math.abs(balance) });
    }
  });

  // Sort by amount (largest first) for more efficient settlement
  creditors.sort((a, b) => b.amount - a.amount);
  debtors.sort((a, b) => b.amount - a.amount);

  // Greedy algorithm to minimize transactions
  let i = 0;
  let j = 0;

  while (i < creditors.length && j < debtors.length) {
    const creditor = creditors[i];
    const debtor = debtors[j];

    // Settle the minimum of what's owed and what's due
    const settleAmount = Math.min(creditor.amount, debtor.amount);

    settlements.push({
      from: debtor.id,
      fromName: memberMap[debtor.id].name,
      to: creditor.id,
      toName: memberMap[creditor.id].name,
      amount: Math.round(settleAmount * 100) / 100, // Round to 2 decimal places
    });

    creditor.amount -= settleAmount;
    debtor.amount -= settleAmount;

    // Move to next creditor/debtor if current one is settled
    if (creditor.amount < 0.01) i++;
    if (debtor.amount < 0.01) j++;
  }

  return settlements;
};

/**
 * Parse amount from string input
 * @param {string|number} input - Amount input
 * @returns {number} Parsed amount
 */
export const parseAmount = (input) => {
  if (typeof input === "number") return input;

  // Remove currency symbols and commas
  const cleaned = input.replace(/[$,]/g, "");
  const parsed = parseFloat(cleaned);

  return isNaN(parsed) ? 0 : Math.round(parsed * 100) / 100;
};

/**
 * Calculate per-person share
 * @param {number} totalAmount - Total amount
 * @param {number} numberOfPeople - Number of people
 * @returns {number} Amount per person
 */
export const calculatePerPersonShare = (totalAmount, numberOfPeople) => {
  if (numberOfPeople === 0) return 0;
  return Math.round((totalAmount / numberOfPeople) * 100) / 100;
};
