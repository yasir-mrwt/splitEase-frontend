import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowRight, Copy, Check, Share2 } from "lucide-react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Card from "../components/Card";
import { useGroup } from "../context/GroupContext";
import {
  formatCurrency,
  calculateBalances,
  simplifyDebts,
} from "../utils/formatCurrency";
import { useClipboard } from "../hooks/useClipboard";

const Settlement = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const { getGroup } = useGroup();
  const { copied, copyToClipboard } = useClipboard();

  const [group, setGroup] = useState(null);
  const [settlements, setSettlements] = useState([]);

  useEffect(() => {
    const loadedGroup = getGroup(groupId);
    if (loadedGroup) {
      setGroup(loadedGroup);

      const balances = calculateBalances(
        loadedGroup.expenses,
        loadedGroup.members
      );
      const simplifiedDebts = simplifyDebts(balances, loadedGroup.members);
      setSettlements(simplifiedDebts);
    } else {
      navigate("/");
    }
  }, [groupId, getGroup, navigate]);

  const generateSummaryText = () => {
    if (!group || settlements.length === 0) return "";

    let summary = `💰 Settlement for ${group.name}\n\n`;

    settlements.forEach((settlement, index) => {
      summary += `${index + 1}. ${settlement.fromName} pays ${
        settlement.toName
      }: ${formatCurrency(settlement.amount)}\n`;
    });

    summary += `\n✨ Split with SplitEase`;

    return summary;
  };

  const handleCopySummary = () => {
    const summaryText = generateSummaryText();
    copyToClipboard(summaryText);
  };

  if (!group) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-coral-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-warm-600">Loading settlement...</p>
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
      <Navbar showBack onBack={() => navigate(`/group/${groupId}`)} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-slate-warm-900 mb-3">
            Settlement Summary
          </h1>
          <p className="text-xl text-slate-warm-600">{group.name}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <Card className="animate-slide-up">
            <p className="text-sm text-slate-warm-600 mb-1">Total Expenses</p>
            <p className="text-3xl font-bold font-display text-slate-warm-900">
              {formatCurrency(totalExpenses)}
            </p>
          </Card>

          <Card className="animate-slide-up">
            <p className="text-sm text-slate-warm-600 mb-1">
              Transactions Needed
            </p>
            <p className="text-3xl font-bold font-display text-slate-warm-900">
              {settlements.length}
            </p>
          </Card>
        </div>

        {settlements.length === 0 ? (
          <Card className="text-center py-12 animate-scale-in">
            <div className="bg-teal-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-10 h-10 text-teal-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-warm-900 mb-2">
              All Settled Up!
            </h2>
            <p className="text-slate-warm-600 mb-6">
              Everyone's balanced. No payments needed.
            </p>
            <Button
              variant="secondary"
              onClick={() => navigate(`/group/${groupId}`)}
            >
              Back to Group
            </Button>
          </Card>
        ) : (
          <>
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-display font-bold text-slate-warm-900">
                  Who Pays Whom
                </h2>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={copied ? Check : Copy}
                  onClick={handleCopySummary}
                >
                  {copied ? "Copied!" : "Copy Summary"}
                </Button>
              </div>

              <p className="text-slate-warm-600 mb-6">
                To settle all expenses, complete these {settlements.length}{" "}
                transaction{settlements.length !== 1 ? "s" : ""}:
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {settlements.map((settlement, index) => {
                const fromMember = group.members.find(
                  (m) => m.id === settlement.from
                );
                const toMember = group.members.find(
                  (m) => m.id === settlement.to
                );

                return (
                  <Card key={index} className="animate-slide-up">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-3 flex-1">
                        <div
                          className={`w-14 h-14 ${fromMember?.avatar} rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}
                        >
                          {settlement.fromName.charAt(0).toUpperCase()}
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-slate-warm-900 mb-1">
                            {settlement.fromName}
                          </p>
                          <p className="text-sm text-slate-warm-600">
                            needs to pay
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-center px-6 py-3 bg-coral-50 rounded-xl border-2 border-coral-200">
                          <div className="text-2xl font-bold font-display text-coral-600">
                            {formatCurrency(settlement.amount)}
                          </div>
                        </div>

                        <ArrowRight className="w-6 h-6 text-slate-warm-400 flex-shrink-0" />
                      </div>

                      <div className="flex items-center gap-3 flex-1">
                        <div className="flex-1 min-w-0 text-right">
                          <p className="font-semibold text-slate-warm-900 mb-1">
                            {settlement.toName}
                          </p>
                          <p className="text-sm text-slate-warm-600">
                            will receive
                          </p>
                        </div>

                        <div
                          className={`w-14 h-14 ${toMember?.avatar} rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}
                        >
                          {settlement.toName.charAt(0).toUpperCase()}
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            <Card className="bg-gradient-to-br from-teal-50 to-cream-50 border-teal-200 animate-slide-up">
              <div className="flex items-start gap-4">
                <div className="bg-teal-100 p-3 rounded-xl">
                  <Share2 className="w-6 h-6 text-teal-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-warm-900 mb-2">
                    Share this summary
                  </h3>
                  <p className="text-sm text-slate-warm-700 mb-4">
                    Copy and share the payment details with your group via text
                    or messaging app.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={copied ? Check : Copy}
                    onClick={handleCopySummary}
                  >
                    {copied ? "Copied to Clipboard!" : "Copy Summary"}
                  </Button>
                </div>
              </div>
            </Card>
          </>
        )}

        <div className="mt-8">
          <h2 className="text-2xl font-display font-bold text-slate-warm-900 mb-4">
            Individual Balances
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {group.members.map((member, index) => {
              const balance = balances[member.id] || 0;
              const isOwed = balance > 0;
              const owes = balance < 0;
              const isSettled = Math.abs(balance) < 0.01;

              return (
                <Card key={member.id} className="animate-slide-up">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 ${member.avatar} rounded-full flex items-center justify-center text-white font-bold`}
                      >
                        {member.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-warm-900">
                          {member.name}
                        </p>
                        {isSettled ? (
                          <span className="badge badge-settled mt-1">
                            Settled
                          </span>
                        ) : isOwed ? (
                          <span className="badge badge-paid mt-1">
                            Gets back
                          </span>
                        ) : (
                          <span className="badge badge-owes mt-1">Owes</span>
                        )}
                      </div>
                    </div>

                    <div
                      className={`text-right font-mono font-bold text-xl ${
                        isSettled
                          ? "text-slate-warm-400"
                          : isOwed
                          ? "text-teal-600"
                          : "text-coral-600"
                      }`}
                    >
                      {isSettled ? (
                        "—"
                      ) : (
                        <>
                          {isOwed ? "+" : "−"}
                          {formatCurrency(Math.abs(balance))}
                        </>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settlement;
