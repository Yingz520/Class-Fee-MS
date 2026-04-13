import React, { useEffect, useState } from 'react';
import { View, Text } from '@tarojs/components';
import { getRecords, Record as AppRecord } from '../../utils/storage';
import { Wallet, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import ReactECharts from 'echarts-for-react';
import AdminLayout from '../../components/AdminLayout';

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

  const pieOption = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: ¥{c} ({d}%)'
    },
    legend: {
      bottom: '5%',
      left: 'center'
    },
    color: COLORS,
    series: [
      {
        name: '支出分类',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 20,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: pieData
      }
    ]
  };

  const recentRecords = [...records]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <AdminLayout>
      <View className="p-6 space-y-6">
        <View>
          <View className="text-2xl font-bold text-gray-900">数据总览</View>
          <View className="text-gray-500 mt-1">查看您的财务状况摘要</View>
        </View>

        {/* 统计卡片 */}
        <View className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <View className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <View className="flex items-center justify-between">
              <View>
                <View className="text-sm font-medium text-gray-500">总资产</View>
                <View className="text-2xl font-bold text-gray-900 mt-1">¥{balance.toFixed(2)}</View>
              </View>
              <View className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                <Wallet size={24} />
              </View>
            </View>
          </View>

          <View className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <View className="flex items-center justify-between">
              <View>
                <View className="text-sm font-medium text-gray-500">总收入</View>
                <View className="text-2xl font-bold text-green-600 mt-1">¥{totalIncome.toFixed(2)}</View>
              </View>
              <View className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                <TrendingUp size={24} />
              </View>
            </View>
          </View>

          <View className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <View className="flex items-center justify-between">
              <View>
                <View className="text-sm font-medium text-gray-500">总支出</View>
                <View className="text-2xl font-bold text-red-600 mt-1">¥{totalExpense.toFixed(2)}</View>
              </View>
              <View className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600">
                <TrendingDown size={24} />
              </View>
            </View>
          </View>

          <View className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <View className="flex items-center justify-between">
              <View>
                <View className="text-sm font-medium text-gray-500">总记录数</View>
                <View className="text-2xl font-bold text-gray-900 mt-1">{records.length} 笔</View>
              </View>
              <View className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
                <Activity size={24} />
              </View>
            </View>
          </View>
        </View>

        <View className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 支出分类占比 */}
          <View className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <View className="text-lg font-bold text-gray-900 mb-4">支出分类占比</View>
            {pieData.length > 0 ? (
              <View className="h-64">
                <ReactECharts option={pieOption} style={{ height: '100%', width: '100%' }} />
              </View>
            ) : (
              <View className="h-64 flex items-center justify-center text-gray-500">
                暂无支出数据
              </View>
            )}
          </View>

          {/* 最近记录 */}
          <View className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <View className="text-lg font-bold text-gray-900 mb-4">最近记录</View>
            {recentRecords.length > 0 ? (
              <View className="space-y-4">
                {recentRecords.map((record) => (
                  <View key={record.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors border border-gray-50">
                    <View className="flex items-center space-x-4">
                      <View className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        record.type === 'INCOME' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}>
                        {record.type === 'INCOME' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                      </View>
                      <View>
                        <View className="text-sm font-medium text-gray-900">{record.description}</View>
                        <View className="flex items-center text-xs text-gray-500 space-x-2 mt-1">
                          <Text>{record.category}</Text>
                          <Text>•</Text>
                          <Text>{record.date}</Text>
                        </View>
                      </View>
                    </View>
                    <View className={`text-sm font-bold ${
                      record.type === 'INCOME' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {record.type === 'INCOME' ? '+' : '-'}¥{Number(record.amount).toFixed(2)}
                    </View>
                  </View>
                ))}
              </View>
            ) : (
              <View className="h-64 flex items-center justify-center text-gray-500">
                暂无记录
              </View>
            )}
          </View>
        </View>
      </View>
    </AdminLayout>
  );
}
