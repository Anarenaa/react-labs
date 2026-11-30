import { useState } from 'react'
import { StopListContext } from './stopListContext.js'

export default function StopListProvider({ children }) {
  const [stopped, setStopped] = useState([])

  function toggle(name) {
    setStopped((current) =>
      current.includes(name)
        ? current.filter((entry) => entry !== name)
        : [...current, name],
    )
  }

  return (
    <StopListContext value={{ stopped, toggle }}>{children}</StopListContext>
  )
}
