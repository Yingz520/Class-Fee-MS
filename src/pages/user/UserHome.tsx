import { useEffect, useState, useMemo } from 'react';
import { View, Text } from '@tarojs/components';
import { getRecords, type Record as AppRecord } from '../../utils/storage';
import ReactECharts from 'echarts-for-react';
import { Wallet, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import UserLayout from '../../components/UserLayout';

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

  const lineOption = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        textStyle: {
          color: '#374151'
        }
      },
      legend: {
        icon: 'circle',
        top: 0
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: chartData.map(item => item.date),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#6B7280' }
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: {
          lineStyle: {
            type: 'dashed',
            color: '#E5E7EB'
          }
        },
        axisLabel: { color: '#6B7280' }
      },
      series: [
        {
          name: '收入',
          type: 'line',
          smooth: true,
          data: chartData.map(item => item.income),
          itemStyle: { color: '#10B981' },
          lineStyle: { width: 3 },
          symbolSize: 8
        },
        {
          name: '支出',
          type: 'line',
          smooth: true,
          data: chartData.map(item => item.expense),
          itemStyle: { color: '#EF4444' },
          lineStyle: { width: 3 },
          symbolSize: 8
        }
      ]
    };
  }, [chartData]);

  return (
    <UserLayout>
      <View className="p-6 max-w-6xl mx-auto space-y-6">
        <View className="text-3xl font-bold text-gray-800">概览</View>

        {/* 统计卡片区 */}
        <View className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <View className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <View className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Wallet className="w-8 h-8" />
            </View>
            <View>
              <View className="text-sm font-medium text-gray-500">当前余额</View>
              <View className="text-2xl font-bold text-gray-900">¥{currentBalance.toFixed(2)}</View>
            </View>
          </View>

          <View className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <View className="p-3 bg-green-50 text-green-600 rounded-xl">
              <ArrowUpCircle className="w-8 h-8" />
            </View>
            <View>
              <View className="text-sm font-medium text-gray-500">总收入</View>
              <View className="text-2xl font-bold text-green-600">¥{totalIncome.toFixed(2)}</View>
            </View>
          </View>

          <View className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <View className="p-3 bg-red-50 text-red-600 rounded-xl">
              <ArrowDownCircle className="w-8 h-8" />
            </View>
            <View>
              <View className="text-sm font-medium text-gray-500">总支出</View>
              <View className="text-2xl font-bold text-red-600">¥{totalExpense.toFixed(2)}</View>
            </View>
          </View>
        </View>

        {/* 趋势图区 */}
        <View className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <View className="text-xl font-bold text-gray-800 mb-6">收支趋势</View>
          {chartData.length > 0 ? (
            <View className="h-80 w-full">
              <ReactECharts option={lineOption} style={{ height: '100%', width: '100%' }} />
            </View>
          ) : (
            <View className="h-80 w-full flex items-center justify-center text-gray-400">
              暂无收支数据
            </View>
          )}
        </View>
      </View>
    </UserLayout>
  );
}
