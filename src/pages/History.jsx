import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { listenTransactions, deleteTransaction } from '../firebase/firestore'
import TransactionList from '../components/TransactionList'
import { groupByPeriod } from '../utils/formatters'

const CATEGORIAS = ['Todas', 'Alimentação', 'Mercado', 'Combustível', 'Saúde', 'Moradia', 'Ferramentas', 'Transporte', 'Lazer', 'Serviços', 'Vendas', 'Comissão', 'Outros']

export default function History() {
  const { user } = useAuth()
  const [transactions, setTransactions] = useState([])
  const [search, setSearch] = useState('')
  const [categoria, setCategoria] = useState('Todas')

  useEffect(() => {
    if (!user) return
    return listenTransactions(user.uid, setTransactions)
  }, [user])

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const matchSearch = t.descricao?.toLowerCase().includes(search.toLowerCase())
      const matchCategoria = categoria === 'Todas' || t.categoria === categoria
      return matchSearch && matchCategoria
    })
  }, [transactions, search, categoria])

  const grouped = useMemo(() => groupByPeriod(filtered), [filtered])

  return (
    <div className="mx-auto max-w-md px-5 pb-32 pt-6">
      <h1 className="mb-4 font-display text-xl font-semibold">Histórico</h1>

      <input
        placeholder="Buscar lançamento..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-3 w-full rounded-2xl border border-white/10 bg-base-800 px-4 py-3 text-sm outline-none focus:border-violet-500"
      />

      <div className="mb-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        {CATEGORIAS.map((c) => (
          <button
            key={c}
            onClick={() => setCategoria(c)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium ${
              categoria === c ? 'bg-violet-600 text-white' : 'bg-base-800 text-white/50'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {Object.entries(grouped).map(([label, items]) =>
        items.length ? (
          <div key={label} className="mb-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-white/40">{label}</p>
            <TransactionList transactions={items} onDelete={(id) => deleteTransaction(user.uid, id)} />
          </div>
        ) : null
      )}

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-white/40">Nenhum lançamento encontrado.</p>
      )}
    </div>
  )
}
