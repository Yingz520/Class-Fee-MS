export interface Record {
  id: string;
  type: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  created_at: number;
}

const STORAGE_KEY = 'app_records';

/**
 * 获取所有记录
 */
export const getRecords = (): Record[] => {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to parse records from LocalStorage', error);
    return [];
  }
};

/**
 * 添加记录
 */
export const addRecord = (record: Omit<Record, 'id' | 'created_at'>): Record => {
  const records = getRecords();
  const newRecord: Record = {
    ...record,
    id: Date.now().toString(36) + Math.random().toString(36).substring(2, 9),
    created_at: Date.now(),
  };
  records.push(newRecord);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  return newRecord;
};

/**
 * 修改记录
 */
export const updateRecord = (id: string, updates: Partial<Omit<Record, 'id' | 'created_at'>>): Record | null => {
  const records = getRecords();
  const index = records.findIndex((r) => r.id === id);
  
  if (index === -1) return null;
  
  const updatedRecord = { ...records[index], ...updates };
  records[index] = updatedRecord;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  
  return updatedRecord;
};

/**
 * 删除记录
 */
export const deleteRecord = (id: string): boolean => {
  const records = getRecords();
  const filteredRecords = records.filter((r) => r.id !== id);
  
  if (records.length === filteredRecords.length) return false;
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredRecords));
  return true;
};
