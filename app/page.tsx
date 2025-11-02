"use client"; // This is a client component 👈🏽


import React, { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, ChevronLeft, ChevronRight, Settings, X } from 'lucide-react';

const MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

const COLORS = ['#007599ff', '#008a07ff', '#00130cff'];

export default function BudgetPlanner() {
  const [currentMonth, setCurrentMonth] = useState(0);
  const [devise, setDevise] = useState('€');
  const [prenomA, setPrenomA] = useState('Steven');
  const [prenomB, setPrenomB] = useState('Erine');
  const [showSettings, setShowSettings] = useState(false);

  const [monthlyData, setMonthlyData] = useState(
    MONTHS.map(month => ({
      month,
      // Revenus
      revenus: {
        salaireA: 2200,
        salaireB: 875,
        autresA: 0,
        autresB: 200
      },
      // Dépenses fixes
      depensesFixes: {
        loyer: 695,
        courses:350 ,
        internet: 30,
        assurance: 10,
        electricite: 50
      },
      // Dépenses variables
      depensesVariables: {
        loisirs: 0,
        transport: 0,
        sante: 0,
        autres: 0
      },
      // Épargne
      epargne: {
        epargneA: 0,
        epargneB: 0,
        epargneCommune: 0
      },
      // Compte commun
      compteCommun: {
        contributionA: 535,
        contributionB: 300,
        contributionC: 300
      }
    }))
  );

  const currentData = monthlyData[currentMonth];

  const updateField = (category, field, value) => {
    const newData = [...monthlyData];
    newData[currentMonth][category][field] = parseFloat(value) || 0;
    setMonthlyData(newData);
  };

  const calculateTotals = () => {
    const totalRevenus = Object.values(currentData.revenus).reduce((sum, val) => sum + val, 0);
    const totalDepensesFixes = Object.values(currentData.depensesFixes).reduce((sum, val) => sum + val, 0);
    const totalDepensesVariables = Object.values(currentData.depensesVariables).reduce((sum, val) => sum + val, 0);
    const totalDepenses = totalDepensesFixes + totalDepensesVariables;
    const totalEpargne = Object.values(currentData.epargne).reduce((sum, val) => sum + val, 0);
    const totalContributions = currentData.compteCommun.contributionA + currentData.compteCommun.contributionB + currentData.compteCommun.contributionC;
    const resteADepenser = totalContributions - totalDepenses - totalEpargne;
    
    return { totalRevenus, totalDepenses, totalDepensesFixes, totalDepensesVariables, totalEpargne, totalContributions, resteADepenser };
  };

  const totals = calculateTotals();

  const pieData = [
    { name: 'Dépenses Fixes', value: totals.totalDepensesFixes, color: COLORS[0] },
    { name: 'Épargne', value: totals.totalEpargne, color: COLORS[1] },
    { name: 'Reste à Dépenser', value: Math.max(0, totals.resteADepenser), color: COLORS[2] }
  ].filter(item => item.value > 0);

  const downloadCSV = () => {
    const headers = ['Mois', 'Total Contributions', 'Total Dépenses', 'Total Épargne', 'Reste à Dépenser'];
    const rows = monthlyData.map(data => {
      const revenus = Object.values(data.revenus).reduce((sum, val) => sum + val, 0);
      const depenses = Object.values(data.depensesFixes).reduce((sum, val) => sum + val, 0) + 
                       Object.values(data.depensesVariables).reduce((sum, val) => sum + val, 0);
      const epargne = Object.values(data.epargne).reduce((sum, val) => sum + val, 0);
      return [data.month, revenus, depenses, epargne, revenus - depenses - epargne];
    });
    
    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'budget_couple.csv';
    a.click();
  };

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      {/* Nyan Cat Animation */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
        <div className="nyan-cat"></div>
        <style>{`
          @keyframes nyan-fly {
            0% {
              transform: translateX(-200px) translateY(0px);
            }
            50% {
              transform: translateX(calc(50vw - 100px)) translateY(-30px);
            }
            100% {
              transform: translateX(calc(100vw + 200px)) translateY(0px);
            }
          }
          
          @keyframes rainbow {
            0%, 100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }
          
          .nyan-cat {
            position: absolute;
            top: 20%;
            left: 0;
            width: 120px;
            height: 80px;
            animation: nyan-fly 15s linear infinite;
          }
          
          .nyan-cat::before {
            content: '';
            position: absolute;
            right: 120px;
            top: 20px;
            width: 500px;
            height: 40px;
            background: linear-gradient(
              90deg,
              #ff0000 0%,
              #ff7f00 16.66%,
              #ffff00 33.33%,
              #00ff00 50%,
              #0000ff 66.66%,
              #8b00ff 83.33%,
              #ff0000 100%
            );
            background-size: 200% 100%;
            animation: rainbow 2s linear infinite;
            opacity: 0.6;
          }
          
          .nyan-cat::after {
            content: '🐱';
            position: absolute;
            font-size: 60px;
            top: 0;
            left: 0;
            animation: bounce 0.5s ease-in-out infinite;
          }
          
          @keyframes bounce {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-10px);
            }
          }
        `}</style>
      </div>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
          <div className="bg-pink-700 mb-6 border-2 border-white-600 rounded-md px-6 py-4 flex items-center justify-between">
            <h1 className="text-3xl font-bold text-white">Comptabilité</h1>
            <div className="flex gap-3">
              <div
                className="px-4 py-2 bg-white text-pink-700 rounded font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2"
              >
                2025
              </div>
            </div>
          </div>

        {/* Sélecteur de mois */}
        <div className="bg-white border-2 rounded-md border-pink-700 mb-6 p-6 shadow-sm">
          <div className="flex items-center justify-center gap-8">
            <button
              onClick={() => setCurrentMonth(Math.max(0, currentMonth - 1))}
              disabled={currentMonth === 0}
              className="p-3 bg-pink-600 text-white rounded hover:bg-pink-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <h2 className="text-5xl font-bold text-gray-800">{MONTHS[currentMonth].toUpperCase()}</h2>
            <button
              onClick={() => setCurrentMonth(Math.min(11, currentMonth + 1))}
              disabled={currentMonth === 11}
              className="p-3 bg-pink-600 text-white rounded hover:bg-pink-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Colonne gauche - Saisie des données */}
          <div className="lg:col-span-2 space-y-6">
            {/* Compte Commun */}
            <div className="bg-white border-2 border-purple-700 rounded-md border-gray-300 shadow-sm">
              <div className="bg-purple-700 border-b-2 border-gray-300 px-4 py-3">
                <h3 className="text-xl font-bold text-white-800">CONTRIBUTIONS</h3>
              </div>
              <table className="w-full">
                <tbody>
                  <tr className="border-b border-gray-300">
                    <td className="px-4 py-3 font-medium text-gray-700 border-r border-gray-300">{prenomA}</td>
                    <td className="px-2 py-2">
                      <input
                        type="number"
                        value={currentData.compteCommun.contributionA || ''}
                        onChange={(e) => updateField('compteCommun', 'contributionA', e.target.value)}
                        className="w-full px-3 py-2 border text-gray-700 border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="0.00"
                      />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="px-4 py-3 font-medium text-gray-700 border-r border-gray-300">{prenomB}</td>
                    <td className="px-2 py-2">
                      <input
                        type="number"
                        value={currentData.compteCommun.contributionB || ''}
                        onChange={(e) => updateField('compteCommun', 'contributionB', e.target.value)}
                        className="w-full px-3 py-2 border text-gray-700 border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="0.00"
                      />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="px-4 py-3 font-medium text-gray-700 border-r border-gray-300">APL</td>
                    <td className="px-2 py-2">
                      <input
                        type="number"
                        value={currentData.compteCommun.contributionC || ''}
                        onChange={(e) => updateField('compteCommun', 'contributionC', e.target.value)}
                        className="w-full px-3 py-2 border text-gray-700 border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="0.00"
                      />
                    </td>
                  </tr>
                  <tr className="bg-purple-100 rounded-md font-bold">
                    <td className="px-4 py-3 text-gray-800 border-r border-gray-300">TOTAL</td>
                    <td className="px-4 py-3 text-right text-slate-950">
                      {(currentData.compteCommun.contributionA + currentData.compteCommun.contributionB).toFixed(2)} {devise}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {/* Revenus */}
            <div className="bg-white border-2 rounded-md border-gray-300 shadow-sm">
              <div className="bg-indigo-700 border-b-2 border-gray-300 px-4 py-3">
                <h3 className="text-xl font-bold text-white-800">REVENUS</h3>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b-2 border-gray-300">
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 border-r border-gray-300">Catégorie</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700 border-r border-gray-300">{prenomA}</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">{prenomB}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-300">
                    <td className="px-4 py-3 font-medium text-gray-700 border-r border-gray-300">Salaire</td>
                    <td className="px-2 py-2 border-r border-gray-300">
                      <input
                        type="number"
                        value={currentData.revenus.salaireA || ''}
                        onChange={(e) => updateField('revenus', 'salaireA', e.target.value)}
                        className="w-full px-3 py-2 border text-gray-700 border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="0.00"
                      />
                    </td>
                    <td className="px-2 py-2">
                      <input
                        type="number"
                        value={currentData.revenus.salaireB || ''}
                        onChange={(e) => updateField('revenus', 'salaireB', e.target.value)}
                        className="w-full px-3 text-gray-700 py-2 border border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="0.00"
                      />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="px-4 py-3 font-medium text-gray-700 border-r border-gray-300">Autres revenus</td>
                    <td className="px-2 py-2 border-r border-gray-300">
                      <input
                        type="number"
                        value={currentData.revenus.autresA || ''}
                        onChange={(e) => updateField('revenus', 'autresA', e.target.value)}
                        className="w-full px-3 text-gray-700 py-2 border border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="0.00"
                      />
                    </td>
                    <td className="px-2 py-2">
                      <input
                        type="number"
                        value={currentData.revenus.autresB || ''}
                        onChange={(e) => updateField('revenus', 'autresB', e.target.value)}
                        className="w-full px-3 text-gray-700 py-2 border border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="0.00"
                      />
                    </td>
                  </tr>
                  <tr className="bg-indigo-100 font-bold">
                    <td className="px-4 py-3 text-slate-950 border-r border-gray-300">TOTAL REVENUS</td>
                    <td className="px-4 py-3 text-right text-slate-950 border-r border-gray-300">
                      {(currentData.revenus.salaireA + currentData.revenus.autresA).toFixed(2)} {devise}
                    </td>
                    <td className="px-4 py-3 text-right text-slate-950">
                      {(currentData.revenus.salaireB + currentData.revenus.autresB).toFixed(2)} {devise}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Dépenses Fixes */}
            <div className="bg-white border-2 rounded-md border-gray-300 shadow-sm">
              <div className="bg-cyan-700 border-b-2 border-gray-300 px-4 py-3">
                <h3 className="text-xl font-bold text-white-800">DÉPENSES FIXES</h3>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b-2 border-gray-300">
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 border-r border-gray-300">Catégorie</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">Montant</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(currentData.depensesFixes).map((key, idx) => (
                    <tr key={key} className="border-b border-gray-300">
                      <td className="px-4 py-3 font-medium text-gray-700 border-r border-gray-300 capitalize">
                        {key === 'electricite' ? 'Électricité' : key}
                      </td>
                      <td className="px-2 py-2">
                        <input
                          type="number"
                          value={currentData.depensesFixes[key] || ''}
                          onChange={(e) => updateField('depensesFixes', key, e.target.value)}
                          className="w-full px-3 py-2 border text-gray-700 border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-pink-500"
                          placeholder="0.00"
                        />
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-cyan-100 font-bold">
                    <td className="px-4 py-3 text-slate-950 border-r border-gray-300">TOTAL DÉPENSES FIXES</td>
                    <td className="px-4 py-3 text-right text-slate-950">
                      {totals.totalDepensesFixes.toFixed(2)} {devise}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>


            {/* Épargne */}
            <div className="bg-white border-2 rounded-md border-gray-300 shadow-sm">
              <div className="bg-lime-700 border-b-2 border-gray-300 px-4 py-3">
                <h3 className="text-xl font-bold text-white-800">ÉPARGNE</h3>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b-2 border-gray-300">
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 border-r border-gray-300">Catégorie</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">Montant</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-300">
                    <td className="px-4 py-3 font-medium text-gray-700 border-r border-gray-300">Vacances</td>
                    <td className="px-2 py-2">
                      <input
                        type="number"
                        value={currentData.epargne.epargneA || ''}
                        onChange={(e) => updateField('epargne', 'epargneA', e.target.value)}
                        className="w-full px-3 py-2 border text-gray-700 border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="0.00"
                      />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="px-4 py-3 font-medium text-gray-700 border-r border-gray-300">Projets Immo</td>
                    <td className="px-2 py-2">
                      <input
                        type="number"
                        value={currentData.epargne.epargneB || ''}
                        onChange={(e) => updateField('epargne', 'epargneB', e.target.value)}
                        className="w-full px-3 py-2 border text-gray-700 border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="0.00"
                      />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="px-4 py-3 font-medium text-gray-700 border-r border-gray-300">Autres</td>
                    <td className="px-2 py-2">
                      <input
                        type="number"
                        value={currentData.epargne.epargneCommune || ''}
                        onChange={(e) => updateField('epargne', 'epargneCommune', e.target.value)}
                        className="w-full px-3 py-2 border text-gray-700 border-gray-300 text-right focus:outline-none focus:ring-2 focus:ring-pink-500"
                        placeholder="0.00"
                      />
                    </td>
                  </tr>
                  <tr className="bg-lime-100 font-bold">
                    <td className="px-4 py-3 text-gray-800 border-r border-gray-300">TOTAL ÉPARGNE</td>
                    <td className="px-4 py-3 text-right text-slate-950">
                      {totals.totalEpargne.toFixed(2)} {devise}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>

          {/* Colonne droite - Récapitulatif */}
          <div className="space-y-6">
            {/* Totaux */}
            <div className="bg-white border-2 rounded-md border-gray-300 shadow-sm">
              <div className="bg-gradient-to-r from-pink-600 to-pink-700 border-b-2 border-gray-300 px-4 py-3">
                <h3 className="text-xl font-bold text-white">RÉCAPITULATIF</h3>
              </div>
              <div className="p-6 space-y-4">
                <div className="pb-4 border-b-2 border-gray-200">
                  <p className="text-sm text-slate-950 mb-1">Total Contributions</p>
                  <p className="text-3xl font-bold text-indigo-700">{totals.totalContributions} {devise}</p>
                </div>
                <div className="pb-4 border-b-2 border-gray-200">
                  <p className="text-sm text-slate-950 mb-1">Total Dépenses</p>
                  <p className="text-3xl font-bold text-cyan-700">{totals.totalDepenses.toFixed(2)} {devise}</p>
                </div>
                <div className="pb-4 border-b-2 border-gray-200">
                  <p className="text-sm text-slate-950 mb-1">Total Épargne</p>
                  <p className="text-3xl font-bold text-lime-700">{totals.totalEpargne.toFixed(2)} {devise}</p>
                </div>
                <div className="pt-2">
                  <p className="text-sm text-slate-950 mb-1">Reste à Dépenser</p>
                  <p className="text-3xl font-bold text-slate-900">
                    {totals.resteADepenser.toFixed(2)} {devise}
                  </p>
                </div>
              </div>
            </div>

            {/* Graphique */}
            <div className="bg-white border-2 rounded-md border-gray-300 shadow-sm">
              <div className="bg-gradient-to-r from-pink-600 to-pink-700 border-b-2 border-gray-300 px-4 py-3">
                <h3 className="text-xl font-bold text-white">RÉPARTITION DU BUDGET</h3>
              </div>
              <div className="p-6">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}\n${(percent * 100).toFixed(1)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => `${value.toFixed(2)} ${devise}`}
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '2px solid #e5e7eb',
                        borderRadius: '4px',
                        padding: '8px'
                      }}
                    />
                    <Legend 
                      verticalAlign="bottom" 
                      height={36}
                      iconType="square"
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Info compte commun */}
            <div className="bg-white border-2 rounded-md border-gray-300 shadow-sm">
              <div className="bg-pink-700 border-b-2 border-gray-300 px-4 py-3">
                <h3 className="text-lg font-bold text-white-800">CONTRIBUTIONS COMPTE COMMUN</h3>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="font-medium text-gray-700">{prenomA}</span>
                  <span className="font-bold text-slate-950">{currentData.compteCommun.contributionA.toFixed(2)} {devise}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="font-medium text-gray-700">{prenomB}</span>
                  <span className="font-bold text-slate-950">{currentData.compteCommun.contributionB.toFixed(2)} {devise}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="font-bold text-gray-800">TOTAL</span>
                  <span className="font-bold text-pink-700 text-xl">
                    {(currentData.compteCommun.contributionA + currentData.compteCommun.contributionB).toFixed(2)} {devise}
                  </span>
                </div>
              </div>
            </div>
          </div>
      </div>
    </div>
    </div>
  );
}