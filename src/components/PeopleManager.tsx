import { useState } from 'react';
import { useExpenseContext } from '../context/ExpenseContext';

function PeopleManager() {
  const { people, addPerson, removePerson } = useExpenseContext();
  const [newPersonName, setNewPersonName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPersonName.trim()) {
      addPerson(newPersonName.trim());
      setNewPersonName('');
    }
  };

  return (
    <div className="bg-white rounded-lg md:rounded-xl p-4 md:p-6 mb-4 md:mb-6 shadow-md md:shadow-lg hover:shadow-lg md:hover:shadow-xl transition-all hover:-translate-y-0.5">
      <h2 className="text-gray-700 mb-4 text-xl md:text-2xl border-b-2 border-gray-200 pb-2">
        👥 Manage People
      </h2>

      <form className="flex flex-col sm:flex-row gap-2 mb-6" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter person's name"
          className="flex-1 px-3 py-2 border-2 border-gray-200 rounded-md text-sm md:text-base transition-colors focus:outline-none focus:border-indigo-500"
          value={newPersonName}
          onChange={(e) => setNewPersonName(e.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-500 text-white rounded-md text-sm font-medium cursor-pointer transition-all hover:bg-indigo-600 hover:-translate-y-px whitespace-nowrap"
        >
          Add Person
        </button>
      </form>

      <div className="mt-4">
        <h3 className="text-gray-600 my-2 text-base md:text-lg">
          Current Members ({people.length})
        </h3>
        {people.length === 0 ? (
          <p className="text-center text-gray-400 py-6 md:py-8 italic text-sm md:text-base">
            No people added yet
          </p>
        ) : (
          <ul className="list-none mt-2">
            {people.map((person, index) => (
              <li
                key={index}
                className="flex justify-between items-center p-2 mb-1 bg-gray-50 rounded transition-colors hover:bg-gray-100"
              >
                <span className="font-medium text-gray-800 text-sm md:text-base truncate">{person}</span>
                <button
                  onClick={() => removePerson(person)}
                  className="bg-transparent text-red-500 px-1 py-1 text-sm border border-transparent transition-colors hover:bg-red-100 hover:border-red-300 rounded"
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {people.length < 2 && (
        <p className="bg-red-100 text-red-900 px-3 py-3 rounded-md mt-4 flex items-center gap-2 text-xs md:text-sm">
          ⚠️ Add at least 2 people to start tracking expenses
        </p>
      )}
    </div>
  );
}

export default PeopleManager;
