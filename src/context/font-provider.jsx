import { createContext, useContext, useEffect, useState } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

const FONT_COOKIE_NAME = 'font'
const FONT_SIZE_COOKIE_NAME = 'font_size'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365

const FontContext = createContext(null)

const FONT_OPTIONS = [
  { value: 'poppins', label: 'Poppins', family: 'Poppins, sans-serif' },
  { value: 'inter', label: 'Inter', family: 'Inter, sans-serif' },
  { value: 'manrope', label: 'Manrope', family: 'Manrope, sans-serif' },
  { value: 'outfit', label: 'Outfit', family: 'Outfit, sans-serif' },
]

const FONT_SIZE_OPTIONS = ['14', '15', '16', '18']

const DEFAULT_FONT = 'poppins'
const DEFAULT_FONT_SIZE = '15'

export function FontProvider({ children }) {
  const [font, _setFont] = useState(() => {
    const savedFont = getCookie(FONT_COOKIE_NAME)
    return FONT_OPTIONS.find((f) => f.value === savedFont) ? savedFont : DEFAULT_FONT
  })

  const [fontSize, _setFontSize] = useState(() => {
    const savedSize = getCookie(FONT_SIZE_COOKIE_NAME)
    return FONT_SIZE_OPTIONS.includes(savedSize) ? savedSize : DEFAULT_FONT_SIZE
  })

  useEffect(() => {
    const root = document.documentElement
    const option = FONT_OPTIONS.find((f) => f.value === font)
    if (option) {
      root.style.setProperty('--font-sans', option.family)
    }
  }, [font])

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`
  }, [fontSize])

  const setFont = (newFont) => {
    setCookie(FONT_COOKIE_NAME, newFont, COOKIE_MAX_AGE)
    _setFont(newFont)
  }

  const setFontSize = (newSize) => {
    setCookie(FONT_SIZE_COOKIE_NAME, newSize, COOKIE_MAX_AGE)
    _setFontSize(newSize)
  }

  const resetFont = () => {
    removeCookie(FONT_COOKIE_NAME)
    removeCookie(FONT_SIZE_COOKIE_NAME)
    _setFont(DEFAULT_FONT)
    _setFontSize(DEFAULT_FONT_SIZE)
    document.documentElement.style.removeProperty('font-size')
  }

  return (
    <FontContext.Provider
      value={{
        font, setFont,
        fontSize, setFontSize,
        resetFont,
        FONT_OPTIONS, DEFAULT_FONT,
        FONT_SIZE_OPTIONS, DEFAULT_FONT_SIZE,
      }}
    >
      {children}
    </FontContext.Provider>
  )
}

export function useFont() {
  const context = useContext(FontContext)
  if (!context) {
    throw new Error('useFont must be used within a FontProvider')
  }
  return context
}
