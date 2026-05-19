import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { CategoryData, ChartData } from '../types';
import { formatCurrency } from '../utils/helpers';

interface ChartsProps {
  categoryData: CategoryData[];
  timeData: ChartData[];
}

export function Charts({ categoryData, timeData }: ChartsProps) {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-xl">
          <p className="text-gray-300 text-sm mb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-white font-medium">
              <span style={{ color: entry.color }}>{entry.name}: </span>
              {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-xl">
          <p className="text-white font-medium">{data.name}</p>
          <p className="text-gray-300">
            <span style={{ color: data.color }}>●</span> {formatCurrency(data.value)}
          </p>
          <p className="text-gray-400 text-sm capitalize">{data.type}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      {/* Category Distribution - Pie Chart */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
        className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6">Category Distribution</h3>

        {categoryData.length > 0 ? (
          <>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    innerRadius={40}
                    paddingAngle={2}
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={800}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                        stroke={entry.color}
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="mt-6 space-y-2 max-h-32 overflow-y-auto">
              {categoryData.slice(0, 6).map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="text-gray-300 text-sm">{category.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-white font-medium text-sm">
                      {formatCurrency(category.value)}
                    </span>
                    <span className={`block text-xs capitalize ${category.type === 'income' ? 'text-green-400' : 'text-red-400'
                      }`}>
                      {category.type}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-80 flex items-center justify-center"
          >
            <div className="text-center">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 2
                }}
                className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-600/20 border border-purple-500/30 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                📊
              </motion.div>
              <p className="text-gray-400 mb-2">No data to display</p>
              <p className="text-gray-500 text-sm">Add some transactions to see your spending breakdown</p>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Time-based Trends - Bar Chart */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ delay: 0.1, duration: 0.5, type: "spring", stiffness: 100 }}
        className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6">Financial Trends</h3>

        {timeData.length > 0 ? (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timeData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="date"
                  stroke="#9CA3AF"
                  fontSize={12}
                  tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <YAxis
                  stroke="#9CA3AF"
                  fontSize={12}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="income"
                  fill="#10B981"
                  name="Income"
                  radius={[2, 2, 0, 0]}
                  animationDuration={800}
                />
                <Bar
                  dataKey="expense"
                  fill="#EF4444"
                  name="Expenses"
                  radius={[2, 2, 0, 0]}
                  animationDuration={800}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-80 flex items-center justify-center"
          >
            <div className="text-center">
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1
                }}
                className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-blue-600/20 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                📈
              </motion.div>
              <p className="text-gray-400 mb-2">No data to display</p>
              <p className="text-gray-500 text-sm">Add transactions to see your financial trends</p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}