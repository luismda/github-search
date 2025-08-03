import { useRef, useState } from 'react'
import type { TextInput } from 'react-native'

interface UseFormModelProps {
  onSubmit: (value: string) => void
}

export function useFormModel({ onSubmit }: UseFormModelProps) {
  const textInputRef = useRef<TextInput>(null)

  const [value, setValue] = useState('')

  function handleSubmit() {
    if (value.trim().length === 0) {
      return
    }

    onSubmit(value)
    textInputRef.current?.blur()
  }

  return {
    value,
    setValue,
    handleSubmit,
    textInputRef,
  }
}
