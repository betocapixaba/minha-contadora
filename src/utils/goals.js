/**
 * Calcula o percentual de progresso de uma meta (0-100, sem estourar 100).
 */
export function goalProgress(goal) {
  if (!goal.valorAlvo) return 0
  return Math.min(100, Math.round((goal.valorAtual / goal.valorAlvo) * 100))
}

/**
 * Estima quantos meses faltam para concluir a meta, com base na média
 * mensal de aportes já feitos. Retorna null se não houver dados suficientes.
 */
export function estimateMonthsToComplete(goal) {
  const restante = goal.valorAlvo - goal.valorAtual
  if (restante <= 0) return 0
  if (!goal.aportes || goal.aportes.length === 0) return null

  const datas = goal.aportes.map((a) => new Date(a.data + 'T00:00:00'))
  const primeira = new Date(Math.min(...datas))
  const hoje = new Date()
  const mesesDecorridos = Math.max(
    1,
    (hoje.getFullYear() - primeira.getFullYear()) * 12 + (hoje.getMonth() - primeira.getMonth()) + 1
  )
  const totalAportado = goal.aportes.reduce((sum, a) => sum + a.valor, 0)
  const mediaMensal = totalAportado / mesesDecorridos

  if (mediaMensal <= 0) return null
  return Math.ceil(restante / mediaMensal)
}

export function formatMonthsLabel(months) {
  if (months === null) return 'Registre aportes para ver a previsão'
  if (months === 0) return 'Meta concluída! 🎉'
  if (months === 1) return 'previsão: 1 mês'
  return `previsão: ${months} meses`
}
