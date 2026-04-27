import { RadioGroup as RadioGroupPrimitive } from 'radix-ui'
import { RadioGroup } from '@/components/ui/radio-group'
import { CircleCheck, RotateCcw, Palette, LayoutGrid } from 'lucide-react'
import { IconDir } from '@/assets/custom/icon-dir'
import { IconLayoutCompact } from '@/assets/custom/icon-layout-compact'
import { IconLayoutDefault } from '@/assets/custom/icon-layout-default'
import { IconLayoutFull } from '@/assets/custom/icon-layout-full'
import { IconSidebarFloating } from '@/assets/custom/icon-sidebar-floating'
import { IconSidebarInset } from '@/assets/custom/icon-sidebar-inset'
import { IconSidebarSidebar } from '@/assets/custom/icon-sidebar-sidebar'
import { IconThemeDark } from '@/assets/custom/icon-theme-dark'
import { IconThemeLight } from '@/assets/custom/icon-theme-light'
import { IconThemeSystem } from '@/assets/custom/icon-theme-system'
import { cn } from '@/lib/utils'
import { useDirection } from '@/context/direction-provider'
import { useFont } from '@/context/font-provider'
import { useLayout } from '@/context/layout-provider'
import { useTheme } from '@/context/theme-provider'
import { useThemeConfig } from '@/context/theme-config-provider'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { useSidebar } from '@/components/ui/sidebar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export function ConfigDrawer({ open, onClose }) {
  const { setOpen } = useSidebar()
  const { dir, resetDir } = useDirection()
  const { resetFont } = useFont()
  const { resetTheme } = useTheme()
  const { resetLayout } = useLayout()
  const { resetThemeConfig } = useThemeConfig()

  const handleReset = () => {
    setOpen(true)
    resetDir()
    resetFont()
    resetTheme()
    resetLayout()
    resetThemeConfig()
  }

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side={dir === 'rtl' ? 'left' : 'right'} className='flex flex-col'>
        <SheetHeader className='pb-0 text-start'>
          <SheetTitle>Theme Settings</SheetTitle>
          <SheetDescription id='config-drawer-description'>
            Adjust the appearance and layout to suit your preferences.
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue='theme' className='flex-1 overflow-hidden flex flex-col'>
          <TabsList className='mx-4 w-auto'>
            <TabsTrigger value='theme' className='gap-1.5'>
              <Palette className='size-3.5' />
              Theme
            </TabsTrigger>
            <TabsTrigger value='layout' className='gap-1.5'>
              <LayoutGrid className='size-3.5' />
              Layout
            </TabsTrigger>
          </TabsList>

          <TabsContent value='theme' className='flex-1 overflow-y-auto mt-0'>
            <div className='space-y-6 px-4 py-4'>
              <ThemeConfig />

              <ThemePresetConfig />
              <RadiusConfig />
              <FontConfig />
              <FontSizeConfig />
              <CustomColorsConfig />
            </div>
          </TabsContent>

          <TabsContent value='layout' className='flex-1 overflow-y-auto mt-0'>
            <div className='space-y-6 px-4 py-4'>
              <SidebarConfig />
              <LayoutConfig />
              <DirConfig />
            </div>
          </TabsContent>
        </Tabs>

        <SheetFooter className='gap-2'>
          <Button
            variant='destructive'
            onClick={handleReset}
            aria-label='Reset all settings to default values'
          >
            Reset
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function SectionTitle({ title, showReset = false, onReset, className }) {
  return (
    <div
      className={cn(
        'mb-2 flex items-center gap-2 text-sm font-semibold text-muted-foreground',
        className
      )}
    >
      {title}
      {showReset && onReset && (
        <Button
          size='icon'
          variant='secondary'
          className='size-4 rounded-full'
          onClick={onReset}
        >
          <RotateCcw className='size-3' />
        </Button>
      )}
    </div>
  )
}

