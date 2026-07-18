import { useState } from 'react'
import { formatCurrency } from '../utils/formatters'
import { goalProgress, estimateMonthsToComplete, formatMonthsLabel } from '../utils/goals'

export default function GoalCard({ goal, onAporte, onDelete }) {
  const [showAporte, setShowAporte] = useState(false)
  const [valor, setValor] = useState('')

  const progresso = goalProgress(goal)
  const meses = estimateMonthsToComplete(goal)
  const concluida = progresso >= 100

  function handleAporte(e) {
    e.preventDefault()
    if (!valor || Number(valor) <= 0) return
    onAporte(goal.id, Number(valor), goal.valorAtual)
    setValor('')
    setShowAporte(false)
  }

  return (
    <div className="rounded-2xl border border-white/5 bg-base-800 p-4">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <p className="font-medium">{goal.titulo}</p>
          {goal.dataAlvo && (
            <p className="text-xs text-white/40">até {new Date(goal.dataAlvo + 'T00:00:00').toLocaleDateString('pt-BR')}</p>
          )}
        </div>
        <button onClick={() => onDelete(goal.id)} className="text-xs text-white/30 hover:text-coral-400">
          excluir
        </button>
      </div>

      <div className="mb-2 flex items-baseline justify-between text-sm">
        <span className="font-semibold text-violet-400">{formatCurrency(goal.valorAtual)}</span>
        <span className="text-white/40">de {formatCurrency(goal.valorAlvo)}</span>
      </div>

      <div className="mb-1 h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full transition-all ${concluida ? 'bg-mint-500' : 'bg-violet-500'}`}
          style={{ width: `${progresso}%` }}
        />
      </div>
      <div className="mb-3 flex justify-between text-[11px] text-white/40">
        <span>{progresso}%</span>
        <span>{formatMonthsLabel(meses)}</span>
      </div>

      {showAporte ? (
        <form onSubmit={handleAporte} className="flex gap-2">
          <input
            autoFocus
            type="number"
            step="0.01"
            min="0"
            placeholder="Valor do aporte"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            className="flex-1 rounded-xl border border-white/10 bg-base-900 px-3 py-2 text-sm outline-none focus:border-violet-500"
          />
          <button type="submit" className="rounded-xl bg-violet-600 px-4 text-sm font-semibold">
            OK
          </button>
        </form>
      ) : (
        !concluida && (
          <button
            onClick={() => setShowAporte(true)}
            className="w-full rounded-xl border border-violet-500/40 py-2 text-sm font-medium text-violet-400"
          >
            + Adicionar aporte
          </button>
        )
      )}
    </div>
  )
}
