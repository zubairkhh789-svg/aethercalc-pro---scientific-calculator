import React, { useState } from 'react';
import { DollarSign, Landmark, TrendingUp, PieChart, Percent } from 'lucide-react';

export const FinancialCalculator: React.FC = () => {
  const [finMode, setFinMode] = useState<'loan' | 'compound'>('loan');

  // Loan state
  const [loanAmount, setLoanAmount] = useState('250000');
  const [interestRate, setInterestRate] = useState('6.5');
  const [loanYears, setLoanYears] = useState('30');

  // Compound state
  const [initialSavings, setInitialSavings] = useState('10000');
  const [monthlyDeposit, setMonthlyDeposit] = useState('500');
  const [annualReturn, setAnnualReturn] = useState('8');
  const [investYears, setInvestYears] = useState('20');

  // Calculate Loan Payment
  const calculateLoan = () => {
    const P = parseFloat(loanAmount);
    const annualR = parseFloat(interestRate);
    const years = parseFloat(loanYears);

    if ([P, annualR, years].some(isNaN) || P <= 0 || years <= 0) {
      return { error: 'Please enter valid positive numbers' };
    }

    const r = annualR / 100 / 12; // Monthly rate
    const n = years * 12; // Total months

    if (r === 0) {
      const monthly = P / n;
      return {
        monthlyPayment: monthly.toFixed(2),
        totalPayment: P.toFixed(2),
        totalInterest: '0.00',
      };
    }

    const monthly = (P * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
    const totalPay = monthly * n;
    const totalInt = totalPay - P;

    return {
      monthlyPayment: monthly.toFixed(2),
      totalPayment: totalPay.toFixed(2),
      totalInterest: totalInt.toFixed(2),
    };
  };

  // Calculate Compound Savings
  const calculateCompound = () => {
    const P = parseFloat(initialSavings);
    const PMT = parseFloat(monthlyDeposit);
    const r = parseFloat(annualReturn) / 100 / 12;
    const years = parseFloat(investYears);
    const n = years * 12;

    if ([P, PMT, r, years].some(isNaN) || years <= 0) {
      return { error: 'Please enter valid positive numbers' };
    }

    let futureVal = P * Math.pow(1 + r, n);
    if (r > 0) {
      futureVal += PMT * ((Math.pow(1 + r, n) - 1) / r);
    } else {
      futureVal += PMT * n;
    }

    const totalInvested = P + PMT * n;
    const totalEarnedInterest = futureVal - totalInvested;

    return {
      futureValue: futureVal.toFixed(2),
      totalInvested: totalInvested.toFixed(2),
      totalEarnedInterest: totalEarnedInterest.toFixed(2),
    };
  };

  const loanResult = calculateLoan();
  const compoundResult = calculateCompound();

  return (
    <div className="w-full flex flex-col gap-4 bg-slate-950/80 border border-white/10 rounded-3xl p-5 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Landmark className="w-5 h-5 text-emerald-400" />
          <h2 className="font-bold text-base text-white">Financial & Mortgage Computing Engine</h2>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
        <button
          onClick={() => setFinMode('loan')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
            finMode === 'loan'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md'
              : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          Mortgage / Loan Calculator
        </button>
        <button
          onClick={() => setFinMode('compound')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
            finMode === 'compound'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md'
              : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          Compound Interest & Growth
        </button>
      </div>

      {/* Loan / Mortgage Calculator */}
      {finMode === 'loan' && (
        <div className="flex flex-col gap-4 bg-slate-900/60 p-4 rounded-2xl border border-white/10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-slate-400">Loan Principal ($)</label>
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-sm font-mono text-emerald-300 font-bold focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Annual Interest Rate (%)</label>
              <input
                type="number"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-sm font-mono text-emerald-300 font-bold focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Loan Term (Years)</label>
              <input
                type="number"
                value={loanYears}
                onChange={(e) => setLoanYears(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-sm font-mono text-emerald-300 font-bold focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          {loanResult.error ? (
            <div className="text-xs text-rose-400 bg-rose-500/10 p-3 rounded-xl">{loanResult.error}</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Monthly Payment</span>
                <span className="text-xl font-mono font-bold text-emerald-300">${loanResult.monthlyPayment}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Total Interest Paid</span>
                <span className="text-lg font-mono font-bold text-amber-300">${loanResult.totalInterest}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Total Repayment</span>
                <span className="text-lg font-mono font-bold text-white">${loanResult.totalPayment}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Compound Interest Calculator */}
      {finMode === 'compound' && (
        <div className="flex flex-col gap-4 bg-slate-900/60 p-4 rounded-2xl border border-white/10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="text-xs text-slate-400">Initial Deposit ($)</label>
              <input
                type="number"
                value={initialSavings}
                onChange={(e) => setInitialSavings(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-sm font-mono text-emerald-300 font-bold focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Monthly Contribution ($)</label>
              <input
                type="number"
                value={monthlyDeposit}
                onChange={(e) => setMonthlyDeposit(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-sm font-mono text-emerald-300 font-bold focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Est. Return (% p.a.)</label>
              <input
                type="number"
                step="0.1"
                value={annualReturn}
                onChange={(e) => setAnnualReturn(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-sm font-mono text-emerald-300 font-bold focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Time Horizon (Years)</label>
              <input
                type="number"
                value={investYears}
                onChange={(e) => setInvestYears(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-sm font-mono text-emerald-300 font-bold focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          {compoundResult.error ? (
            <div className="text-xs text-rose-400 bg-rose-500/10 p-3 rounded-xl">{compoundResult.error}</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Estimated Future Value</span>
                <span className="text-xl font-mono font-bold text-emerald-300">${compoundResult.futureValue}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Total Interest Earned</span>
                <span className="text-lg font-mono font-bold text-teal-300">${compoundResult.totalEarnedInterest}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Total Deposits</span>
                <span className="text-lg font-mono font-bold text-slate-300">${compoundResult.totalInvested}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
