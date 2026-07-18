import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, logout } = useAuth()

  return (
    <div className="mx-auto max-w-md px-5 pb-32 pt-6">
      <h1 className="mb-6 font-display text-xl font-semibold">Perfil</h1>

      <div className="mb-6 flex items-center gap-4 rounded-2xl bg-base-800 p-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 text-lg font-semibold">
          {user?.email?.[0]?.toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-medium">{user?.email}</p>
          <p className="text-xs text-white/40">Conta gratuita</p>
        </div>
      </div>

      <div className="mb-6 rounded-2xl border border-dashed border-white/10 p-4 text-sm text-white/50">
        Em breve: clientes, serviços, contas a receber, contas recorrentes,
        scanner de recibos e relatórios em PDF/Excel.
      </div>

      <button
        onClick={logout}
        className="w-full rounded-2xl border border-coral-500/40 py-3.5 text-sm font-semibold text-coral-400"
      >
        Sair da conta
      </button>
    </div>
  )
}
