import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Plus,
  Copy,
  Check,
  Trash2,
  ArrowRight,
  AlertCircle,
  Loader2,
  UserPlus,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Modal from "../components/Modal";
import Input from "../components/Input";
import { useGroup } from "../context/GroupContext";
import { formatCurrency, calculateBalances } from "../utils/formatCurrency";
import { useClipboard } from "../hooks/useClipboard";

const GroupDashboard = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const {
    getGroup,
    addExpense,
    deleteExpense,
    addMember,
    setCurrentGroup,
    loading,
  } = useGroup();
  const { copied, copyToClipboard } = useClipboard();

  const [group, setGroup] = useState(null);
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newMemberName, setNewMemberName] = useState("");

  const [expenseForm, setExpenseForm] = useState({
    description: "",
    amount: "",
    paidBy: "",
    splitBetween: [],
  });

  // Load group data on mount and when groupId changes
  useEffect(() => {
    const loadGroup = async () => {
      try {
        const loadedGroup = await getGroup(groupId);
        if (loadedGroup) {
          setGroup(loadedGroup);
          setCurrentGroup(loadedGroup);

          // Initialize form with first member - handle both id and _id
          if (loadedGroup.members && loadedGroup.members.length > 0) {
            const memberIds = loadedGroup.members.map((m) => m.id || m._id);
            setExpenseForm((prev) => ({
              ...prev,
              paidBy: memberIds[0],
              splitBetween: memberIds,
            }));
          }
        } else {
          navigate("/");
        }
      } catch (error) {
        console.error("Error loading group:", error);
        navigate("/");
      }
    };

    loadGroup();
  }, [groupId]);

  const handleAddExpense = async () => {
    if (
      !expenseForm.description.trim() ||
      !expenseForm.amount ||
      !expenseForm.paidBy ||
      expenseForm.splitBetween.length === 0
    ) {
      return;
    }

    setIsSubmitting(true);

    try {
      const expense = {
        description: expenseForm.description.trim(),
        amount: parseFloat(expenseForm.amount),
        paidBy: expenseForm.paidBy,
        splitBetween: expenseForm.splitBetween,
      };

      // Always use MongoDB ID for adding expenses
      const mongoId = group.id;
      const updatedGroup = await addExpense(mongoId, expense);
      setGroup(updatedGroup);

      // Reset form
      setExpenseForm({
        description: "",
        amount: "",
        paidBy: group.members[0]?.id || group.members[0]?._id || "",
        splitBetween: group.members.map((m) => m.id || m._id),
      });

      setShowAddExpense(false);
    } catch (error) {
      console.error("Error adding expense:", error);
      alert(error.message || "Failed to add expense. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteExpense = async () => {
    if (!expenseToDelete) return;

    setIsSubmitting(true);

    try {
      // Always use MongoDB ID for deleting expenses
      const mongoId = group.id;
      const updatedGroup = await deleteExpense(mongoId, expenseToDelete);
      setGroup(updatedGroup);
      setShowDeleteConfirm(false);
      setExpenseToDelete(null);
    } catch (error) {
      console.error("Error deleting expense:", error);
      alert(error.message || "Failed to delete expense. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddMember = async () => {
    if (!newMemberName.trim()) {
      alert("Please enter a member name");
      return;
    }

    setIsSubmitting(true);

    try {
      const updatedGroup = await addMember(group.id, newMemberName.trim());
      setGroup(updatedGroup);

      // Update expense form to include new member in split
      const memberIds = updatedGroup.members.map((m) => m.id || m._id);
      setExpenseForm((prev) => ({
        ...prev,
        splitBetween: memberIds,
      }));

      setNewMemberName("");
      setShowAddMember(false);
    } catch (error) {
      console.error("Error adding member:", error);
      alert(
        error.message || "Failed to add member. Member names must be unique."
      );
    } finally {
      setIsSubmitting(false);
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
    const baseUrl = window.location.origin;
    const shareIdentifier = group.shareId || group.id;
    const shareUrl = `${baseUrl}/group/${shareIdentifier}`;
    copyToClipboard(shareUrl);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = today - date;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  if (loading || !group) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-coral-500 animate-spin mx-auto mb-4" />
          <p className="text-slate-warm-600">Loading group...</p>
        </div>
      </div>
    );
  }

  const balances = calculateBalances(group.expenses || [], group.members || []);
  const totalExpenses = (group.expenses || []).reduce(
    (sum, exp) => sum + exp.amount,
    0
  );

  // Always use MongoDB ID for navigation
  const mongoId = group.id;

  return (
    <div className="min-h-screen bg-white">
      <Navbar showBack onBack={() => navigate("/")} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-slate-warm-900 mb-2">
                {group.name}
              </h1>
              <div className="flex items-center gap-4 text-sm text-slate-warm-600">
                <span>{group.members?.length || 0} members</span>
                <span className="w-1 h-1 rounded-full bg-slate-warm-300"></span>
                <span>{group.expenses?.length || 0} expenses</span>
                <span className="w-1 h-1 rounded-full bg-slate-warm-300"></span>
                <span className="font-mono">
                  {formatCurrency(totalExpenses)}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="secondary"
                size="sm"
                icon={copied ? Check : Copy}
                onClick={handleShareLink}
              >
                {copied ? "Copied" : "Share link"}
              </Button>

              <Button
                size="sm"
                icon={Plus}
                onClick={() => setShowAddExpense(true)}
              >
                Add expense
              </Button>
            </div>
          </div>

          {/* Settlement banner */}
          {group.expenses && group.expenses.length > 0 && (
            <button
              onClick={() => navigate(`/group/${mongoId}/settlement`)}
              className="w-full border border-coral-200 bg-coral-50 hover:bg-coral-100 rounded-lg p-4 text-left transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-warm-900 mb-1">
                    Ready to settle up?
                  </p>
                  <p className="text-xs text-slate-warm-600">
                    See who owes whom
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-coral-600 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Expenses Column */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-slate-warm-900 mb-4">
              Expenses
            </h2>

            {!group.expenses || group.expenses.length === 0 ? (
              <div className="border border-dashed border-slate-warm-300 rounded-lg p-12 text-center">
                <p className="text-slate-warm-600 mb-4">No expenses yet</p>
                <Button
                  onClick={() => setShowAddExpense(true)}
                  icon={Plus}
                  size="sm"
                >
                  Add first expense
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                {[...group.expenses].reverse().map((expense) => {
                  const paidByMemberId =
                    expense.paidBy.id || expense.paidBy._id || expense.paidBy;
                  const paidByMember = group.members.find(
                    (m) => (m.id || m._id) === paidByMemberId
                  );
                  const splitAmount =
                    expense.amount / expense.splitBetween.length;

                  return (
                    <div
                      key={expense.id || expense._id}
                      className="border border-slate-warm-200 rounded-lg p-4 hover:border-coral-300 transition-colors group"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start gap-3 mb-2">
                            <div
                              className={`w-8 h-8 ${paidByMember?.avatar} rounded-full flex items-center justify-center text-white font-semibold text-xs flex-shrink-0`}
                            >
                              {paidByMember?.name.charAt(0).toUpperCase()}
                            </div>

                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-slate-warm-900 mb-1 truncate">
                                {expense.description}
                              </h3>
                              <div className="flex items-center gap-2 text-xs text-slate-warm-600">
                                <span>{paidByMember?.name} paid</span>
                                <span className="text-slate-warm-400">·</span>
                                <span>{formatDate(expense.createdAt)}</span>
                              </div>
                            </div>
                          </div>

                          <div className="ml-11 text-xs text-slate-warm-500">
                            Split {expense.splitBetween.length} ways ·{" "}
                            {formatCurrency(splitAmount)} each
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="font-mono font-bold text-lg text-slate-warm-900">
                              {formatCurrency(expense.amount)}
                            </div>
                          </div>

                          <button
                            onClick={() =>
                              confirmDelete(expense.id || expense._id)
                            }
                            className="opacity-0 group-hover:opacity-100 text-slate-warm-400 hover:text-red-600 p-2 rounded-lg transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Members Column */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-warm-900">
                Members
              </h2>
              <button
                onClick={() => setShowAddMember(true)}
                className="flex items-center gap-2 text-sm text-coral-600 hover:text-coral-700 font-medium transition-colors"
              >
                <UserPlus className="w-4 h-4" />
                Add member
              </button>
            </div>

            <div className="space-y-2">
              {group.members &&
                group.members.map((member) => {
                  const memberId = member.id || member._id;
                  const balance = balances[memberId] || 0;
                  const isOwed = balance > 0;
                  const isSettled = Math.abs(balance) < 0.01;

                  return (
                    <div
                      key={memberId}
                      className="border border-slate-warm-200 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 ${member.avatar} rounded-full flex items-center justify-center text-white font-semibold`}
                          >
                            {member.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-warm-900">
                              {member.name}
                            </p>
                            <p className="text-xs text-slate-warm-500">
                              {isSettled
                                ? "Settled"
                                : isOwed
                                ? "Gets back"
                                : "Owes"}
                            </p>
                          </div>
                        </div>

                        {Math.abs(balance) >= 0.01 && (
                          <div
                            className={`font-mono font-bold text-sm ${
                              isOwed ? "text-teal-600" : "text-coral-600"
                            }`}
                          >
                            {isOwed ? "+" : "−"}
                            {formatCurrency(Math.abs(balance))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </main>

      {/* Add Expense Modal */}
      <Modal
        isOpen={showAddExpense}
        onClose={() => setShowAddExpense(false)}
        title="Add expense"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Description"
            placeholder="Dinner, groceries, rent..."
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
          />

          <div>
            <label className="block text-sm font-medium text-slate-warm-700 mb-2">
              Who paid?
            </label>
            <select
              value={expenseForm.paidBy}
              onChange={(e) =>
                setExpenseForm({ ...expenseForm, paidBy: e.target.value })
              }
              className="input-field"
              required
            >
              {group.members &&
                group.members.map((member) => {
                  const memberId = member.id || member._id;
                  return (
                    <option key={memberId} value={memberId}>
                      {member.name}
                    </option>
                  );
                })}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-warm-700 mb-3">
              Split between
            </label>
            <div className="space-y-2">
              {group.members &&
                group.members.map((member) => {
                  const memberId = member.id || member._id;
                  return (
                    <label
                      key={memberId}
                      className="flex items-center gap-3 p-3 border border-slate-warm-200 rounded-lg hover:border-coral-300 cursor-pointer transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={expenseForm.splitBetween.includes(memberId)}
                        onChange={() => toggleMember(memberId)}
                        className="w-4 h-4 text-coral-500 rounded focus:ring-coral-400"
                      />
                      <div
                        className={`w-8 h-8 ${member.avatar} rounded-full flex items-center justify-center text-white font-semibold text-sm`}
                      >
                        {member.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium text-slate-warm-900">
                        {member.name}
                      </span>
                    </label>
                  );
                })}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              variant="secondary"
              onClick={() => setShowAddExpense(false)}
              fullWidth
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddExpense}
              fullWidth
              disabled={
                !expenseForm.description.trim() ||
                !expenseForm.amount ||
                expenseForm.splitBetween.length === 0 ||
                isSubmitting
              }
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Adding...
                </>
              ) : (
                "Add expense"
              )}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Add Member Modal */}
      <Modal
        isOpen={showAddMember}
        onClose={() => {
          setShowAddMember(false);
          setNewMemberName("");
        }}
        title="Add member"
        size="sm"
      >
        <div className="space-y-4">
          <Input
            label="Member name"
            placeholder="Enter member name"
            value={newMemberName}
            onChange={(e) => setNewMemberName(e.target.value)}
            autoFocus
            required
          />

          <div className="bg-slate-warm-50 border border-slate-warm-200 rounded-lg p-3">
            <p className="text-xs text-slate-warm-600">
              New member will be automatically included in future expense
              splits.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              variant="secondary"
              onClick={() => {
                setShowAddMember(false);
                setNewMemberName("");
              }}
              fullWidth
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddMember}
              fullWidth
              disabled={!newMemberName.trim() || isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Adding...
                </>
              ) : (
                "Add member"
              )}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        title="Delete expense?"
        size="sm"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3 bg-slate-warm-50 rounded-lg border border-slate-warm-200">
            <AlertCircle className="w-5 h-5 text-slate-warm-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-slate-warm-700">
              This will remove the expense from the group. This action cannot be
              undone.
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => setShowDeleteConfirm(false)}
              fullWidth
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDeleteExpense}
              fullWidth
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default GroupDashboard;
