import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowRight, Copy, Check, AlertCircle, Loader2 } from "lucide-react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import { useGroup } from "../context/GroupContext";
import { formatCurrency } from "../utils/formatCurrency";
import { useClipboard } from "../hooks/useClipboard";

const Settlement = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const { getSettlement, loading } = useGroup();
  const { copied, copyToClipboard } = useClipboard();

  const [settlementData, setSettlementData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadSettlement = async () => {
      try {
        const data = await getSettlement(groupId);
        setSettlementData(data);
      } catch (err) {
        console.error("Error loading settlement:", err);
        setError(err.message);
        // Navigate back after a delay if there's an error
        setTimeout(() => navigate("/"), 2000);
      }
    };

    loadSettlement();
  }, [groupId]);

  const generateSummaryText = () => {
    if (!settlementData || !settlementData.settlements) return "";

    let summary = `Settlement for ${settlementData.groupName}\n\n`;

    settlementData.settlements.forEach((settlement, index) => {
      summary += `${index + 1}. ${settlement.fromName} → ${
        settlement.toName
      }: ${formatCurrency(settlement.amount)}\n`;
    });

    summary += `\nTotal expenses: ${formatCurrency(
      settlementData.totalExpenses
    )}`;

    return summary;
  };

  const handleCopySummary = () => {
    const summaryText = generateSummaryText();
    copyToClipboard(summaryText);
  };

  if (loading || !settlementData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-coral-500 animate-spin mx-auto mb-4" />
          <p className="text-slate-warm-600">
            {error ? `Error: ${error}` : "Loading settlement data..."}
          </p>
        </div>
      </div>
    );
  }

  const { groupName, totalExpenses, balances, settlements, members } =
    settlementData;

  return (
    <div className="min-h-screen bg-white">
      <Navbar showBack onBack={() => navigate(`/group/${groupId}`)} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-slate-warm-900 mb-2">
                Settlement
              </h1>
              <p className="text-slate-warm-600">{groupName}</p>
            </div>

            {settlements && settlements.length > 0 && (
              <Button
                variant="secondary"
                size="sm"
                icon={copied ? Check : Copy}
                onClick={handleCopySummary}
              >
                {copied ? "Copied" : "Copy all"}
              </Button>
            )}
          </div>

          {/* Quick stats */}
          <div className="flex items-center gap-6 pt-4 border-t border-slate-warm-200 text-sm">
            <div>
              <span className="text-slate-warm-500">Total spent: </span>
              <span className="font-mono font-semibold text-slate-warm-900">
                {formatCurrency(totalExpenses)}
              </span>
            </div>
            <div className="w-1 h-4 bg-slate-warm-200"></div>
            <div>
              <span className="text-slate-warm-500">Transactions needed: </span>
              <span className="font-mono font-semibold text-slate-warm-900">
                {settlements ? settlements.length : 0}
              </span>
            </div>
          </div>
        </div>

        {!settlements || settlements.length === 0 ? (
          /* All settled state */
          <div className="border border-slate-warm-200 rounded-xl p-12 text-center">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-teal-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-warm-900 mb-2">
              All settled
            </h2>
            <p className="text-slate-warm-600 mb-6">
              Everyone's even. No payments needed.
            </p>
            <Button
              variant="secondary"
              onClick={() => navigate(`/group/${groupId}`)}
            >
              Back to group
            </Button>
          </div>
        ) : (
          <>
            {/* Payment instructions */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-slate-warm-900 mb-4">
                Required payments
              </h2>
              <p className="text-sm text-slate-warm-600 mb-6">
                Complete these {settlements.length} payment
                {settlements.length !== 1 ? "s" : ""} to settle all expenses.
              </p>

              <div className="space-y-3">
                {settlements.map((settlement, index) => {
                  const fromMember = members.find(
                    (m) => (m.id || m._id) === settlement.from
                  );
                  const toMember = members.find(
                    (m) => (m.id || m._id) === settlement.to
                  );

                  return (
                    <div
                      key={index}
                      className="border border-slate-warm-200 rounded-lg p-4 hover:border-coral-300 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-4">
                        {/* From */}
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div
                            className={`w-10 h-10 ${
                              fromMember?.avatar || "bg-coral-400"
                            } rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0`}
                          >
                            {settlement.fromName.charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-warm-900 truncate">
                              {settlement.fromName}
                            </p>
                            <p className="text-xs text-slate-warm-500">Pays</p>
                          </div>
                        </div>

                        {/* Amount */}
                        <div className="flex items-center gap-3">
                          <div className="px-4 py-2 bg-coral-50 border border-coral-200 rounded-lg">
                            <div className="font-mono font-bold text-lg text-coral-600">
                              {formatCurrency(settlement.amount)}
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-slate-warm-400" />
                        </div>

                        {/* To */}
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="min-w-0 text-right">
                            <p className="font-semibold text-slate-warm-900 truncate">
                              {settlement.toName}
                            </p>
                            <p className="text-xs text-slate-warm-500">
                              Receives
                            </p>
                          </div>
                          <div
                            className={`w-10 h-10 ${
                              toMember?.avatar || "bg-teal-400"
                            } rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0`}
                          >
                            {settlement.toName.charAt(0).toUpperCase()}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Info box */}
            <div className="bg-slate-warm-50 border border-slate-warm-200 rounded-lg p-4 mb-8">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-slate-warm-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-slate-warm-700">
                  <p className="mb-2">
                    These are the minimum transactions needed to balance
                    everyone out. The algorithm minimizes the number of
                    payments.
                  </p>
                  <p className="text-xs text-slate-warm-600">
                    Send payments via Venmo, Cash App, or however your group
                    prefers.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Individual balances */}
        {members && members.length > 0 && (
          <div className="mt-12 pt-8 border-t border-slate-warm-200">
            <h2 className="text-lg font-semibold text-slate-warm-900 mb-4">
              Individual balances
            </h2>

            <div className="grid sm:grid-cols-2 gap-3">
              {members.map((member) => {
                const memberId = member.id || member._id;
                const balance = balances[memberId] || 0;
                const isOwed = balance > 0;
                const owes = balance < 0;
                const isSettled = Math.abs(balance) < 0.01;

                return (
                  <div
                    key={memberId}
                    className="border border-slate-warm-200 rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 ${member.avatar} rounded-full flex items-center justify-center text-white font-semibold text-sm`}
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

                      <div
                        className={`font-mono font-bold text-lg ${
                          isSettled
                            ? "text-slate-warm-400"
                            : isOwed
                            ? "text-teal-600"
                            : "text-coral-600"
                        }`}
                      >
                        {isSettled ? (
                          <span className="text-slate-warm-300">$0.00</span>
                        ) : (
                          <>
                            {isOwed ? "+" : "−"}
                            {formatCurrency(Math.abs(balance))}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Settlement;
