import { useState } from 'react';
import { useExpenseContext } from '../context/ExpenseContext';

function ExpenseList() {
  const { expenses, deleteExpense } = useExpenseContext();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="bg-white rounded-lg md:rounded-xl p-4 md:p-6 mb-4 md:mb-6 shadow-md md:shadow-lg hover:shadow-lg md:hover:shadow-xl transition-all hover:-translate-y-0.5">
      <h2 className="text-gray-700 mb-4 text-xl md:text-2xl border-b-2 border-gray-200 pb-2">
        📝 Expense History
      </h2>

      {expenses.length === 0 ? (
        <p className="text-center text-gray-400 py-6 md:py-8 italic text-sm md:text-base">
          No expenses added yet. Add your first expense to get started!
        </p>
      ) : (
        <div>
          <div className="max-h-96 overflow-y-auto">
            {expenses.map((expense) => (
              <div
                key={expense.id}
                className="bg-gray-50 rounded-lg mb-3 border border-gray-200 overflow-hidden"
              >
                <div 
                  className="p-3 md:p-4 flex justify-between items-start md:items-center cursor-pointer transition-colors hover:bg-gray-100 gap-2"
                  onClick={() => toggleExpand(expense.id)}
                >
                  <div className="flex-1 min-w-0">
                    <h4 className="text-gray-800 mb-1 text-base md:text-lg font-medium whitespace-nowrap overflow-hidden text-ellipsis">
                      {expense.description}
                    </h4>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-gray-600 text-xs md:text-sm">
                      <span>{formatDate(expense.date)}</span>
                      <span>Paid by <strong>{expense.paidBy}</strong></span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-base md:text-xl font-semibold text-gray-700">
                      ${expense.amount.toFixed(2)}
                    </span>
                    <button
                      className="bg-transparent text-gray-600 px-2 py-1 transition-colors hover:bg-gray-50 text-lg flex-shrink-0"
                      aria-label="Expand"
                    >
                      {expandedId === expense.id ? '▼' : '▶'}
                    </button>
                  </div>
                </div>
                
                {expandedId === expense.id && (
                  <div className="bg-gray-50 p-3 md:p-4 border-t border-gray-200">
                    <div className="mb-3">
                      <p className="text-xs md:text-sm font-medium text-gray-700 mb-2">
                        Split Details ({expense.splitType})
                      </p>
                      <ul className="space-y-1">
                        {expense.splitBetween.map(person => {
                          let amount = 0;
                          if (expense.splitType === 'equal') {
                            amount = expense.amount / expense.splitBetween.length;
                          } else if (expense.customAmounts) {
                            amount = expense.customAmounts[person] || 0;
                          }
                          return (
                            <li key={person} className="flex justify-between text-xs md:text-sm">
                              <span className="text-gray-800">{person}</span>
                              <span className="text-red-600 font-medium">owes ${amount.toFixed(2)}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                    <div className="flex justify-end mt-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteExpense(expense.id);
                        }}
                        className="bg-red-500 hover:bg-red-600 text-white text-xs md:text-sm font-medium px-3 md:px-4 py-2 rounded shadow-sm transition-colors flex items-center gap-1"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="text-center p-3 md:p-4 bg-gray-50 rounded-lg text-gray-700 text-sm md:text-base mt-3">
        <p>
          Total Expenses: <strong>{expenses.length}</strong>
        </p>
      </div>
    </div>
  );
}

export default ExpenseList;
