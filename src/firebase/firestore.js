import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp
} from 'firebase/firestore'
import { db } from './config'

const txCollection = (uid) => collection(db, 'users', uid, 'transactions')

/**
 * Cria uma transação (receita ou despesa) para o usuário.
 * @param {string} uid
 * @param {{tipo: 'receita'|'despesa', valor: number, categoria: string, descricao: string, origem: string}} data
 */
export async function createTransaction(uid, data) {
  return addDoc(txCollection(uid), {
    ...data,
    data: new Date().toISOString().slice(0, 10),
    createdAt: serverTimestamp()
  })
}

export async function deleteTransaction(uid, id) {
  return deleteDoc(doc(db, 'users', uid, 'transactions', id))
}

export async function updateTransaction(uid, id, data) {
  return updateDoc(doc(db, 'users', uid, 'transactions', id), data)
}

/**
 * Escuta em tempo real todas as transações do usuário, mais recentes primeiro.
 * Retorna a função de unsubscribe.
 */
export function listenTransactions(uid, callback) {
  const q = query(txCollection(uid), orderBy('createdAt', 'desc'))
  return onSnapshot(q, (snap) => {
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    callback(items)
  })
}
