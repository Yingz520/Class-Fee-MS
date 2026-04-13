import React, { useEffect, useState } from 'react';
import { getRecords, addRecord, updateRecord, deleteRecord, Record as AppRecord } from '../../utils/storage';
import { Plus, Edit2, Trash2, X, TrendingUp, TrendingDown } from 'lucide-react';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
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
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">账目管理</h1>
          <p className="text-gray-500 mt-1">管理和查看所有收支记录</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={20} />
          <span>添加记录</span>
        </button>
      </div>

      {/* 数据表格 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="py-4 px-6 font-medium text-gray-500 text-sm">日期</th>
                <th className="py-4 px-6 font-medium text-gray-500 text-sm">类型</th>
                <th className="py-4 px-6 font-medium text-gray-500 text-sm">分类</th>
                <th className="py-4 px-6 font-medium text-gray-500 text-sm">描述</th>
                <th className="py-4 px-6 font-medium text-gray-500 text-sm text-right">金额</th>
                <th className="py-4 px-6 font-medium text-gray-500 text-sm text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {records.length > 0 ? (
                records.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-sm text-gray-900">{record.date}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                        record.type === 'INCOME' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {record.type === 'INCOME' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        <span>{record.type === 'INCOME' ? '收入' : '支出'}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">{record.category}</td>
                    <td className="py-4 px-6 text-sm text-gray-900">{record.description}</td>
                    <td className={`py-4 px-6 text-sm font-bold text-right ${
                      record.type === 'INCOME' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {record.type === 'INCOME' ? '+' : '-'}¥{Number(record.amount).toFixed(2)}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-center space-x-3">
                        <button
                          onClick={() => openEditModal(record)}
                          className="text-blue-600 hover:text-blue-800 transition-colors p-1"
                          title="编辑"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(record.id)}
                          className="text-red-600 hover:text-red-800 transition-colors p-1"
                          title="删除"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-500">
                    暂无记录数据，请点击右上角添加。
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 弹窗 */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">
                {editingRecord ? '编辑记录' : '添加记录'}
              </h3>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">类型</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setType('EXPENSE')}
                    className={`py-2 px-4 rounded-lg border text-sm font-medium flex items-center justify-center space-x-2 transition-colors ${
                      type === 'EXPENSE' 
                        ? 'border-red-600 bg-red-50 text-red-700' 
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <TrendingDown size={16} />
                    <span>支出</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('INCOME')}
                    className={`py-2 px-4 rounded-lg border text-sm font-medium flex items-center justify-center space-x-2 transition-colors ${
                      type === 'INCOME' 
                        ? 'border-green-600 bg-green-50 text-green-700' 
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <TrendingUp size={16} />
                    <span>收入</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">金额 (¥)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">分类</label>
                <input
                  type="text"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
                  placeholder="如：餐饮、交通、工资..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">描述</label>
                <input
                  type="text"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
                  placeholder="记录详细信息..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">日期</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
                />
              </div>

              <div className="pt-4 flex items-center space-x-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 py-2 px-4 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 px-4 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
                >
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
