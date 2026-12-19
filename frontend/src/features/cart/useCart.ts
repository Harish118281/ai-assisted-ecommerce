import { useState } from 'react'

type Row = { id: string; quantity: number }
const key = 'orbit.cart'

function readCart(): Row[] {
  const data: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
  if (
    !Array.isArray(data) ||
    !data.every(
      (row) =>
        row &&
        typeof row.id === 'string' &&
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.id) &&
        Number.isSafeInteger(row.quantity) &&
        row.quantity > 0,
    ) ||
    new Set(data.map((row) => row.id)).size !== data.length
  )
    throw Error('Invalid saved cart')
  return data
}

export function useCart() {
  const [rows, setRows] = useState<Row[] | null>(() => {
    try {
      return readCart()
    } catch {
      return null
    }
  })
  const [failedId, setFailedId] = useState<string>()
  function add(id: string) {
    try {
      const next = readCart()
      const row = next.find((r) => r.id === id)
      if (row) row.quantity++
      else next.push({ id, quantity: 1 })
      if (
        !Number.isSafeInteger(next.reduce((total, r) => total + r.quantity, 0))
      )
        throw Error('Cart limit reached')
      localStorage.setItem(key, JSON.stringify(next))
      setRows(next)
      setFailedId(undefined)
    } catch {
      setFailedId(id)
    }
  }
  const count = rows?.reduce((sum, row) => sum + row.quantity, 0) ?? 0
  return {
    add,
    failedId,
    available: rows !== null,
    count,
    quantity: (id: string) => rows?.find((row) => row.id === id)?.quantity ?? 0,
  }
}
export type Cart = ReturnType<typeof useCart>
