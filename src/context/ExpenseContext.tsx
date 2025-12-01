import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Expense, Person } from '../types';
import { initialPeople, initialExpenses } from '../initialData';

interface ExpenseContextType {
  people: string[];
  expenses: Expense[];
  addPerson: (name: string) => void;
  removePerson: (name: string) => void;
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: number) => void;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const useExpenseContext = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpenseContext must be used within an ExpenseProvider');
  }
  return context;
};

interface ExpenseProviderProps {
  children: ReactNode;
}

export const ExpenseProvider: React.FC<ExpenseProviderProps> = ({ children }) => {
  const [people, setPeople] = useState<string[]>(initialPeople);
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);

  const addPerson = (name: string) => {
    if (!people.includes(name)) {
      setPeople([...people, name]);
    }
  };

  const removePerson = (name: string) => {
    setPeople(people.filter((p) => p !== name));
    // Also remove this person from existing expenses or handle it? 
    // For simplicity, we might want to prevent removing if they are part of an expense, 
    // but the requirements just say "Remove Person". 
    // Ideally, we should check if they are involved in any expenses.
    // For this challenge, let's just remove them from the list.
  };

  const addExpense = (expenseData: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expenseData,
      id: Date.now(), // Simple ID generation
    };
    setExpenses([...expenses, newExpense]);
  };

  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  return (
    <ExpenseContext.Provider
      value={{
        people,
        expenses,
        addPerson,
        removePerson,
        addExpense,
        deleteExpense,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};
