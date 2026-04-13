import { useEffect, useState } from 'react';
import { getRecords, type Record as AppRecord } from '../../utils/storage';
import { ArrowUpCircle, ArrowDownCircle, Calendar, Tag, FileText } from 'lucide-react';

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
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">账目明细</h1>
        <div className="text-sm text-gray-500">
          共计 {records.length} 笔记录
        </div>
      </div>

      {records.length > 0 ? (
        <div className="space-y-4">
          {records.map((record) => {
            const isIncome = record.type === 'INCOME';
            
            return (
              <div 
                key={record.id} 
                className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex items-center justify-between"
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-full ${isIncome ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {isIncome ? <ArrowUpCircle className="w-6 h-6" /> : <ArrowDownCircle className="w-6 h-6" />}
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-gray-900 text-lg">
                        {record.category || '未分类'}
                      </span>
                      {record.description && (
                        <span className="flex items-center text-sm text-gray-500 max-w-xs truncate">
                          <FileText className="w-3 h-3 mr-1 inline" />
                          {record.description}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-4 text-xs text-gray-400">
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {formatDate(record.date)}
                      </div>
                      <div className="flex items-center">
                        <Tag className="w-3 h-3 mr-1" />
                        {isIncome ? '收入' : '支出'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`text-xl font-bold ${isIncome ? 'text-green-600' : 'text-red-600'}`}>
                  {isIncome ? '+' : '-'} ¥{Number(record.amount).toFixed(2)}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-gray-400 space-y-4">
          <FileText className="w-16 h-16 text-gray-200" />
          <p>暂无账目明细，快去记一笔吧！</p>
        </div>
      )}
    </div>
  );
}