function ConfigRadioItem({ item, isTheme = false }) {
  return (
    <RadioGroupPrimitive.Item
      value={item.value}
      className={cn('group outline-none', 'transition duration-200 ease-in')}
      aria-label={`Select ${item.label.toLowerCase()}`}
      aria-describedby={`${item.value}-description`}
    >
      <div
        className={cn(
          'relative rounded-[6px] ring-[1px] ring-border',
          'group-data-[state=checked]:ring-2 group-data-[state=checked]:ring-primary',
          'group-focus-visible:ring-2'
        )}
        role='img'
        aria-hidden='false'
        aria-label={`${item.label} option preview`}
      >
        <CircleCheck
          className={cn(
            'size-6 fill-primary stroke-background',
            'group-data-[state=unchecked]:hidden',
            'absolute top-0 right-0 translate-x-1/2 -translate-y-1/2'
          )}
          aria-hidden='true'
        />
        <item.icon
          className={cn(
            !isTheme &&
            'fill-primary stroke-primary group-data-[state=unchecked]-muted-foreground group-data-[state=unchecked]-muted-foreground'
          )}
          aria-hidden='true'
        />
      </div>
      <div className='mt-1 text-xs' id={`${item.value}-description`} aria-live='polite'>
        {item.label}
      </div>
    </RadioGroupPrimitive.Item>
  )
}

// ============ THEME TAB COMPONENTS ============

