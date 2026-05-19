import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { sampleTransactions } from './data/sampleData';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { StatsCards } from './components/StatsCards';
import { Charts } from './components/Charts';
import { TransactionList } from './components/TransactionList';
import { TransactionModal } from './components/TransactionModal';
import { ConfirmModal } from './components/ConfirmModal';
import { OnboardingTooltip } from './components/OnboardingTooltip';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useOnboarding } from './hooks/useOnboarding';
import { Transaction, FilterState } from './types';
import { 
  filterTransactions, 
  calculateTotals, 
  getCategoryData, 
  getChartData,
  exportToCSV,
  exportToJSON
} from './utils/helpers';

function App() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', [], sampleTransactions);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: '',
    type: 'all',
    dateRange: { start: '', end: '' },
    amountRange: { min: 0, max: 0 },
  });

  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | undefined>();
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    transactionId: string;
    title: string;
    message: string;
  }>({
    isOpen: false,
    transactionId: '',
    title: '',
    message: '',
  });

  const { isOnboardingActive, currentStep, nextStep, skipOnboarding } = useOnboarding();

  // Filtered and computed data
  const filteredTransactions = useMemo(() => 
    filterTransactions(transactions, filters), 
    [transactions, filters]
  );

  const totals = useMemo(() => 
    calculateTotals(filteredTransactions), 
    [filteredTransactions]
  );

  const categoryData = useMemo(() => 
    getCategoryData(filteredTransactions), 
    [filteredTransactions]
  );

  const chartData = useMemo(() => 
    getChartData(filteredTransactions), 
    [filteredTransactions]
  );

  // Transaction handlers
  const handleSaveTransaction = (transaction: Transaction) => {
    if (editingTransaction) {
      setTransactions(prev => 
        prev.map(t => t.id === transaction.id ? transaction : t)
      );
    } else {
      setTransactions(prev => [transaction, ...prev]);
    }
    setEditingTransaction(undefined);
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsTransactionModalOpen(true);
  };

  const handleDeleteTransaction = (id: string) => {
    const transaction = transactions.find(t => t.id === id);
    if (transaction) {
      setConfirmModal({
        isOpen: true,
        transactionId: id,
        title: 'Delete Transaction',
        message: `Are you sure you want to delete "${transaction.description}"? This action cannot be undone.`,
      });
    }
  };

  const confirmDelete = () => {
    setTransactions(prev => prev.filter(t => t.id !== confirmModal.transactionId));
    setConfirmModal(prev => ({ ...prev, isOpen: false }));
  };

  // Export handlers
  const handleExportCSV = () => {
    exportToCSV(filteredTransactions);
  };

  const handleExportJSON = () => {
    exportToJSON(filteredTransactions);
  };

  // Modal handlers
  const openAddModal = () => {
    setEditingTransaction(undefined);
    setIsTransactionModalOpen(true);
  };

  const closeTransactionModal = () => {
    setIsTransactionModalOpen(false);
    setEditingTransaction(undefined);
  };

  // Onboarding steps
  const onboardingSteps = [
    {
      title: "Welcome to ExpenseTracker!",
      content: "Track your income and expenses with beautiful charts and insights. Let's take a quick tour!",
      position: { top: 100, left: 20 }
    },
    {
      title: "Add Transactions",
      content: "Click this button to add new income or expense transactions. You can categorize them for better tracking.",
      position: { top: 80, right: 20 }
    },
    {
      title: "Filter & Search",
      content: "Use these powerful filters to find specific transactions by date, category, amount, or search terms.",
      position: { top: 200, left: 20 }
    },
    {
      title: "Visual Analytics",
      content: "View your financial data through interactive charts that help you understand your spending patterns.",
      position: { top: 400, left: 20 }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10">
        <Header
          search={filters.search}
          onSearchChange={(search) => setFilters(prev => ({ ...prev, search }))}
          onExportCSV={handleExportCSV}
          onExportJSON={handleExportJSON}
          onAddTransaction={openAddModal}
          totalBalance={totals.balance}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Stats Cards */}
            <StatsCards
              totalIncome={totals.income}
              totalExpenses={totals.expenses}
              balance={totals.balance}
              transactionCount={filteredTransactions.length}
            />

            {/* Filters */}
            <FilterBar
              filters={filters}
              onFiltersChange={setFilters}
            />

            {/* Charts */}
            <Charts
              categoryData={categoryData}
              timeData={chartData}
            />

            {/* Transaction List */}
            <TransactionList
              transactions={filteredTransactions}
              onEdit={handleEditTransaction}
              onDelete={handleDeleteTransaction}
            />
          </motion.div>
        </main>
      </div>

      {/* Modals */}
      <TransactionModal
        isOpen={isTransactionModalOpen}
        onClose={closeTransactionModal}
        onSave={handleSaveTransaction}
        transaction={editingTransaction}
      />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
        onConfirm={confirmDelete}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmText="Delete"
        type="danger"
      />

      {/* Onboarding */}
      {isOnboardingActive && currentStep < onboardingSteps.length && (
        <OnboardingTooltip
          isVisible={true}
          title={onboardingSteps[currentStep].title}
          content={onboardingSteps[currentStep].content}
          position={onboardingSteps[currentStep].position}
          onNext={nextStep}
          onSkip={skipOnboarding}
          isLastStep={currentStep === onboardingSteps.length - 1}
          stepNumber={currentStep + 1}
          totalSteps={onboardingSteps.length}
        />
      )}
    </div>
  );
}

export default App;