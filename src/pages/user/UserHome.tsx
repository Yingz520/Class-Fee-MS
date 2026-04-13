import { useEffect, useState, useMemo } from 'react';
import { getRecords, type Record as AppRecord } from '../../utils/storage';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { Wallet, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

export default function UserHome() {
  const [records, setRecords] = useState<AppRecord[]>([]);

  useEffect(() => {
    setRecords(getRecords());
  }, []);

  const { totalIncome, totalExpense, currentBalance, chartData } = useMemo(() => {
    let income = 0;
    let expense = 0;
    const dateMap: Record<string, { date: string; income: number; expense: number }> = {};

    records.forEach(r => {
      const amount = Number(r.amount) || 0;
      if (r.type === 'INCOME') {
        income += amount;
      } else if (r.type === 'EXPENSE') {
        expense += amount;
      }

      // 提取日期部分，例如 2024-03-20
      const dateStr = r.date ? r.date.split('T')[0] : '未知';
      
      if (!dateMap[dateStr]) {
        dateMap[dateStr] = { date: dateStr, income: 0, expense: 0 };
      }
      if (r.type === 'INCOME') {
        dateMap[dateStr].income += amount;
      } else if (r.type === 'EXPENSE') {
        dateMap[dateStr].expense += amount;
      }
    });

    const sortedChartData = Object.values(dateMap).sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    return {
      totalIncome: income,
      totalExpense: expense,
      currentBalance: income - expense,
      chartData: sortedChartData
    };
  }, [records]);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">概览</h1>

      {/* 统计卡片区 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Wallet className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">当前余额</p>
            <p className="text-2xl font-bold text-gray-900">¥{currentBalance.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-xl">
            <ArrowUpCircle className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">总收入</p>
            <p className="text-2xl font-bold text-gray-900">¥{totalIncome.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-red-50 text-red-600 rounded-xl">
            <ArrowDownCircle className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">总支出</p>
            <p className="text-2xl font-bold text-gray-900">¥{totalExpense.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* 趋势图区 */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-6">收支趋势</h2>
        {chartData.length > 0 ? (
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  dx={-10}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ fontWeight: 'bold', color: '#374151', marginBottom: '4px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Line 
                  type="monotone" 
                  name="收入" 
                  dataKey="income" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  dot={{ r: 4, strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                />
                <Line 
                  type="monotone" 
                  name="支出" 
                  dataKey="expense" 
                  stroke="#EF4444" 
                  strokeWidth={3}
                  dot={{ r: 4, strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-80 w-full flex items-center justify-center text-gray-400">
            暂无收支数据
          </div>
        )}
      </div>
    </div>
  );
}
