import React from 'react';
import { motion } from 'framer-motion';
import { Search, Download, TrendingUp, Plus } from 'lucide-react';

interface HeaderProps {
  search: string;
  onSearchChange: (search: string) => void;
  onExportCSV: () => void;
  onExportJSON: () => void;
  onAddTransaction: () => void;
  totalBalance: number;
}

export function Header({ 
  search, 
  onSearchChange, 
  onExportCSV, 
  onExportJSON, 
  onAddTransaction,
  totalBalance 
}: HeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-900/80 backdrop-blur-xl border-b border-gray-800 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Logo and Balance */}
          <div className="flex items-center gap-6">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <motion.div 
                whileHover={{ rotate: 180, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
                className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20"
              >
                <TrendingUp className="w-6 h-6 text-white" />
              </motion.div>
              <h1 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">ExpenseTracker</h1>
            </motion.div>
            
            <div className="hidden sm:block">
              <p className="text-sm text-gray-400">Total Balance</p>
              <motion.p
                key={totalBalance}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`text-2xl font-bold ${
                  totalBalance >= 0 ? 'text-green-400' : 'text-red-400'
                }`}
              >
                ${totalBalance.toFixed(2)}
              </motion.p>
            </div>
          </div>

          {/* Search and Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full sm:w-64 pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <div className="relative group">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-gray-800/50 border border-gray-700 rounded-xl text-gray-300 hover:text-white hover:border-gray-600 transition-all duration-200"
                >
                  <Download className="w-5 h-5" />
                </motion.button>
                
                {/* Export Dropdown */}
                <div className="absolute right-0 top-full mt-2 w-48 bg-gray-800 border border-gray-700 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                  <button
                    onClick={onExportCSV}
                    className="w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-gray-700 transition-colors duration-200 rounded-t-xl"
                  >
                    Export as CSV
                  </button>
                  <button
                    onClick={onExportJSON}
                    className="w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-gray-700 transition-colors duration-200 rounded-b-xl"
                  >
                    Export as JSON
                  </button>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={onAddTransaction}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-200 flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                <span className="hidden sm:inline">Add Transaction</span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Balance */}
        <div className="sm:hidden mt-4 pt-4 border-t border-gray-800">
          <p className="text-sm text-gray-400">Total Balance</p>
          <motion.p
            key={totalBalance}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`text-2xl font-bold ${
              totalBalance >= 0 ? 'text-green-400' : 'text-red-400'
            }`}
          >
            ${totalBalance.toFixed(2)}
          </motion.p>
        </div>
      </div>
    </motion.header>
  );
}