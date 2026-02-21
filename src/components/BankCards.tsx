import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../contexts/AppContext';
import { CreditCard, Plus, Trash2, Eye, EyeOff, DollarSign, Building2 } from 'lucide-react';
import { BankCard, Payment } from '../types';

const BankCards: React.FC = () => {
  const { bankCards, addBankCard, updateBankCard, deleteBankCard } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState<BankCard | null>(null);
  const [showCardNumber, setShowCardNumber] = useState<{ [key: string]: boolean }>({});
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [payments, setPayments] = useState<Payment[]>([]);

  const [newCard, setNewCard] = useState({
    cardholderName: '',
    cardNumber: '',
    bankName: '',
    cardType: 'visa' as 'visa' | 'mastercard' | 'amex',
    balance: 0,
    expiryDate: '',
    isActive: true,
  });

  const [newPayment, setNewPayment] = useState({
    amount: 0,
    description: '',
    category: '',
  });

  const handleAddCard = () => {
    if (!newCard.cardholderName || !newCard.cardNumber || !newCard.bankName || !newCard.expiryDate) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    const lastFourDigits = newCard.cardNumber.slice(-4);
    addBankCard({
      ...newCard,
      lastFourDigits,
      currency: 'KWD',
    });

    setNewCard({
      cardholderName: '',
      cardNumber: '',
      bankName: '',
      cardType: 'visa',
      balance: 0,
      expiryDate: '',
      isActive: true,
    });
    setShowAddModal(false);
  };

  const handleDeleteCard = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذه البطاقة؟')) {
      deleteBankCard(id);
    }
  };

  const toggleCardVisibility = (cardId: string) => {
    setShowCardNumber(prev => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  const formatCardNumber = (number: string, show: boolean) => {
    if (show) {
      return number.replace(/(.{4})/g, '$1 ').trim();
    }
    return `•••• •••• •••• ${number.slice(-4)}`;
  };

  const handleAddPayment = () => {
    if (!selectedCard || !newPayment.amount || !newPayment.description) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    if (newPayment.amount > selectedCard.balance) {
      alert('الرصيد غير كافٍ');
      return;
    }

    const payment: Payment = {
      id: Date.now().toString(),
      cardId: selectedCard.id,
      amount: newPayment.amount,
      date: new Date().toISOString().split('T')[0],
      description: newPayment.description,
      category: newPayment.category,
      status: 'completed',
      type: 'expense',
    };

    setPayments([...payments, payment]);
    
    // تحديث رصيد البطاقة
    updateBankCard(selectedCard.id, {
      balance: selectedCard.balance - newPayment.amount,
    });

    setNewPayment({ amount: 0, description: '', category: '' });
    setShowPaymentModal(false);
  };

  const cardTypeColors = {
    visa: 'from-blue-500 to-blue-700',
    mastercard: 'from-orange-500 to-red-600',
    amex: 'from-green-500 to-green-700',
  };

  const cardTypeLogos = {
    visa: '💳',
    mastercard: '💳',
    amex: '💳',
  };

  const totalBalance = bankCards.reduce((sum, card) => sum + card.balance, 0);
  const activeCards = bankCards.filter(card => card.isActive).length;
  const cardPayments = selectedCard 
    ? payments.filter(p => p.cardId === selectedCard.id)
    : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <CreditCard className="text-blue-600" size={36} />
            إدارة البطاقات البنكية
          </h1>
          <p className="text-gray-600 mt-2">إدارة بطاقاتك البنكية والمدفوعات</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 hover:shadow-xl transition-all"
        >
          <Plus size={20} />
          إضافة بطاقة جديدة
        </motion.button>
      </motion.div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">إجمالي الرصيد</p>
              <h3 className="text-3xl font-bold mt-2">{totalBalance.toLocaleString()} د.ك</h3>
            </div>
            <DollarSign size={40} className="text-green-200" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">البطاقات النشطة</p>
              <h3 className="text-3xl font-bold mt-2">{activeCards}</h3>
            </div>
            <CreditCard size={40} className="text-blue-200" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">إجمالي البطاقات</p>
              <h3 className="text-3xl font-bold mt-2">{bankCards.length}</h3>
            </div>
            <Building2 size={40} className="text-purple-200" />
          </div>
        </motion.div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {bankCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className={`bg-gradient-to-br ${cardTypeColors[card.cardType]} rounded-xl p-6 text-white shadow-xl relative overflow-hidden`}>
                {/* Card Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -translate-y-1/2 translate-x-1/2"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full translate-y-1/2 -translate-x-1/2"></div>
                </div>

                <div className="relative z-10">
                  {/* Card Header */}
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <p className="text-xs opacity-75">{card.bankName}</p>
                      <p className="text-2xl font-bold mt-1">{cardTypeLogos[card.cardType]}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleCardVisibility(card.id)}
                        className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-all"
                      >
                        {showCardNumber[card.id] ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                      <button
                        onClick={() => handleDeleteCard(card.id)}
                        className="bg-red-500/50 hover:bg-red-500/70 p-2 rounded-lg transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Card Number */}
                  <div className="mb-6">
                    <p className="text-xl font-mono tracking-wider">
                      {formatCardNumber(card.cardNumber, showCardNumber[card.id])}
                    </p>
                  </div>

                  {/* Card Details */}
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs opacity-75 mb-1">حامل البطاقة</p>
                      <p className="font-semibold">{card.cardholderName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs opacity-75 mb-1">تاريخ الانتهاء</p>
                      <p className="font-semibold">{card.expiryDate}</p>
                    </div>
                  </div>

                  {/* Balance */}
                  <div className="mt-6 pt-4 border-t border-white/20">
                    <p className="text-xs opacity-75 mb-1">الرصيد المتاح</p>
                    <p className="text-2xl font-bold">{card.balance.toLocaleString()} د.ك</p>
                  </div>

                  {/* Add Payment Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedCard(card);
                      setShowPaymentModal(true);
                    }}
                    className="w-full mt-4 bg-white/20 hover:bg-white/30 py-2 rounded-lg transition-all font-semibold"
                  >
                    إضافة عملية دفع
                  </motion.button>
                </div>
              </div>

              {!card.isActive && (
                <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                  <p className="text-white font-bold text-lg">بطاقة غير نشطة</p>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {bankCards.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full text-center py-12"
          >
            <CreditCard size={64} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg">لا توجد بطاقات بنكية مضافة</p>
            <p className="text-gray-400 mt-2">ابدأ بإضافة بطاقتك الأولى</p>
          </motion.div>
        )}
      </div>

      {/* Add Card Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-800">إضافة بطاقة بنكية جديدة</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">اسم حامل البطاقة</label>
                  <input
                    type="text"
                    value={newCard.cardholderName}
                    onChange={(e) => setNewCard({ ...newCard, cardholderName: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="أدخل اسم حامل البطاقة"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">رقم البطاقة</label>
                  <input
                    type="text"
                    maxLength={16}
                    value={newCard.cardNumber}
                    onChange={(e) => setNewCard({ ...newCard, cardNumber: e.target.value.replace(/\D/g, '') })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                    placeholder="1234567890123456"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">اسم البنك</label>
                  <input
                    type="text"
                    value={newCard.bankName}
                    onChange={(e) => setNewCard({ ...newCard, bankName: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="بنك الكويت الوطني"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">نوع البطاقة</label>
                  <select
                    value={newCard.cardType}
                    onChange={(e) => setNewCard({ ...newCard, cardType: e.target.value as any })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="visa">Visa</option>
                    <option value="mastercard">Mastercard</option>
                    <option value="amex">American Express</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الرصيد الابتدائي (د.ك)</label>
                    <input
                      type="number"
                      value={newCard.balance}
                      onChange={(e) => setNewCard({ ...newCard, balance: parseFloat(e.target.value) || 0 })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="0.000"
                      step="0.001"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">تاريخ الانتهاء</label>
                    <input
                      type="month"
                      value={newCard.expiryDate}
                      onChange={(e) => setNewCard({ ...newCard, expiryDate: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddCard}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  إضافة البطاقة
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                >
                  إلغاء
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowPaymentModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-800">إضافة عملية دفع</h2>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600">البطاقة المحددة</p>
                <p className="font-semibold text-lg">{selectedCard.bankName} •••• {selectedCard.lastFourDigits}</p>
                <p className="text-sm text-gray-600 mt-1">الرصيد المتاح: <span className="font-bold text-green-600">{selectedCard.balance.toLocaleString()} د.ك</span></p>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">المبلغ (د.ك)</label>
                  <input
                    type="number"
                    value={newPayment.amount}
                    onChange={(e) => setNewPayment({ ...newPayment, amount: parseFloat(e.target.value) || 0 })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0.000"
                    step="0.001"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الوصف</label>
                  <input
                    type="text"
                    value={newPayment.description}
                    onChange={(e) => setNewPayment({ ...newPayment, description: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="دفعة لمورد مواد البناء"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الفئة</label>
                  <select
                    value={newPayment.category}
                    onChange={(e) => setNewPayment({ ...newPayment, category: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">اختر الفئة</option>
                    <option value="materials">مواد بناء</option>
                    <option value="equipment">معدات</option>
                    <option value="labor">عمالة</option>
                    <option value="services">خدمات</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>
              </div>

              {/* Previous Payments */}
              {cardPayments.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-3 text-gray-700">المدفوعات السابقة</h3>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {cardPayments.map((payment) => (
                      <div key={payment.id} className="bg-gray-50 rounded-lg p-3 flex justify-between items-center">
                        <div>
                          <p className="font-medium text-sm">{payment.description}</p>
                          <p className="text-xs text-gray-500">{payment.date} • {payment.category}</p>
                        </div>
                        <p className="font-bold text-red-600">-{payment.amount.toLocaleString()} د.ك</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddPayment}
                  className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  تأكيد الدفع
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                >
                  إلغاء
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BankCards;
