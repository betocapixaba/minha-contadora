import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { createTransaction } from '../firebase/firestore'

const CATEGORIAS_RECEITA = ['Serviços', 'Vendas', 'Comissão', 'Outros']
const CATEGORIAS_DESPESA = ['Alimentação', 'Mercado', 'Combustível', 'Saúde', 'Moradia', 'Ferramentas', 'Transporte', 'Lazer', 'Outros']

export default function AddManual() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [tipo, setTipo] = useState('despesa')
  const [valor, setValor] = useState('')
  const [categoria, setCategoria] = useState(CATEGORIAS_DESPESA[0])
  const [descricao, setDescricao] = useState('')
  const [origem, setOrigem] = useState('')
  const [saving, setSaving] = useState(false)

  const categorias = tipo === 'receita' ? CATEGORIAS_RECEITA : CATEGORIAS_DESPESA

  function trocarTipo(novoTipo) {
    setTipo(novoTipo)
    setCategoria(novoTipo === 'receita' ? CATEGORIAS_RECEITA[0] : CATEGORIAS_DESPESA[0])
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!valor || Number(valor) <= 0) return
    setSaving(true)
    try {
      await createTransaction(user.uid, {
        tipo,
        valor: Number(valor),
        categoria,
        descricao: descricao || categoria,
        origem: origem || 'Não informado'
      })
      navigate('/')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-md px-5 pb-32 pt-6">
      <h1 className="mb-6 font-display text-xl font-semibold">Novo lançamento</h1>

      <div className="mb-5 grid grid-cols-2 gap-2">
        <button
          onClick={() => trocarTipo('despesa')}
          className={`rounded-2xl py-3 text-sm font-semibold ${
            tipo === 'despesa' ? 'bg-coral-500 text-white' : 'bg-base-800 text-white/50'
          }`}
        >
          Despesa
        </button>
        <button
          onClick={() => trocarTipo('receita')}
          className={`rounded-2xl py-3 text-sm font-semibold ${
            tipo === 'receita' ? 'bg-mint-500 text-white' : 'bg-base-800 text-white/50'
          }`}
        >
          Receita
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="mb-1 block text-xs text-white/40">Valor (USD)</label>
          <input
            type="number"
            step="0.01"
            min="0"
            required
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            placeholder="0.00"
            className="w-full rounded-2xl border border-white/10 bg-base-800 px-4 py-3.5 text-lg outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-white/40">Categoria</label>
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-base-800 px-4 py-3.5 text-sm outline-none focus:border-violet-500"
          >
            {categorias.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs text-white/40">Descrição</label>
          <input
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Ex: Café da tarde"
            className="w-full rounded-2xl border border-white/10 bg-base-800 px-4 py-3.5 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-white/40">
            {tipo === 'receita' ? 'Cliente' : 'Estabelecimento'}
          </label>
          <input
            value={origem}
            onChange={(e) => setOrigem(e.target.value)}
            placeholder="Opcional"
            className="w-full rounded-2xl border border-white/10 bg-base-800 px-4 py-3.5 text-sm outline-none focus:border-violet-500"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-2xl bg-violet-600 py-3.5 text-sm font-semibold shadow-glow disabled:opacity-50 active:scale-95"
        >
          {saving ? 'Salvando...' : 'Salvar lançamento'}
        </button>
      </form>
    </div>
  )
}
