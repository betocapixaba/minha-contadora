import { formatCurrency } from '../utils/formatters'

export default function ConfirmModal({ result, transcript, onConfirm, onCancel, onEdit }) {
  if (!result) return null

  const isReceita = result.tipo === 'receita'
  const lowConfidence = (result.confianca ?? 1) < 0.5

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center">
      <div className="w-full max-w-sm rounded-t-3xl bg-base-800 p-6 shadow-2xl sm:rounded-3xl">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20 sm:hidden" />

        <p className="text-xs uppercase tracking-wide text-white/40">Você disse</p>
        <p className="mb-4 text-sm text-white/70 italic">"{transcript}"</p>

        {lowConfidence ? (
          <div className="rounded-2xl bg-coral-500/10 p-4 text-sm text-coral-400">
            Não tive certeza do que você quis registrar. Pode repetir ou editar manualmente?
          </div>
        ) : (
          <>
            <div className={`mb-4 rounded-2xl p-4 ${isReceita ? 'bg-mint-500/10' : 'bg-coral-500/10'}`}>
              <p className={`text-xs font-semibold uppercase tracking-wide ${isReceita ? 'text-mint-400' : 'text-coral-400'}`}>
                {isReceita ? 'Receita' : 'Despesa'}
              </p>
              <p className="mt-1 text-3xl font-display font-semibold">
                {formatCurrency(result.valor)}
              </p>
              <p className="mt-2 text-sm text-white/70">{result.descricao}</p>
              <div className="mt-3 flex gap-2 text-xs">
                <span className="rounded-full bg-white/10 px-3 py-1">{result.categoria}</span>
                {result.origem && result.origem !== 'Não informado' && (
                  <span className="rounded-full bg-white/10 px-3 py-1">{result.origem}</span>
                )}
              </div>
            </div>
            <p className="mb-5 text-sm text-violet-400">🎙️ "{result.respostaFalada}"</p>
          </>
        )}

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 rounded-2xl border border-white/15 py-3 text-sm font-medium text-white/70 active:scale-95"
          >
            Cancelar
          </button>
          {!lowConfidence && (
            <button
              onClick={onConfirm}
              className="flex-1 rounded-2xl bg-violet-600 py-3 text-sm font-semibold active:scale-95"
            >
              Confirmar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
