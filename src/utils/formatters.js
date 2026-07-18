export function formatCurrency(value, currency = 'USD') {
  const num = Number(value) || 0
  return num.toLocaleString('pt-BR', { style: 'currency', currency })
}

export function formatDateShort(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}

export function isSameMonth(dateStr, ref = new Date()) {
  if (!dateStr) return false
  const d = new Date(dateStr + 'T00:00:00')
  return d.getMonth() === ref.getMonth() && d.getFullYear() === ref.getFullYear()
}

export function groupByPeriod(transactions) {
  const now = new Date()
  const startOfWeek = new Date(now)
  startOfWeek.setDate(now.getDate() - now.getDay())
  startOfWeek.setHours(0, 0, 0, 0)

  const groups = { Hoje: [], 'Essa semana': [], 'Esse mês': [], Anteriores: [] }
  const todayStr = now.toISOString().slice(0, 10)

  for (const t of transactions) {
    const d = new Date(t.data + 'T00:00:00')
    if (t.data === todayStr) {
      groups['Hoje'].push(t)
    } else if (d >= startOfWeek) {
      groups['Essa semana'].push(t)
    } else if (isSameMonth(t.data, now)) {
      groups['Esse mês'].push(t)
    } else {
      groups['Anteriores'].push(t)
    }
  }
  return groups
}
