import { formatCurrency, formatDateShort } from '../utils/formatters'

export default function TransactionList({ transactions, onDelete }) {
  if (!transactions.length) {
    return (
      <div className="rounded-2xl border border-dashed border-white/10 py-10 text-center text-sm text-white/40">
        Nenhum lançamento por aqui ainda.
      </div>
    )
  }

  return (
    <ul className="divide-y divide-white/5">
      {transactions.map((t) => {
        const isReceita = t.tipo === 'receita'
        return (
          <li key={t.id} className="flex items-center gap-3 py-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${
                isReceita ? 'bg-mint-500/15 text-mint-400' : 'bg-coral-500/15 text-coral-400'
              }`}
            >
              {isReceita ? '↑' : '↓'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{t.descricao}</p>
              <p className="truncate text-xs text-white/40">
                {t.categoria} · {formatDateShort(t.data)}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`text-sm font-semibold ${isReceita ? 'text-mint-400' : 'text-coral-400'}`}>
                {isReceita ? '+' : '-'}
                {formatCurrency(t.valor)}
              </span>
              {onDelete && (
                <button
                  onClick={() => onDelete(t.id)}
                  className="text-[11px] text-white/30 hover:text-coral-400"
                >
                  excluir
                </button>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
