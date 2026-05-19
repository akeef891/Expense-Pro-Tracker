import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, PieChart } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

interface StatsCardsProps {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  transactionCount: number;
}

export function StatsCards({ totalIncome, totalExpenses, balance, transactionCount }: StatsCardsProps) {
  const stats = [
    {
      title: 'Total Income',
      value: totalIncome,
      icon: TrendingUp,
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20',
      prefix: '+',
    },
    {
      title: 'Total Expenses',
      value: totalExpenses,
      icon: TrendingDown,
      color: 'text-red-400',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20',
      prefix: '-',
    },
    {
      title: 'Net Balance',
      value: balance,
      icon: DollarSign,
      color: balance >= 0 ? 'text-blue-400' : 'text-orange-400',
      bgColor: balance >= 0 ? 'bg-blue-500/10' : 'bg-orange-500/10',
      borderColor: balance >= 0 ? 'border-blue-500/20' : 'border-orange-500/20',
      prefix: balance >= 0 ? '+' : '',
    },
    {
      title: 'Transactions',
      value: transactionCount,
      icon: PieChart,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
      prefix: '',
      isCount: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10px" }}
            transition={{ delay: index * 0.1, duration: 0.5, type: "spring", stiffness: 100 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className={`bg-gray-900/50 backdrop-blur-xl border ${stat.borderColor} rounded-2xl p-6 hover:shadow-2xl transition-all duration-300`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bgColor} p-3 rounded-xl`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm">{stat.title}</p>
              </div>
            </div>

            <div className="space-y-1">
              <motion.p
                key={stat.value}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`text-2xl font-bold ${stat.color}`}
              >
                {stat.isCount ? (
                  stat.value.toLocaleString()
                ) : (
                  `${stat.prefix}${formatCurrency(Math.abs(stat.value))}`
                )}
              </motion.p>

              {!stat.isCount && (
                <div className="flex items-center gap-1">
                  <div className={`w-2 h-2 rounded-full ${stat.bgColor}`} />
                  <span className="text-gray-500 text-xs">
                    {stat.value > 0 ? 'Positive' : stat.value < 0 ? 'Negative' : 'Neutral'}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}