import { useEffect, useState } from 'react';
import { View, Text } from '@tarojs/components';
import { getRecords, type Record as AppRecord } from '../../utils/storage';
import { ArrowUpCircle, ArrowDownCircle, Calendar, Tag, FileText } from 'lucide-react';
import UserLayout from '../../components/UserLayout';

export default function UserRecords() {
  const [records, setRecords] = useState<AppRecord[]>([]);

  useEffect(() => {
    // 获取并按时间倒序排列
    const sortedRecords = getRecords().sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    setRecords(sortedRecords);
  }, []);

  const formatDate = (dateString: string) => {
    if (!dateString) return '未知时间';
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <UserLayout>
      <View className="p-6 max-w-4xl mx-auto space-y-6">
        <View className="flex justify-between items-center">
          <View className="text-3xl font-bold text-gray-800">账目明细</View>
          <View className="text-sm text-gray-500">
            共计 {records.length} 笔记录
          </View>
        </View>

        {records.length > 0 ? (
          <View className="space-y-4">
            {records.map((record) => {
              const isIncome = record.type === 'INCOME';
              
              return (
                <View 
                  key={record.id} 
                  className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex items-center justify-between"
                >
                  <View className="flex items-center space-x-4">
                    <View className={`p-3 rounded-full ${isIncome ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                      {isIncome ? <ArrowUpCircle className="w-6 h-6" /> : <ArrowDownCircle className="w-6 h-6" />}
                    </View>
                    
                    <View className="space-y-1">
                      <View className="flex items-center space-x-2">
                        <Text className="font-semibold text-gray-900 text-lg">
                          {record.category || '未分类'}
                        </Text>
                        {record.description && (
                          <Text className="flex items-center text-sm text-gray-500 max-w-xs truncate">
                            <FileText className="w-3 h-3 mr-1 inline" />
                            {record.description}
                          </Text>
                        )}
                      </View>
                      
                      <View className="flex items-center space-x-4 text-xs text-gray-400">
                        <View className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {formatDate(record.date)}
                        </View>
                        <View className="flex items-center">
                          <Tag className="w-3 h-3 mr-1" />
                          {isIncome ? '收入' : '支出'}
                        </View>
                      </View>
                    </View>
                  </View>

                  <View className={`text-xl font-bold ${isIncome ? 'text-green-600' : 'text-red-600'}`}>
                    {isIncome ? '+' : '-'} ¥{Number(record.amount).toFixed(2)}
                  </View>
                </View>
              );
            })}
          </View>
        ) : (
          <View className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-gray-400 space-y-4">
            <FileText className="w-16 h-16 text-gray-200" />
            <View>暂无账目明细，快去记一笔吧！</View>
          </View>
        )}
      </View>
    </UserLayout>
  );
}
