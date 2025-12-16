import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Plus,
  DollarSign,
  Users,
  TrendingUp,
  Copy,
  Check,
  Trash2,
  Calendar,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Card from "../components/Card";
import Modal from "../components/Modal";
import Input from "../components/Input";
import { useGroup } from "../context/GroupContext";
import { formatCurrency, calculateBalances } from "../utils/formatCurrency";
import { useClipboard } from "../hooks/useClipboard";

const GroupDashboard = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const { getGroup, addExpense, deleteExpense, setCurrentGroup } = useGroup();
  const { copied, copyToClipboard } = useClipboard();

  const [group, setGroup] = useState(null);
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState(null);

  const [expenseForm, setExpenseForm] = useState({
    description: "",
    amount: "",
    paidBy: "",
    splitBetween: [],
    splitEqually: true,
  });

  useEffect(() => {
    const loadedGroup = getGroup(groupId);
    if (loadedGroup) {
      setGroup(loadedGroup);
      setCurrentGroup(loadedGroup);
      setExpenseForm((prev) => ({
        ...prev,
        paidBy: loadedGroup.members[0]?.id || "",
        splitBetween: loadedGroup.members.map((m) => m.id),
      }));
    } else {
      navigate("/");
    }
  }, [groupId, getGroup, navigate, setCurrentGroup]);

  const handleAddExpense = () => {
    if (
      !expenseForm.description.trim() ||
      !expenseForm.amount ||
      !expenseForm.paidBy
    ) {
      return;
    }

    const expense = {
      description: expenseForm.description,
      amount: parseFloat(expenseForm.amount),
      paidBy: expenseForm.paidBy,
      splitBetween: expenseForm.splitBetween,
    };

    addExpense(groupId, expense);

    const updatedGroup = getGroup(groupId);
    setGroup(updatedGroup);

    setExpenseForm({
      description: "",
      amount: "",
      paidBy: group.members[0]?.id || "",
      splitBetween: group.members.map((m) => m.id),
      splitEqually: true,
    });

    setShowAddExpense(false);
  };

  const handleDeleteExpense = () => {
    if (expenseToDelete) {
      deleteExpense(groupId, expenseToDelete);
      const updatedGroup = getGroup(groupId);
      setGroup(updatedGroup);
      setShowDeleteConfirm(false);
      setExpenseToDelete(null);
    }
  };

  const confirmDelete = (expenseId) => {
    setExpenseToDelete(expenseId);
    setShowDeleteConfirm(true);
  };

  const toggleMember = (memberId) => {
    const isSelected = expenseForm.splitBetween.includes(memberId);
    if (isSelected) {
      if (expenseForm.splitBetween.length > 1) {
        setExpenseForm({
          ...expenseForm,
          splitBetween: expenseForm.splitBetween.filter(
            (id) => id !== memberId
          ),
        });
      }
    } else {
      setExpenseForm({
        ...expenseForm,
        splitBetween: [...expenseForm.splitBetween, memberId],
      });
    }
  };

  const handleShareLink = () => {
    const shareUrl = window.location.href;
    copyToClipboard(shareUrl);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = today - date;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;

    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  if (!group) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-coral-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-warm-600">Loading group...</p>
        </div>
      </div>
    );
  }

  const balances = calculateBalances(group.expenses, group.members);
  const totalExpenses = group.expenses.reduce(
    (sum, exp) => sum + exp.amount,
    0
  );

  return (
    <div className="min-h-screen bg-cream-50">
      <Navbar showBack onBack={() => navigate("/")} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-display font-bold text-slate-warm-900 mb-2">
                {group.name}
              </h1>
              <p className="text-slate-warm-600">
                {group.members.length} members · {group.expenses.length}{" "}
                expenses
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                variant="secondary"
                icon={copied ? Check : Copy}
                onClick={handleShareLink}
              >
                {copied ? "Copied!" : "Share Link"}
              </Button>

              <Button icon={Plus} onClick={() => setShowAddExpense(true)}>
                Add Expense
              </Button>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <Card className="animate-slide-up">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-warm-600 mb-1">
                    Total Spent
                  </p>
                  <p className="text-3xl font-bold font-display text-slate-warm-900">
                    {formatCurrency(totalExpenses)}
                  </p>
                </div>
                <div className="bg-coral-100 p-3 rounded-xl">
                  <DollarSign className="w-6 h-6 text-coral-600" />
                </div>
              </div>
            </Card>

            <Card className="animate-slide-up">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-warm-600 mb-1">Per Person</p>
                  <p className="text-3xl font-bold font-display text-slate-warm-900">
                    {formatCurrency(totalExpenses / group.members.length)}
                  </p>
                </div>
                <div className="bg-teal-100 p-3 rounded-xl">
                  <Users className="w-6 h-6 text-teal-600" />
                </div>
              </div>
            </Card>

            <Card
              hover
              className="animate-slide-up cursor-pointer"
              onClick={() => navigate(`/group/${groupId}/settlement`)}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-warm-600 mb-1">Settlement</p>
                  <p className="text-2xl font-bold font-display text-coral-600">
                    View Details →
                  </p>
                </div>
                <div className="bg-cream-100 p-3 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-cream-600" />
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-display font-bold text-slate-warm-900">
                Expenses
              </h2>
              {group.expenses.length > 0 && (
                <span className="text-sm text-slate-warm-600">
                  {group.expenses.length} total
                </span>
              )}
            </div>

            {group.expenses.length === 0 ? (
              <Card className="text-center py-12">
                <div className="bg-slate-warm-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-slate-warm-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-warm-900 mb-2">
                  No expenses yet
                </h3>
                <p className="text-slate-warm-600 mb-6">
                  Add your first expense to start tracking
                </p>
                <Button onClick={() => setShowAddExpense(true)} icon={Plus}>
                  Add Expense
                </Button>
              </Card>
            ) : (
              <div className="space-y-3">
                {[...group.expenses].reverse().map((expense, index) => {
                  const paidByMember = group.members.find(
                    (m) => m.id === expense.paidBy
                  );
                  const splitAmount =
                    expense.amount / expense.splitBetween.length;

                  return (
                    <Card key={expense.id} hover className="animate-slide-up">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-3 mb-2">
                            <div
                              className={`w-10 h-10 ${paidByMember?.avatar} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}
                            >
                              {paidByMember?.name.charAt(0).toUpperCase()}
                            </div>

                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-slate-warm-900 mb-1">
                                {expense.description}
                              </h3>
                              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-warm-600">
                                <span className="badge badge-paid">
                                  Paid by {paidByMember?.name}
                                </span>
                                <span className="text-slate-warm-400">•</span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {formatDate(expense.createdAt)}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="ml-13 text-sm text-slate-warm-600">
                            Split between {expense.splitBetween.length} people
                            <span className="text-slate-warm-400 mx-1">·</span>
                            {formatCurrency(splitAmount)} each
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="text-2xl font-bold font-display text-slate-warm-900">
                              {formatCurrency(expense.amount)}
                            </div>
                          </div>

                          <button
                            onClick={() => confirmDelete(expense.id)}
                            className="text-slate-warm-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-2xl font-display font-bold text-slate-warm-900 mb-4">
              Members
            </h2>

            <div className="space-y-3">
              {group.members.map((member, index) => {
                const balance = balances[member.id] || 0;
                const isOwed = balance > 0;
                const owes = balance < 0;

                return (
                  <Card key={member.id} className="animate-slide-up">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 ${member.avatar} rounded-full flex items-center justify-center text-white font-bold text-lg`}
                        >
                          {member.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-warm-900">
                            {member.name}
                          </p>
                          <p className="text-sm text-slate-warm-600">
                            {Math.abs(balance) < 0.01 ? (
                              <span className="text-teal-600">Settled up</span>
                            ) : isOwed ? (
                              <span className="text-teal-600">
                                Gets back {formatCurrency(balance)}
                              </span>
                            ) : (
                              <span className="text-coral-600">
                                Owes {formatCurrency(Math.abs(balance))}
                              </span>
                            )}
                          </p>
                        </div>
                      </div>

                      {Math.abs(balance) >= 0.01 && (
                        <div
                          className={`text-right font-mono font-bold ${
                            isOwed ? "text-teal-600" : "text-coral-600"
                          }`}
                        >
                          {isOwed ? "+" : "-"}
                          {formatCurrency(Math.abs(balance))}
                        </div>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <Modal
        isOpen={showAddExpense}
        onClose={() => setShowAddExpense(false)}
        title="Add New Expense"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="What was it for?"
            placeholder="e.g., Dinner at Italian place, Uber ride, Groceries"
            value={expenseForm.description}
            onChange={(e) =>
              setExpenseForm({ ...expenseForm, description: e.target.value })
            }
            required
          />

          <Input
            label="Amount"
            type="number"
            placeholder="0.00"
            value={expenseForm.amount}
            onChange={(e) =>
              setExpenseForm({ ...expenseForm, amount: e.target.value })
            }
            min="0"
            step="0.01"
            required
            icon={DollarSign}
          />

          <div>
            <label className="block text-sm font-medium text-slate-warm-700 mb-2">
              Who paid? <span className="text-coral-500">*</span>
            </label>
            <select
              value={expenseForm.paidBy}
              onChange={(e) =>
                setExpenseForm({ ...expenseForm, paidBy: e.target.value })
              }
              className="input-field"
              required
            >
              {group.members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-warm-700 mb-3">
              Split between
            </label>
            <div className="space-y-2">
              {group.members.map((member) => (
                <label
                  key={member.id}
                  className="flex items-center gap-3 p-3 border-2 border-slate-warm-200 rounded-xl hover:border-coral-400 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={expenseForm.splitBetween.includes(member.id)}
                    onChange={() => toggleMember(member.id)}
                    className="w-5 h-5 text-coral-500 rounded focus:ring-coral-400"
                  />
                  <div
                    className={`w-8 h-8 ${member.avatar} rounded-full flex items-center justify-center text-white font-bold text-sm`}
                  >
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-medium text-slate-warm-900">
                    {member.name}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              variant="secondary"
              onClick={() => setShowAddExpense(false)}
              fullWidth
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddExpense}
              fullWidth
              disabled={
                !expenseForm.description.trim() ||
                !expenseForm.amount ||
                expenseForm.splitBetween.length === 0
              }
            >
              Add Expense
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        title="Delete Expense?"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-slate-warm-600">
            Are you sure you want to delete this expense? This action cannot be
            undone.
          </p>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => setShowDeleteConfirm(false)}
              fullWidth
            >
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDeleteExpense} fullWidth>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default GroupDashboard;
