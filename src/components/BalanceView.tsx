import { useExpenseContext } from '../context/ExpenseContext';
import { calculateBalances, calculateSettlements } from '../utils/calculations';

function BalanceView() {
  const { people, expenses } = useExpenseContext();
  
  const { balances, totalSpending } = calculateBalances(people, expenses);
  const settlements = calculateSettlements(balances);

  return (
    <div className="bg-white rounded-lg md:rounded-xl p-4 md:p-6 mb-4 md:mb-6 shadow-md md:shadow-lg hover:shadow-lg md:hover:shadow-xl transition-all hover:-translate-y-0.5">
      <h2 className="text-gray-700 mb-4 text-xl md:text-2xl border-b-2 border-gray-200 pb-2">
        💰 Balances
      </h2>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 md:p-4 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-lg mb-4 md:mb-6 gap-2">
        <span className="text-sm md:text-base">Total Group Spending:</span>
        <strong className="text-xl md:text-2xl">${totalSpending.toFixed(2)}</strong>
      </div>

      <div className="mb-4 md:mb-6">
        <h3 className="text-gray-600 my-2 text-base md:text-lg font-medium">Individual Balances</h3>
        {people.length === 0 ? (
          <p className="text-gray-400 italic text-sm md:text-base">No people added yet.</p>
        ) : (
          people.map((person) => {
            const balance = balances[person] || 0;
            const isOwed = balance > 0.01;
            const owes = balance < -0.01;
            
            let statusColor = 'text-gray-600';
            let statusText = 'settled up';
            let rowBg = 'bg-gray-50';
            let borderColor = 'border-gray-200';
            
            if (isOwed) {
              statusColor = 'text-green-700';
              statusText = 'is owed';
              rowBg = 'bg-green-100';
              borderColor = 'border-green-200';
            } else if (owes) {
              statusColor = 'text-red-700';
              statusText = 'owes';
              rowBg = 'bg-red-100';
              borderColor = 'border-red-200';
            }

            return (
              <div
                key={person}
                className={`flex flex-col sm:flex-row justify-between sm:items-center px-3 md:px-4 py-2 md:py-3 mb-2 rounded-md transition-all hover:translate-x-1 ${rowBg} border ${borderColor} gap-1 sm:gap-2`}
              >
                <span className="font-medium text-gray-800 text-sm md:text-base">{person}</span>
                <span className="flex items-center gap-1 md:gap-2">
                  <span className={`text-xs md:text-sm ${statusColor}`}>{statusText}</span>
                  <strong className={`text-base md:text-lg ${statusColor}`}>
                    {balance > 0 ? '+' : ''}${balance.toFixed(2)}
                  </strong>
                </span>
              </div>
            );
          })
        )}
      </div>

      {settlements.length > 0 ? (
        <div>
          <h3 className="text-gray-600 my-2 text-base md:text-lg font-medium">Suggested Settlements</h3>
          <p className="text-xs text-gray-500 mb-2">Minimum transactions to settle all debts:</p>
          <div className="bg-white rounded-lg border border-gray-100 max-h-64 overflow-y-auto">
            {settlements.map((settlement, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-2 md:p-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors gap-2">
                <div className="flex items-center gap-1 md:gap-2 min-w-0">
                  <span className="font-medium text-red-600 text-xs md:text-sm truncate">{settlement.from}</span>
                  <span className="text-gray-400 flex-shrink-0">→</span>
                  <span className="font-medium text-green-600 text-xs md:text-sm truncate">{settlement.to}</span>
                </div>
                <strong className="text-gray-800 text-sm md:text-base">${settlement.amount.toFixed(2)}</strong>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-6 md:py-8 bg-green-100 rounded-lg text-green-900 font-medium text-sm md:text-base">
          <p>✅ All balances are settled!</p>
        </div>
      )}
    </div>
  );
}

export default BalanceView;
