import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'
import { themePresets, CUSTOMIZABLE_VARS, COLORLABELS } from '@/lib/theme-presets'
import { useTheme } from '@/context/theme-provider'

const PRESET_COOKIE = 'theme_preset'
const RADIUS_COOKIE = 'theme_radius'
const CUSTOM_COLORS_COOKIE = 'theme_custom_colors'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365

const DEFAULT_PRESET = 'theme-0'
const DEFAULT_RADIUS = '0.6'
const RADIUS_OPTIONS = ['0', '0.3', '0.6', '1.0']

const ThemeConfigContext = createContext(null)

export function ThemeConfigProvider({ children }) {
  const { resolvedTheme } = useTheme()

  const [themePreset, _setThemePreset] = useState(
    () => getCookie(PRESET_COOKIE) || DEFAULT_PRESET
  )
  const [radius, _setRadius] = useState(
    () => getCookie(RADIUS_COOKIE) || DEFAULT_RADIUS
  )
  const [customColors, _setCustomColors] = useState(() => {
    try {
      const saved = getCookie(CUSTOM_COLORS_COOKIE)
      return saved ? JSON.parse(decodeURIComponent(saved)) : {}
    } catch { return {} }
  })

  // Apply theme variables to document root
  const applyTheme = useCallback(() => {
    const root = document.documentElement

    if (themePreset === 'custom') {
      // Apply custom colors
      Object.entries(customColors).forEach(([key, value]) => {
        if (value) root.style.setProperty(key, value)
      })
    } else {
      // Find preset and apply
      const preset = themePresets.find(t => t.id === themePreset)
      if (preset) {
        const mode = resolvedTheme === 'dark' ? 'dark' : 'light'
        const vars = preset[mode]
        Object.entries(vars).forEach(([key, value]) => {
          root.style.setProperty(key, value)
        })
      }
    }

    // Always apply radius
    root.style.setProperty('--radius', `${radius}rem`)
  }, [themePreset, radius, customColors, resolvedTheme])

  useEffect(() => {
    applyTheme()
  }, [applyTheme])

  const setThemePreset = (id) => {
    _setThemePreset(id)
    setCookie(PRESET_COOKIE, id, COOKIE_MAX_AGE)

    // Clear inline styles before applying new theme
    const root = document.documentElement
    const allVars = Object.keys(themePresets[0]?.light || {})
    allVars.forEach(v => root.style.removeProperty(v))
  }

  const setRadius = (r) => {
    _setRadius(r)
    setCookie(RADIUS_COOKIE, r, COOKIE_MAX_AGE)
  }

  const setCustomColors = (colors) => {
    _setCustomColors(colors)
    setCookie(CUSTOM_COLORS_COOKIE, encodeURIComponent(JSON.stringify(colors)), COOKIE_MAX_AGE)
  }

  const updateCustomColor = (varName, value) => {
    const updated = { ...customColors, [varName]: value }
    setCustomColors(updated)
  }

  const resetThemeConfig = () => {
    // Clear inline styles
    const root = document.documentElement
    const allVars = Object.keys(themePresets[0]?.light || {})
    allVars.forEach(v => root.style.removeProperty(v))
    root.style.removeProperty('--radius')

    _setThemePreset(DEFAULT_PRESET)
    _setRadius(DEFAULT_RADIUS)
    _setCustomColors({})
    removeCookie(PRESET_COOKIE)
    removeCookie(RADIUS_COOKIE)
    removeCookie(CUSTOM_COLORS_COOKIE)
  }

  return (
    <ThemeConfigContext.Provider value={{
      themePreset, setThemePreset,
      radius, setRadius,
      customColors, setCustomColors, updateCustomColor,
      resetThemeConfig,
      themePresets,
      CUSTOMIZABLE_VARS,
      COLORLABELS,
      RADIUS_OPTIONS,
      DEFAULT_PRESET,
      DEFAULT_RADIUS,
    }}>
      {children}
    </ThemeConfigContext.Provider>
  )
}

export function useThemeConfig() {
  const context = useContext(ThemeConfigContext)
  if (!context) throw new Error('useThemeConfig must be used within ThemeConfigProvider')
  return context
}
