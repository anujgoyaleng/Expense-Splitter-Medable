import { Expense, SimplifiedDebt } from '../types';

export const calculateBalances = (people: string[], expenses: Expense[]) => {
  const balances: { [person: string]: number } = {};
  let totalSpending = 0;

  // Initialize balances
  people.forEach((person) => {
    balances[person] = 0;
  });

  expenses.forEach((expense) => {
    totalSpending += expense.amount;

    // Credit the payer
    if (balances[expense.paidBy] !== undefined) {
      balances[expense.paidBy] += expense.amount;
    }

    // Debit the splitters
    if (expense.splitType === 'equal') {
      const splitAmount = expense.amount / expense.splitBetween.length;
      expense.splitBetween.forEach((person) => {
        if (balances[person] !== undefined) {
          balances[person] -= splitAmount;
        }
      });
    } else if (expense.splitType === 'custom' && expense.customAmounts) {
      Object.entries(expense.customAmounts).forEach(([person, amount]) => {
        if (balances[person] !== undefined) {
          balances[person] -= amount;
        }
      });
    }
  });

  return { balances, totalSpending };
};

export const calculateSettlements = (balances: { [person: string]: number }): SimplifiedDebt[] => {
  const debtors: { person: string; amount: number }[] = [];
  const creditors: { person: string; amount: number }[] = [];

  Object.entries(balances).forEach(([person, amount]) => {
    // Round to 2 decimal places to avoid floating point errors
    const roundedAmount = Math.round(amount * 100) / 100;
    if (roundedAmount < -0.01) {
      debtors.push({ person, amount: roundedAmount });
    } else if (roundedAmount > 0.01) {
      creditors.push({ person, amount: roundedAmount });
    }
  });

  // Sort by magnitude to optimize (optional, but good for greedy)
  debtors.sort((a, b) => a.amount - b.amount); // Ascending (most negative first)
  creditors.sort((a, b) => b.amount - a.amount); // Descending (most positive first)

  const settlements: SimplifiedDebt[] = [];
  let i = 0; // debtor index
  let j = 0; // creditor index

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];

    // The amount to settle is the minimum of what debtor owes and creditor is owed
    const amount = Math.min(Math.abs(debtor.amount), creditor.amount);
    
    // Round to 2 decimals
    const roundedAmount = Math.round(amount * 100) / 100;

    if (roundedAmount > 0) {
      settlements.push({
        from: debtor.person,
        to: creditor.person,
        amount: roundedAmount,
      });
    }

    // Update remaining amounts
    debtor.amount += roundedAmount;
    creditor.amount -= roundedAmount;

    // Move indices if settled (using a small epsilon for float comparison)
    if (Math.abs(debtor.amount) < 0.01) i++;
    if (Math.abs(creditor.amount) < 0.01) j++;
  }

  return settlements;
};
