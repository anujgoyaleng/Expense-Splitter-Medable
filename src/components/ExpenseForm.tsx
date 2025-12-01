import { useState, useEffect } from 'react';
import { useExpenseContext } from '../context/ExpenseContext';

function ExpenseForm() {
  const { people, addExpense } = useExpenseContext();
  
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paidBy, setPaidBy] = useState('');
  const [splitType, setSplitType] = useState<'equal' | 'custom'>('equal');
  const [splitBetween, setSplitBetween] = useState<string[]>([]);
  const [customAmounts, setCustomAmounts] = useState<{ [key: string]: number }>({});
  const [error, setError] = useState<string | null>(null);

  // Initialize splitBetween with all people when people list changes
  useEffect(() => {
    setSplitBetween(people);
  }, [people]);

  const handleSplitBetweenChange = (person: string) => {
    if (splitBetween.includes(person)) {
      setSplitBetween(splitBetween.filter((p) => p !== person));
    } else {
      setSplitBetween([...splitBetween, person]);
    }
  };

  const handleCustomAmountChange = (person: string, value: string) => {
    setCustomAmounts({
      ...customAmounts,
      [person]: parseFloat(value) || 0,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!description || !amount || !paidBy || !date) {
      setError('Please fill in all required fields.');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid amount.');
      return;
    }

    if (splitBetween.length === 0) {
      setError('Please select at least one person to split with.');
      return;
    }

    if (splitType === 'custom') {
      const totalCustom = Object.entries(customAmounts)
        .filter(([person]) => splitBetween.includes(person))
        .reduce((sum, [, val]) => sum + val, 0);
      
      if (Math.abs(totalCustom - numAmount) > 0.01) {
        setError(`Custom amounts must sum to $${numAmount.toFixed(2)}. Current sum: $${totalCustom.toFixed(2)}`);
        return;
      }
    }

    addExpense({
      description,
      amount: numAmount,
      date,
      paidBy,
      splitType,
      splitBetween,
      customAmounts: splitType === 'custom' ? customAmounts : undefined,
    });

    // Reset form
    setDescription('');
    setAmount('');
    setDate(new Date().toISOString().split('T')[0]);
    setPaidBy('');
    setSplitType('equal');
    setSplitBetween(people);
    setCustomAmounts({});
  };

  return (
    <div className="bg-white rounded-lg md:rounded-xl p-4 md:p-6 mb-4 md:mb-6 shadow-md md:shadow-lg hover:shadow-lg md:hover:shadow-xl transition-all hover:-translate-y-0.5">
      <h2 className="text-gray-700 mb-4 text-xl md:text-2xl border-b-2 border-gray-200 pb-2">
        💸 Add Expense
      </h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 text-sm md:text-base" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="description"
            className="block mb-1 text-gray-700 font-medium text-sm md:text-base"
          >
            Description
          </label>
          <input
            id="description"
            type="text"
            placeholder="What was the expense for?"
            className="w-full px-3 py-2 border-2 border-gray-200 rounded-md text-sm md:text-base transition-colors focus:outline-none focus:border-indigo-500"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-3 md:gap-4 mb-4">
          <div className="mb-0">
            <label
              htmlFor="amount"
              className="block mb-1 text-gray-700 font-medium text-sm md:text-base"
            >
              Amount ($)
            </label>
            <input
              id="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              className="w-full px-3 py-2 border-2 border-gray-200 rounded-md text-sm md:text-base transition-colors focus:outline-none focus:border-indigo-500"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="mb-0">
            <label
              htmlFor="date"
              className="block mb-1 text-gray-700 font-medium text-sm md:text-base"
            >
              Date
            </label>
            <input
              id="date"
              type="date"
              className="w-full px-3 py-2 border-2 border-gray-200 rounded-md text-sm md:text-base transition-colors focus:outline-none focus:border-indigo-500"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <div className="mb-4">
          <label
            htmlFor="paidBy"
            className="block mb-1 text-gray-700 font-medium text-sm md:text-base"
          >
            Paid By
          </label>
          <select
            id="paidBy"
            className="w-full px-3 py-2 border-2 border-gray-200 rounded-md text-sm md:text-base transition-colors focus:outline-none focus:border-indigo-500 cursor-pointer"
            value={paidBy}
            onChange={(e) => setPaidBy(e.target.value)}
          >
            <option value="">Select person...</option>
            {people.map((person) => (
              <option key={person} value={person}>
                {person}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-gray-700 font-medium text-sm md:text-base">
            Split Type
          </label>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 cursor-pointer px-1 py-1 rounded transition-colors hover:bg-gray-50 text-sm md:text-base">
              <input
                type="radio"
                value="equal"
                name="splitType"
                className="cursor-pointer"
                checked={splitType === 'equal'}
                onChange={() => setSplitType('equal')}
              />
              <span>Equal Split</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer px-1 py-1 rounded transition-colors hover:bg-gray-50 text-sm md:text-base">
              <input
                type="radio"
                value="custom"
                name="splitType"
                className="cursor-pointer"
                checked={splitType === 'custom'}
                onChange={() => setSplitType('custom')}
              />
              <span>Custom Amounts</span>
            </label>
          </div>
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-gray-700 font-medium text-sm md:text-base">
            Split Between
          </label>
          <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
            {people.map((person) => (
              <div
                key={person}
                className="flex items-center justify-between p-2 bg-gray-50 rounded mb-1 gap-2"
              >
                <label className="flex items-center gap-2 cursor-pointer px-1 py-1 rounded transition-colors hover:bg-gray-50 flex-1 min-w-0">
                  <input 
                    type="checkbox" 
                    className="cursor-pointer flex-shrink-0" 
                    checked={splitBetween.includes(person)}
                    onChange={() => handleSplitBetweenChange(person)}
                  />
                  <span className="text-sm md:text-base truncate">{person}</span>
                </label>
                {splitType === 'custom' && splitBetween.includes(person) && (
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    className="w-16 md:w-20 px-2 py-1 border border-gray-300 rounded text-xs md:text-sm flex-shrink-0"
                    value={customAmounts[person] || ''}
                    onChange={(e) => handleCustomAmountChange(person, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 md:py-3 bg-indigo-500 text-white rounded-md text-sm md:text-base font-medium cursor-pointer transition-all hover:bg-indigo-600 hover:-translate-y-px flex items-center justify-center gap-1"
        >
          Add Expense
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;
