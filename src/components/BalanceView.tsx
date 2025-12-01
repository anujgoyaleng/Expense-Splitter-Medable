import { useExpenseContext } from '../context/ExpenseContext';
import { calculateBalances, calculateSettlements } from '../utils/calculations';

function BalanceView() {
  const { people, expenses } = useExpenseContext();
  
  const { balances, totalSpending } = calculateBalances(people, expenses);
  const settlements = calculateSettlements(balances);

  return (
    <div className="bg-white rounded-xl p-6 mb-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
      <h2 className="text-gray-700 mb-4 text-2xl border-b-2 border-gray-200 pb-2">
        💰 Balances
      </h2>

      <div className="flex justify-between items-center p-4 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-lg mb-6">
        <span>Total Group Spending:</span>
        <strong className="text-2xl">${totalSpending.toFixed(2)}</strong>
      </div>

      <div className="mb-6">
        <h3 className="text-gray-600 my-2 text-lg">Individual Balances</h3>
        {people.length === 0 ? (
          <p className="text-gray-400 italic">No people added yet.</p>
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
                className={`flex justify-between items-center px-4 py-3 mb-2 rounded-md transition-all hover:translate-x-1 ${rowBg} border ${borderColor}`}
              >
                <span className="font-medium text-gray-800">{person}</span>
                <span className="flex items-center gap-2">
                  <span className={`text-sm ${statusColor}`}>{statusText}</span>
                  <strong className={`text-lg ${statusColor}`}>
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
          <h3 className="text-gray-600 my-2 text-lg">Suggested Settlements</h3>
          <p className="text-xs text-gray-500 mb-2">Minimum transactions to settle all debts:</p>
          <div className="bg-white rounded-lg border border-gray-100">
            {settlements.map((settlement, index) => (
              <div key={index} className="flex items-center justify-between p-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-red-600">{settlement.from}</span>
                  <span className="text-gray-400">→</span>
                  <span className="font-medium text-green-600">{settlement.to}</span>
                </div>
                <strong className="text-gray-800">${settlement.amount.toFixed(2)}</strong>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 bg-green-100 rounded-lg text-green-900 font-medium">
          <p>✅ All balances are settled!</p>
        </div>
      )}
    </div>
  );
}

export default BalanceView;