function ThemePresetConfig() {
  const { themePreset, setThemePreset, themePresets, DEFAULT_PRESET } = useThemeConfig()

  return (
    <div className='flex flex-col gap-2'>
      <SectionTitle
        title='Theme Preset'
        showReset={themePreset !== DEFAULT_PRESET}
        onReset={() => setThemePreset(DEFAULT_PRESET)}
      />
      <Select value={themePreset} onValueChange={setThemePreset}>
        <SelectTrigger className='w-full'>
          <SelectValue placeholder='Select theme' />
        </SelectTrigger>
        <SelectContent position='popper'>
          {themePresets.map((t) => (
            <SelectItem key={t.id} value={t.id}>
              <div className='flex items-center gap-2'>
                <div className='flex -space-x-0.5'>
                  <span
                    className='inline-block size-3.5 rounded-full border border-background'
                    style={{ background: t.light['--primary'] }}
                  />
                  <span
                    className='inline-block size-3.5 rounded-full border border-background'
                    style={{ background: t.light['--accent'] }}
                  />
                  <span
                    className='inline-block size-3.5 rounded-full border border-background'
                    style={{ background: t.light['--secondary'] }}
                  />
                </div>
                {t.name}
              </div>
            </SelectItem>
          ))}
          <SelectItem value='custom'>
            <div className='flex items-center gap-2'>
              <div className='flex -space-x-0.5'>
                <span className='inline-block size-3.5 rounded-full border border-dashed border-muted-foreground bg-transparent' />
                <span className='inline-block size-3.5 rounded-full border border-dashed border-muted-foreground bg-transparent' />
                <span className='inline-block size-3.5 rounded-full border border-dashed border-muted-foreground bg-transparent' />
              </div>
              Custom
            </div>
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

function RadiusConfig() {
  const { radius, setRadius, RADIUS_OPTIONS, DEFAULT_RADIUS } = useThemeConfig()

  return (
    <div className='flex flex-col gap-2'>
      <SectionTitle
        title='Radius'
        showReset={radius !== DEFAULT_RADIUS}
        onReset={() => setRadius(DEFAULT_RADIUS)}
      />
      <div className='grid grid-cols-4 gap-2'>
        {RADIUS_OPTIONS.map((r) => (
          <button
            key={r}
            onClick={() => setRadius(r)}
            className={cn(
              'flex flex-col items-center gap-1.5 rounded-md border px-3 py-3 text-xs transition-colors',
              radius === r
                ? 'border-primary bg-primary/5 text-primary font-medium'
                : 'border-border bg-background text-muted-foreground hover:border-primary/50'
            )}
          >
            <div
              className='size-6 border-2 border-current rounded-br-none'
              style={{ borderRadius: `${r}rem ${r}rem 0 ${r}rem` }}
            />
            {r}
          </button>
        ))}
      </div>
    </div>
  )
}

function FontConfig() {
  const { font, setFont, FONT_OPTIONS, DEFAULT_FONT } = useFont()

  return (
    <div className='flex flex-col gap-2'>
      <SectionTitle
        title='Font'
        showReset={font !== DEFAULT_FONT}
        onReset={() => setFont(DEFAULT_FONT)}
      />
      <div className='grid grid-cols-4 gap-2'>
        {FONT_OPTIONS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFont(f.value)}
            className={cn(
              'flex flex-col items-center gap-1.5 rounded-md border px-3 py-3 text-xs transition-colors',
              font === f.value
                ? 'border-primary bg-primary/5 text-primary font-medium'
                : 'border-border bg-background text-muted-foreground hover:border-primary/50'
            )}
          >
            <span
              className='text-base font-medium'
              style={{ fontFamily: f.family }}
            >
              Aa
            </span>
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function FontSizeConfig() {
  const { fontSize, setFontSize, FONT_SIZE_OPTIONS, DEFAULT_FONT_SIZE } = useFont()

  return (
    <div className='flex flex-col gap-2'>
      <SectionTitle
        title='Font Size'
        showReset={fontSize !== DEFAULT_FONT_SIZE}
        onReset={() => setFontSize(DEFAULT_FONT_SIZE)}
      />
      <div className='grid grid-cols-4 gap-2'>
        {FONT_SIZE_OPTIONS.map((size) => (
          <button
            key={size}
            onClick={() => setFontSize(size)}
            className={cn(
              'flex flex-col items-center gap-1.5 rounded-md border px-3 py-3 text-xs transition-colors',
              fontSize === size
                ? 'border-primary bg-primary/5 text-primary font-medium'
                : 'border-border bg-background text-muted-foreground hover:border-primary/50'
            )}
          >
            <span className='font-medium' style={{ fontSize: `${size}px` }}>
              Aa
            </span>
            {size}px
          </button>
        ))}
      </div>
    </div>
  )
}

function ColorRow({ label, varName, value, onChange }) {
  return (
    <div className='flex items-center justify-between gap-2'>
      <label className='text-xs text-muted-foreground flex-1 truncate capitalize'>
        {label}
      </label>
      <div className='flex items-center gap-1.5'>
        <div className='relative'>
          <input
            type='color'
            value={oklchToHex(value) || '#000000'}
            onChange={(e) => onChange(varName, hexToOklch(e.target.value))}
            className='absolute inset-0 opacity-0 cursor-pointer size-full'
          />
          <div
            className='size-6 rounded-md border border-border cursor-pointer'
            style={{ background: value || '#000000' }}
          />
        </div>
      </div>
    </div>
  )
}

function CustomColorsConfig() {
  const { themePreset, customColors, updateCustomColor, CUSTOMIZABLE_VARS, COLORLABELS } = useThemeConfig()

  if (themePreset !== 'custom') return null



  return (
    <div className='flex flex-col gap-2'>
      <SectionTitle title='Custom Colors' />
      <div className='rounded-lg border bg-card p-3'>
        <div className='space-y-2.5'>
          {CUSTOMIZABLE_VARS.map((varName) => {
            const cssVar = `--${varName}`
            const currentValue = customColors[cssVar] ||
              getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim()
            return (
              <ColorRow
                key={varName}
                label={COLORLABELS[varName] || varName}
                varName={cssVar}
                value={currentValue}
                onChange={updateCustomColor}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ============ LAYOUT TAB COMPONENTS (unchanged) ============

function ThemeConfig() {
  const { defaultTheme, theme, setTheme } = useTheme()
  return (
    <div className='flex flex-col gap-1.5'>
      <SectionTitle
        title='Theme'
        showReset={theme !== defaultTheme}
        onReset={() => setTheme(defaultTheme)}
      />
      <RadioGroup
        value={theme}
        onValueChange={setTheme}
        className='grid w-full max-w-md grid-cols-3 gap-4'
        aria-label='Select theme preference'
      >
        {[
          { value: 'system', label: 'System', icon: IconThemeSystem },
          { value: 'light', label: 'Light', icon: IconThemeLight },
          { value: 'dark', label: 'Dark', icon: IconThemeDark },
        ].map((item) => (
          <ConfigRadioItem key={item.value} item={item} isTheme />
        ))}
      </RadioGroup>
    </div>
  )
}

function SidebarConfig() {
  const { defaultVariant, variant, setVariant } = useLayout()
  return (
    <div className='flex flex-col gap-1.5'>
      <SectionTitle
        title='Sidebar'
        showReset={defaultVariant !== variant}
        onReset={() => setVariant(defaultVariant)}
      />
      <RadioGroup
        value={variant}
        onValueChange={setVariant}
        className='grid w-full max-w-md grid-cols-3 gap-4'
        aria-label='Select sidebar style'
      >
        {[
          { value: 'inset', label: 'Inset', icon: IconSidebarInset },
          { value: 'floating', label: 'Floating', icon: IconSidebarFloating },
          { value: 'sidebar', label: 'Sidebar', icon: IconSidebarSidebar },
        ].map((item) => (
          <ConfigRadioItem key={item.value} item={item} />
        ))}
      </RadioGroup>
    </div>
  )
}

function LayoutConfig() {
  const { open, setOpen } = useSidebar()
  const { defaultCollapsible, collapsible, setCollapsible } = useLayout()
  const radioState = open ? 'default' : collapsible === 'icon' ? 'icon' : 'offcanvas'

  return (
    <div className='flex flex-col gap-1.5'>
      <SectionTitle
        title='Layout'
        showReset={radioState !== 'default'}
        onReset={() => {
          setOpen(true)
          setCollapsible(defaultCollapsible)
        }}
      />
      <RadioGroup
        value={radioState}
        onValueChange={(v) => {
          if (v === 'default') { setOpen(true); return }
          setOpen(false)
          setCollapsible(v)
        }}
        className='grid w-full max-w-md grid-cols-3 gap-4'
        aria-label='Select layout style'
      >
        {[
          { value: 'default', label: 'Default', icon: IconLayoutDefault },
          { value: 'icon', label: 'Compact', icon: IconLayoutCompact },
          { value: 'offcanvas', label: 'Full layout', icon: IconLayoutFull },
        ].map((item) => (
          <ConfigRadioItem key={item.value} item={item} />
        ))}
      </RadioGroup>
    </div>
  )
}

function DirConfig() {
  const { defaultDir, dir, setDir } = useDirection()
  return (
    <div className='flex flex-col gap-1.5'>
      <SectionTitle
        title='Direction'
        showReset={defaultDir !== dir}
        onReset={() => setDir(defaultDir)}
      />
      <RadioGroup
        value={dir}
        onValueChange={setDir}
        className='grid w-full max-w-md grid-cols-3 gap-4'
        aria-label='Select site direction'
      >
        {[
          {
            value: 'ltr', label: 'Left to Right',
            icon: (props) => <IconDir dir='ltr' {...props} />,
          },
          {
            value: 'rtl', label: 'Right to Left',
            icon: (props) => <IconDir dir='rtl' {...props} />,
          },
        ].map((item) => (
          <ConfigRadioItem key={item.value} item={item} />
        ))}
      </RadioGroup>
    </div>
  )
}

// ============ COLOR CONVERSION HELPERS ============

function oklchToHex(oklchStr) {
  if (!oklchStr || !oklchStr.startsWith('oklch')) return '#808080'
  try {
    const el = document.createElement('div')
    el.style.color = oklchStr
    document.body.appendChild(el)
    const computed = getComputedStyle(el).color
    document.body.removeChild(el)
    const match = computed.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/)
    if (match) {
      const [, r, g, b] = match
      return '#' + [r, g, b].map(x => parseInt(x).toString(16).padStart(2, '0')).join('')
    }
  } catch { }
  return '#808080'
}

function hexToOklch(hex) {
  try {
    const el = document.createElement('div')
    el.style.color = hex
    document.body.appendChild(el)
    const computed = getComputedStyle(el).color
    document.body.removeChild(el)
    const match = computed.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/)
    if (match) {
      const [, r, g, b] = match.map(Number)
      // Simple sRGB to oklch approximation — store as hex-based oklch
      return hex
    }
  } catch { }
  return hex
}
