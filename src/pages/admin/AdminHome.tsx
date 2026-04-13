import React, { useEffect, useState } from 'react';
import { getRecords, Record as AppRecord } from '../../utils/storage';
import { Wallet, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

export default function AdminHome() {
  const [records, setRecords] = useState<AppRecord[]>([]);

  useEffect(() => {
    setRecords(getRecords());
  }, []);

  const totalIncome = records
    .filter(r => r.type === 'INCOME')
    .reduce((sum, r) => sum + Number(r.amount), 0);

  const totalExpense = records
    .filter(r => r.type === 'EXPENSE')
    .reduce((sum, r) => sum + Number(r.amount), 0);

  const balance = totalIncome - totalExpense;

  const expensesByCategory = records
    .filter(r => r.type === 'EXPENSE')
    .reduce((acc, r) => {
      acc[r.category] = (acc[r.category] || 0) + Number(r.amount);
      return acc;
    }, {} as Record<string, number>);

  const pieData = Object.entries(expensesByCategory).map(([name, value]) => ({
    name,
    value
  }));

  const COLORS = ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#d946ef', '#f43f5e'];

  const recentRecords = [...records]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">数据总览</h1>
        <p className="text-gray-500 mt-1">查看您的财务状况摘要</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">总资产</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">¥{balance.toFixed(2)}</h3>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
              <Wallet size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">总收入</p>
              <h3 className="text-2xl font-bold text-green-600 mt-1">¥{totalIncome.toFixed(2)}</h3>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">总支出</p>
              <h3 className="text-2xl font-bold text-red-600 mt-1">¥{totalExpense.toFixed(2)}</h3>
            </div>
            <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600">
              <TrendingDown size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">总记录数</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{records.length} 笔</h3>
            </div>
            <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
              <Activity size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 支出分类占比 */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">支出分类占比</h2>
          {pieData.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value: number) => `¥${value.toFixed(2)}`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              暂无支出数据
            </div>
          )}
        </div>

        {/* 最近记录 */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">最近记录</h2>
          {recentRecords.length > 0 ? (
            <div className="space-y-4">
              {recentRecords.map((record) => (
                <div key={record.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors border border-gray-50">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      record.type === 'INCOME' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {record.type === 'INCOME' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{record.description}</p>
                      <div className="flex items-center text-xs text-gray-500 space-x-2 mt-1">
                        <span>{record.category}</span>
                        <span>•</span>
                        <span>{record.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className={`text-sm font-bold ${
                    record.type === 'INCOME' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {record.type === 'INCOME' ? '+' : '-'}¥{Number(record.amount).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              暂无记录
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
