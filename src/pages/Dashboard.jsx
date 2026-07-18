import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { listenTransactions, createTransaction, deleteTransaction } from '../firebase/firestore'
import { useSpeechRecognition } from '../hooks/useSpeechRecognition'
import { interpretVoiceCommand } from '../services/geminiService'
import VoiceButton from '../components/VoiceButton'
import ConfirmModal from '../components/ConfirmModal'
import TransactionList from '../components/TransactionList'
import { formatCurrency, isSameMonth } from '../utils/formatters'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const [transactions, setTransactions] = useState([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [pendingResult, setPendingResult] = useState(null)
  const [voiceError, setVoiceError] = useState('')

  const { isListening, transcript, error, isSupported, start, stop } = useSpeechRecognition()

  useEffect(() => {
    if (!user) return
    const unsub = listenTransactions(user.uid, setTransactions)
    return unsub
  }, [user])

  // Quando a escuta termina e há transcrição, envia para a IA interpretar
  useEffect(() => {
    if (!isListening && transcript && !isProcessing && !pendingResult) {
      void processTranscript(transcript)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isListening])

  async function processTranscript(text) {
    setIsProcessing(true)
    setVoiceError('')
    try {
      const result = await interpretVoiceCommand(text)
      setPendingResult(result)
    } catch (e) {
      setVoiceError(e.message || 'Não consegui entender. Tente novamente.')
    } finally {
      setIsProcessing(false)
    }
  }

  async function handleConfirm() {
    if (!pendingResult || !user) return
    await createTransaction(user.uid, {
      tipo: pendingResult.tipo,
      valor: pendingResult.valor,
      categoria: pendingResult.categoria,
      descricao: pendingResult.descricao,
      origem: pendingResult.origem
    })
    setPendingResult(null)
  }

  const { saldo, receitasMes, despesasMes } = useMemo(() => {
    let saldo = 0
    let receitasMes = 0
    let despesasMes = 0
    for (const t of transactions) {
      const v = Number(t.valor) || 0
      if (t.tipo === 'receita') {
        saldo += v
        if (isSameMonth(t.data)) receitasMes += v
      } else {
        saldo -= v
        if (isSameMonth(t.data)) despesasMes += v
      }
    }
    return { saldo, receitasMes, despesasMes }
  }, [transactions])

  const resultadoMes = receitasMes - despesasMes

  return (
    <div className="mx-auto max-w-md px-5 pb-32 pt-6">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs text-white/40">Olá,</p>
          <p className="font-display text-lg font-semibold">{user?.email?.split('@')[0]}</p>
        </div>
        <button
          onClick={logout}
          className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/50"
        >
          Sair
        </button>
      </header>

      <section className="mb-6 rounded-3xl bg-gradient-to-br from-violet-700/40 to-base-800 p-6">
        <p className="text-xs uppercase tracking-wide text-white/50">Saldo atual</p>
        <p className="mt-1 font-display text-4xl font-semibold">{formatCurrency(saldo)}</p>

        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[11px] text-white/40">Receitas</p>
            <p className="text-sm font-semibold text-mint-400">{formatCurrency(receitasMes)}</p>
          </div>
          <div>
            <p className="text-[11px] text-white/40">Despesas</p>
            <p className="text-sm font-semibold text-coral-400">{formatCurrency(despesasMes)}</p>
          </div>
          <div>
            <p className="text-[11px] text-white/40">Resultado</p>
            <p className={`text-sm font-semibold ${resultadoMes >= 0 ? 'text-mint-400' : 'text-coral-400'}`}>
              {formatCurrency(resultadoMes)}
            </p>
          </div>
        </div>
      </section>

      <section className="mb-8 flex flex-col items-center rounded-3xl border border-white/5 bg-base-900 py-8">
        {isSupported ? (
          <VoiceButton
            isListening={isListening}
            isProcessing={isProcessing}
            onClick={isListening ? stop : start}
          />
        ) : (
          <p className="max-w-xs text-center text-sm text-white/50">
            Seu navegador não suporta reconhecimento de voz. Use o Chrome no Android ou Safari no iOS.
          </p>
        )}
        {isListening && transcript && (
          <p className="mt-4 max-w-xs text-center text-sm text-white/60 italic">"{transcript}"</p>
        )}
        {(voiceError || error) && (
          <p className="mt-3 max-w-xs text-center text-sm text-coral-400">
            {voiceError || 'Não consegui te ouvir. Tente novamente.'}
          </p>
        )}
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-base font-semibold">Últimas movimentações</h2>
        </div>
        <TransactionList
          transactions={transactions.slice(0, 6)}
          onDelete={(id) => deleteTransaction(user.uid, id)}
        />
      </section>

      <ConfirmModal
        result={pendingResult}
        transcript={transcript}
        onConfirm={handleConfirm}
        onCancel={() => setPendingResult(null)}
      />
    </div>
  )
}
