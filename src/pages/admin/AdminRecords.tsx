import React, { useEffect, useState } from 'react';
import { View, Text, Button, Input } from '@tarojs/components';
import { getRecords, addRecord, updateRecord, deleteRecord, Record as AppRecord } from '../../utils/storage';
import { Plus, Edit2, Trash2, X, TrendingUp, TrendingDown } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';

export default function AdminRecords() {
  const [records, setRecords] = useState<AppRecord[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<AppRecord | null>(null);

  // Form state
  const [type, setType] = useState('EXPENSE');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  const loadRecords = () => {
    const data = getRecords();
    // Sort by date descending
    data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setRecords(data);
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const openAddModal = () => {
    setEditingRecord(null);
    setType('EXPENSE');
    setAmount('');
    setCategory('');
    setDescription('');
    setDate(new Date().toISOString().split('T')[0]);
    setIsModalOpen(true);
  };

  const openEditModal = (record: AppRecord) => {
    setEditingRecord(record);
    setType(record.type);
    setAmount(record.amount.toString());
    setCategory(record.category);
    setDescription(record.description);
    setDate(record.date);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingRecord(null);
  };

  const handleSubmit = (e: any) => {
    e.preventDefault?.();
    
    const recordData = {
      type,
      amount: Number(amount),
      category,
      description,
      date,
    };

    if (editingRecord) {
      updateRecord(editingRecord.id, recordData);
    } else {
      addRecord(recordData);
    }

    closeModal();
    loadRecords();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('确定要删除这条记录吗？')) {
      deleteRecord(id);
      loadRecords();
    }
  };

  return (
    <AdminLayout>
      <View className="p-6 space-y-6">
        <View className="flex items-center justify-between">
          <View>
            <View className="text-2xl font-bold text-gray-900">账目管理</View>
            <View className="text-gray-500 mt-1">管理和查看所有收支记录</View>
          </View>
          <Button
            onClick={openAddModal}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors m-0 text-sm leading-normal border-none after:border-none"
          >
            <Plus size={20} />
            <Text>记一笔</Text>
          </Button>
        </View>

        {/* Records List */}
        <View className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <View className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-sm font-medium text-gray-500">类型</th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-500">分类</th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-500">金额</th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-500">描述</th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-500">日期</th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-500 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {records.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <View className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        record.type === 'INCOME' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {record.type === 'INCOME' ? <TrendingUp size={14} className="mr-1" /> : <TrendingDown size={14} className="mr-1" />}
                        {record.type === 'INCOME' ? '收入' : '支出'}
                      </View>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{record.category}</td>
                    <td className="px-6 py-4">
                      <Text className={`text-sm font-bold ${
                        record.type === 'INCOME' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {record.type === 'INCOME' ? '+' : '-'}¥{Number(record.amount).toFixed(2)}
                      </Text>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{record.description}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{record.date}</td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <Button
                        onClick={() => openEditModal(record)}
                        className="inline-flex bg-transparent border-none after:border-none p-1 m-0 leading-normal text-blue-600 hover:text-blue-800 rounded transition-colors"
                      >
                        <Edit2 size={18} />
                      </Button>
                      <Button
                        onClick={() => handleDelete(record.id)}
                        className="inline-flex bg-transparent border-none after:border-none p-1 m-0 leading-normal text-red-600 hover:text-red-800 rounded transition-colors"
                      >
                        <Trash2 size={18} />
                      </Button>
                    </td>
                  </tr>
                ))}
                {records.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                      暂无记录数据
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </View>
        </View>

        {/* Add/Edit Modal */}
        {isModalOpen && (
          <View className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <View className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
              <View className="flex items-center justify-between p-6 border-b border-gray-100">
                <View className="text-xl font-bold text-gray-900">
                  {editingRecord ? '编辑记录' : '新增记录'}
                </View>
                <Button
                  onClick={closeModal}
                  className="bg-transparent border-none after:border-none p-0 m-0 leading-normal text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={24} />
                </Button>
              </View>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <View className="grid grid-cols-2 gap-4">
                  <Button
                    onClick={() => setType('EXPENSE')}
                    className={`py-2 px-4 m-0 leading-normal border-none after:border-none rounded-lg font-medium transition-colors ${
                      type === 'EXPENSE'
                        ? 'bg-red-100 text-red-700 border-2 border-red-200'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    支出
                  </Button>
                  <Button
                    onClick={() => setType('INCOME')}
                    className={`py-2 px-4 m-0 leading-normal border-none after:border-none rounded-lg font-medium transition-colors ${
                      type === 'INCOME'
                        ? 'bg-green-100 text-green-700 border-2 border-green-200'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    收入
                  </Button>
                </View>

                <View>
                  <label className="block text-sm font-medium text-gray-700 mb-1">金额</label>
                  <View className="relative">
                    <Text className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 z-10">¥</Text>
                    <Input
                      type="digit"
                      value={amount}
                      onInput={(e) => setAmount(e.detail.value)}
                      className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      placeholder="0.00"
                    />
                  </View>
                </View>

                <View>
                  <label className="block text-sm font-medium text-gray-700 mb-1">分类</label>
                  <select
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  >
                    <option value="" disabled>选择分类</option>
                    {type === 'EXPENSE' ? (
                      <>
                        <option value="活动">活动</option>
                        <option value="聚餐">聚餐</option>
                        <option value="班级用品">班级用品</option>
                        <option value="复印打印">复印打印</option>
                        <option value="其他">其他</option>
                      </>
                    ) : (
                      <>
                        <option value="收班费">收班费</option>
                        <option value="赞助">赞助</option>
                        <option value="其他">其他</option>
                      </>
                    )}
                  </select>
                </View>

                <View>
                  <label className="block text-sm font-medium text-gray-700 mb-1">日期</label>
                  <Input
                    type="text"
                    value={date}
                    onInput={(e) => setDate(e.detail.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="YYYY-MM-DD"
                  />
                </View>

                <View>
                  <label className="block text-sm font-medium text-gray-700 mb-1">描述备注</label>
                  <Input
                    type="text"
                    value={description}
                    onInput={(e) => setDescription(e.detail.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="请输入账目明细描述"
                  />
                </View>

                <View className="pt-4 flex space-x-3">
                  <Button
                    onClick={closeModal}
                    className="flex-1 py-2 px-4 m-0 leading-normal border-none after:border-none bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                  >
                    取消
                  </Button>
                  <Button
                    formType="submit"
                    className="flex-1 py-2 px-4 m-0 leading-normal border-none after:border-none bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
                  >
                    保存
                  </Button>
                </View>
              </form>
            </View>
          </View>
        )}
      </View>
    </AdminLayout>
  );
}
