import { useEffect, useState } from 'react'
import { readStorage, writeStorage } from '../utils/storage'

function useLocalStorageState(key, fallbackValue) {
  const [value, setValue] = useState(() => readStorage(key, fallbackValue))

  useEffect(() => {
    writeStorage(key, value)
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorageState
