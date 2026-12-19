
import React from 'react';
import { Trophy, Users } from 'lucide-react';

interface RankingProps {
  userName: string;
}

export const Ranking: React.FC<RankingProps> = ({ userName }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-fade-in pb-20">
      {/* Ranking Header */}
      <header className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-[4rem] p-12 md:p-16 text-slate-950 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-3 bg-black/10 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-black/5">
              <Trophy className="w-4 h-4" />
              RANKING GLOBAL DE OPERADORES
            </div>
            <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter leading-tight">
              Elite do Treinamento
            </h2>
            <p className="text-black/60 text-lg font-bold max-w-md">
              Sua posição é baseada no XP real acumulado através de questões resolvidas, simulados e progresso no edital.
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-md p-10 rounded-[3rem] border border-white/30 text-center min-w-[240px]">
            <div className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-60">Sua Posição</div>
            <div className="text-7xl font-black tracking-tighter mb-2">—</div>
            <div className="text-xs font-black uppercase tracking-widest bg-slate-950 text-white px-4 py-1.5 rounded-full inline-block truncate max-w-[200px]">
              {userName}
            </div>
          </div>
        </div>
        <div className="absolute -left-10 -top-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      </header>

      {/* Honest Empty State */}
      <div className="bg-white rounded-[3.5rem] shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-10 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
            <Users className="w-6 h-6 text-slate-400" />
            Classificação Geral
          </h3>
        </div>
        <div className="p-16 text-center space-y-4">
          <div className="w-20 h-20 bg-slate-100 rounded-[2rem] flex items-center justify-center text-4xl mx-auto">
            <Trophy className="w-10 h-10 text-slate-400" />
          </div>
          <h4 className="text-2xl font-black text-slate-900 tracking-tight">Classificação em formação</h4>
          <p className="text-slate-500 font-medium max-w-md mx-auto leading-relaxed">
            O ranking global exibe apenas pontuações reais e verificáveis. Resolva questões e finalize simulados para acompanhar sua evolução.
          </p>
        </div>
      </div>
    </div>
  );
};
