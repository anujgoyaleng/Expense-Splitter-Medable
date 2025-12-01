import BalanceView from './components/BalanceView';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import PeopleManager from './components/PeopleManager';
import { ExpenseProvider } from './context/ExpenseContext';

function App() {
  return (
    <ExpenseProvider>
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600">
        <header className="bg-white/10 backdrop-blur-md p-4 md:p-6 text-center border-b border-white/20 sticky top-0 z-10">
          <h1 className="text-white text-2xl md:text-4xl font-bold drop-shadow-lg">💰 Expense Splitter</h1>
        </header>

        <main className="p-3 md:p-6 lg:p-8 pb-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="w-full order-1 lg:order-1">
              <PeopleManager />
              <ExpenseForm />
            </div>

            <div className="w-full order-2 lg:order-2">
              <BalanceView />
              <ExpenseList />
            </div>
          </div>
        </main>
      </div>
    </ExpenseProvider>
  );
}

export default App;
