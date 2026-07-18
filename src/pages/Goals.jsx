import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { listenGoals, createGoal, deleteGoal, addAporte } from '../firebase/goals'
import GoalCard from '../components/GoalCard'

export default function Goals() {
  const { user } = useAuth()
  const [goals, setGoals] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [titulo, setTitulo] = useState('')
  const [valorAlvo, setValorAlvo] = useState('')
  const [dataAlvo, setDataAlvo] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!user) return
    return listenGoals(user.uid, setGoals)
  }, [user])

  async function handleCreate(e) {
    e.preventDefault()
    if (!titulo || !valorAlvo || Number(valorAlvo) <= 0) return
    setSaving(true)
    try {
      await createGoal(user.uid, {
        titulo,
        valorAlvo: Number(valorAlvo),
        dataAlvo: dataAlvo || null
      })
      setTitulo('')
      setValorAlvo('')
      setDataAlvo('')
      setShowForm(false)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-md px-5 pb-32 pt-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-xl font-semibold">Metas</h1>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="rounded-full bg-violet-600 px-4 py-2 text-xs font-semibold"
        >
          {showForm ? 'Cancelar' : '+ Nova meta'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="mb-6 space-y-3 rounded-2xl border border-white/10 bg-base-800 p-4">
          <div>
            <label className="mb-1 block text-xs text-white/40">Nome da meta</label>
            <input
              required
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ex: Reforma da cozinha do café"
              className="w-full rounded-xl border border-white/10 bg-base-900 px-3 py-2.5 text-sm outline-none focus:border-violet-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-white/40">Valor alvo (USD)</label>
            <input
              required
              type="number"
              step="0.01"
              min="0"
              value={valorAlvo}
              onChange={(e) => setValorAlvo(e.target.value)}
              placeholder="0.00"
              className="w-full rounded-xl border border-white/10 bg-base-900 px-3 py-2.5 text-sm outline-none focus:border-violet-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-white/40">Data alvo (opcional)</label>
            <input
              type="date"
              value={dataAlvo}
              onChange={(e) => setDataAlvo(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-base-900 px-3 py-2.5 text-sm outline-none focus:border-violet-500"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-xl bg-violet-600 py-3 text-sm font-semibold disabled:opacity-50"
          >
            {saving ? 'Criando...' : 'Criar meta'}
          </button>
        </form>
      )}

      <div className="space-y-3">
        {goals.map((g) => (
          <GoalCard
            key={g.id}
            goal={g}
            onAporte={(id, valor, atual) => addAporte(user.uid, id, valor, atual)}
            onDelete={(id) => deleteGoal(user.uid, id)}
          />
        ))}
      </div>

      {goals.length === 0 && !showForm && (
        <div className="rounded-2xl border border-dashed border-white/10 py-10 text-center text-sm text-white/40">
          Nenhuma meta ainda. Que tal criar a primeira?
        </div>
      )}
    </div>
  )
}
