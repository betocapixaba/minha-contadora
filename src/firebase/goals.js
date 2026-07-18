import {
  collection,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  query,
  orderBy,
  onSnapshot,
  arrayUnion,
  serverTimestamp
} from 'firebase/firestore'
import { db } from './config'

const goalsCollection = (uid) => collection(db, 'users', uid, 'goals')

/**
 * Cria uma meta financeira.
 * @param {string} uid
 * @param {{titulo: string, valorAlvo: number, dataAlvo: string|null}} data
 */
export async function createGoal(uid, data) {
  return addDoc(goalsCollection(uid), {
    ...data,
    valorAtual: 0,
    aportes: [],
    createdAt: serverTimestamp()
  })
}

export async function deleteGoal(uid, id) {
  return deleteDoc(doc(db, 'users', uid, 'goals', id))
}

/**
 * Registra um aporte (depósito) em uma meta, atualizando o progresso.
 * @param {string} uid
 * @param {string} goalId
 * @param {number} valor
 * @param {number} valorAtualAnterior
 */
export async function addAporte(uid, goalId, valor, valorAtualAnterior) {
  const ref = doc(db, 'users', uid, 'goals', goalId)
  return updateDoc(ref, {
    valorAtual: valorAtualAnterior + valor,
    aportes: arrayUnion({ valor, data: new Date().toISOString().slice(0, 10) })
  })
}

export function listenGoals(uid, callback) {
  const q = query(goalsCollection(uid), orderBy('createdAt', 'desc'))
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  })
}
