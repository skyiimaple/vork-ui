<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, useAttrs, watch } from 'vue'
import VIcon from '../icons/VIcon.vue'

defineOptions({ inheritAttrs: false })

export type DatePickerMode = 'date' | 'datetime'
type PanelView = 'days' | 'months' | 'years'

interface ParsedDateTime {
  year: number
  month: number // 0-indexed (0..11)
  day: number // 1..31
  hour: number // 0..23
  minute: number // 0..59
}

interface DayCell {
  key: string
  year: number
  month: number
  day: number
  outside: boolean
  isToday: boolean
  isSelected: boolean
  disabled: boolean
}

export interface VDatePickerProps {
  modelValue?: string | null
  mode?: DatePickerMode
  placeholder?: string
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  readonly?: boolean
  clearable?: boolean
  invalid?: boolean
  min?: string
  max?: string
  id?: string
  name?: string
}

const props = withDefaults(defineProps<VDatePickerProps>(), {
  modelValue: '',
  mode: 'date',
  size: 'md',
  disabled: false,
  readonly: false,
  clearable: true,
  invalid: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
  clear: []
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}>()

const WEEKDAYS = ['一', '二', '三', '四', '五', '六', '日'] as const
const MONTHS = [
  '1月',
  '2月',
  '3月',
  '4月',
  '5月',
  '6月',
  '7月',
  '8月',
  '9月',
  '10月',
  '11月',
  '12月',
] as const
const PANEL_WIDTH = 288
const PANEL_ESTIMATED_HEIGHT_DATE = 336
const PANEL_ESTIMATED_HEIGHT_DATETIME = 392
const VIEWPORT_GAP = 8

const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLButtonElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const open = ref(false)
const view = ref<PanelView>('days')
const panelStyle = ref<Record<string, string>>({})
const openAbove = ref(false)
const rafId = ref<number | null>(null)

const now = new Date()
const viewYear = ref(now.getFullYear())
const viewMonth = ref(now.getMonth())
const draftHour = ref(0)
const draftMinute = ref(0)
const activeTimeColumn = ref<'hour' | 'minute' | null>(null)

const attrs = useAttrs()
const rootAttrs = computed(() => ({
  class: attrs.class,
  style: attrs.style,
}))
const triggerAttrs = computed(() => {
  const rest: Record<string, unknown> = {}
  for (const [key, val] of Object.entries(attrs)) {
    if (key !== 'class' && key !== 'style') {
      rest[key] = val
    }
  }
  return rest
})

function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

function parseDateValue(raw?: string | null): ParsedDateTime | null {
  if (!raw) return null
  const trimmed = raw.trim()
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?$/.exec(trimmed)
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2]) - 1
  const day = Number(match[3])
  const hour = match[4] !== undefined ? Number(match[4]) : 0
  const minute = match[5] !== undefined ? Number(match[5]) : 0
  if (month < 0 || month > 11) return null
  if (day < 1 || day > daysInMonth(year, month)) return null
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null
  return { year, month, day, hour, minute }
}

function formatDateKey(year: number, month: number, day: number): string {
  return `${year}-${pad2(month + 1)}-${pad2(day)}`
}

function formatValue(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
): string {
  const datePart = formatDateKey(year, month, day)
  if (props.mode === 'datetime') {
    return `${datePart}T${pad2(hour)}:${pad2(minute)}`
  }
  return datePart
}

const parsedValue = computed(() => parseDateValue(props.modelValue))
const parsedMin = computed(() => parseDateValue(props.min))
const parsedMax = computed(() => parseDateValue(props.max))

const effectivePlaceholder = computed(
  () => props.placeholder ?? (props.mode === 'datetime' ? '选择日期时间' : '选择日期'),
)

const displayText = computed(() => {
  const val = parsedValue.value
  if (!val) return ''
  const datePart = formatDateKey(val.year, val.month, val.day)
  return props.mode === 'datetime' ? `${datePart} ${pad2(val.hour)}:${pad2(val.minute)}` : datePart
})

const hasValue = computed(() => Boolean(props.modelValue && String(props.modelValue).trim()))

const triggerIcon = computed(() => (props.mode === 'datetime' ? 'calendar-clock' : 'calendar'))

function compareDateOnly(
  a: { year: number; month: number; day: number },
  b: { year: number; month: number; day: number },
): number {
  if (a.year !== b.year) return a.year - b.year
  if (a.month !== b.month) return a.month - b.month
  return a.day - b.day
}

function isDayDisabled(year: number, month: number, day: number): boolean {
  const target = { year, month, day }
  if (parsedMin.value && compareDateOnly(target, parsedMin.value) < 0) return true
  if (parsedMax.value && compareDateOnly(target, parsedMax.value) > 0) return true
  return false
}

function isMonthDisabled(year: number, month: number): boolean {
  const lastDay = daysInMonth(year, month)
  if (parsedMin.value && compareDateOnly({ year, month, day: lastDay }, parsedMin.value) < 0) {
    return true
  }
  if (parsedMax.value && compareDateOnly({ year, month, day: 1 }, parsedMax.value) > 0) {
    return true
  }
  return false
}

function isYearDisabled(year: number): boolean {
  if (parsedMin.value && year < parsedMin.value.year) return true
  if (parsedMax.value && year > parsedMax.value.year) return true
  return false
}

const todayInfo = computed(() => {
  const d = new Date()
  return {
    year: d.getFullYear(),
    month: d.getMonth(),
    day: d.getDate(),
    hour: d.getHours(),
    minute: d.getMinutes(),
  }
})

const isTodayDisabled = computed(() => {
  const t = todayInfo.value
  return isDayDisabled(t.year, t.month, t.day)
})

const decadeStart = computed(() => Math.floor(viewYear.value / 10) * 10)

const yearCells = computed(() => {
  const start = decadeStart.value - 1
  return Array.from({ length: 12 }, (_, idx) => {
    const year = start + idx
    return {
      year,
      outside: idx === 0 || idx === 11,
      isCurrent: year === todayInfo.value.year,
      isSelected: parsedValue.value?.year === year,
      disabled: isYearDisabled(year),
    }
  })
})

const monthCells = computed(() =>
  MONTHS.map((label, month) => ({
    month,
    label,
    isCurrent: viewYear.value === todayInfo.value.year && month === todayInfo.value.month,
    isSelected: parsedValue.value?.year === viewYear.value && parsedValue.value?.month === month,
    disabled: isMonthDisabled(viewYear.value, month),
  })),
)

const dayCells = computed<DayCell[]>(() => {
  const year = viewYear.value
  const month = viewMonth.value
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7 // Monday = 0
  const currentTotal = daysInMonth(year, month)
  const prevYear = month === 0 ? year - 1 : year
  const prevMonth = month === 0 ? 11 : month - 1
  const prevTotal = daysInMonth(prevYear, prevMonth)
  const nextYear = month === 11 ? year + 1 : year
  const nextMonth = month === 11 ? 0 : month + 1

  const selected = parsedValue.value
  const today = todayInfo.value
  const cells: DayCell[] = []

  for (let i = firstWeekday - 1; i >= 0; i--) {
    const day = prevTotal - i
    cells.push({
      key: formatDateKey(prevYear, prevMonth, day),
      year: prevYear,
      month: prevMonth,
      day,
      outside: true,
      isToday: prevYear === today.year && prevMonth === today.month && day === today.day,
      isSelected: Boolean(
        selected &&
        selected.year === prevYear &&
        selected.month === prevMonth &&
        selected.day === day,
      ),
      disabled: isDayDisabled(prevYear, prevMonth, day),
    })
  }

  for (let day = 1; day <= currentTotal; day++) {
    cells.push({
      key: formatDateKey(year, month, day),
      year,
      month,
      day,
      outside: false,
      isToday: year === today.year && month === today.month && day === today.day,
      isSelected: Boolean(
        selected && selected.year === year && selected.month === month && selected.day === day,
      ),
      disabled: isDayDisabled(year, month, day),
    })
  }

  let nextDay = 1
  while (cells.length < 42) {
    cells.push({
      key: formatDateKey(nextYear, nextMonth, nextDay),
      year: nextYear,
      month: nextMonth,
      day: nextDay,
      outside: true,
      isToday: nextYear === today.year && nextMonth === today.month && nextDay === today.day,
      isSelected: Boolean(
        selected &&
        selected.year === nextYear &&
        selected.month === nextMonth &&
        selected.day === nextDay,
      ),
      disabled: isDayDisabled(nextYear, nextMonth, nextDay),
    })
    nextDay++
  }

  return cells
})

const headerTitle = computed(() => {
  if (view.value === 'years') {
    return `${decadeStart.value} - ${decadeStart.value + 9}`
  }
  if (view.value === 'months') {
    return `${viewYear.value} 年`
  }
  return `${viewYear.value} 年 ${viewMonth.value + 1} 月`
})

const hourOptions = Array.from({ length: 24 }, (_, idx) => idx)
const minuteOptions = Array.from({ length: 60 }, (_, idx) => idx)

function updatePosition(measuredHeight?: number) {
  const trigger = triggerRef.value
  if (!trigger || typeof window === 'undefined') return
  const rect = trigger.getBoundingClientRect()
  const panelHeight =
    measuredHeight ??
    (props.mode === 'datetime' ? PANEL_ESTIMATED_HEIGHT_DATETIME : PANEL_ESTIMATED_HEIGHT_DATE)
  const spaceBelow = window.innerHeight - rect.bottom - VIEWPORT_GAP
  const spaceAbove = rect.top - VIEWPORT_GAP
  const shouldOpenAbove = spaceBelow < panelHeight && spaceAbove > spaceBelow
  openAbove.value = shouldOpenAbove

  const maxLeft = Math.max(VIEWPORT_GAP, window.innerWidth - PANEL_WIDTH - VIEWPORT_GAP)
  const left = Math.min(Math.max(VIEWPORT_GAP, rect.left), maxLeft)

  panelStyle.value = {
    left: `${Math.round(left)}px`,
    top: shouldOpenAbove ? 'auto' : `${Math.round(rect.bottom + 6)}px`,
    bottom: shouldOpenAbove ? `${Math.round(window.innerHeight - rect.top + 6)}px` : 'auto',
    width: `${PANEL_WIDTH}px`,
  }
}

function schedulePositionUpdate() {
  if (typeof window === 'undefined') return
  if (rafId.value !== null) return
  rafId.value = window.requestAnimationFrame(() => {
    rafId.value = null
    const h = panelRef.value?.getBoundingClientRect().height
    updatePosition(h)
  })
}

function syncDraftFromModel() {
  const parsed = parsedValue.value
  if (parsed) {
    viewYear.value = parsed.year
    viewMonth.value = parsed.month
    draftHour.value = parsed.hour
    draftMinute.value = parsed.minute
  } else {
    const d = new Date()
    viewYear.value = d.getFullYear()
    viewMonth.value = d.getMonth()
    draftHour.value = props.mode === 'datetime' ? d.getHours() : 0
    draftMinute.value = props.mode === 'datetime' ? d.getMinutes() : 0
  }
}

async function openPicker() {
  if (props.disabled || props.readonly || open.value) return
  syncDraftFromModel()
  view.value = 'days'
  activeTimeColumn.value = null
  updatePosition()
  open.value = true
  await nextTick()
  const actualHeight = panelRef.value?.getBoundingClientRect().height
  if (actualHeight) updatePosition(actualHeight)
}

function closePicker(returnFocus = false) {
  if (!open.value) return
  open.value = false
  activeTimeColumn.value = null
  if (returnFocus) triggerRef.value?.focus()
}

function togglePicker() {
  if (open.value) closePicker()
  else void openPicker()
}

function emitValue(next: string) {
  emit('update:modelValue', next)
  emit('change', next)
}

function handleClear(event: MouseEvent) {
  event.stopPropagation()
  if (props.disabled || props.readonly) return
  emit('update:modelValue', '')
  emit('change', '')
  emit('clear')
  triggerRef.value?.focus()
}

function handleFooterClear() {
  if (props.disabled || props.readonly) return
  emit('update:modelValue', '')
  emit('change', '')
  emit('clear')
  closePicker(true)
}

function selectDay(cell: DayCell) {
  if (cell.disabled) return
  viewYear.value = cell.year
  viewMonth.value = cell.month
  const next = formatValue(cell.year, cell.month, cell.day, draftHour.value, draftMinute.value)
  emitValue(next)
  if (props.mode === 'date') {
    closePicker(true)
  }
}

function selectToday() {
  const t = todayInfo.value
  if (isDayDisabled(t.year, t.month, t.day)) return
  viewYear.value = t.year
  viewMonth.value = t.month
  draftHour.value = t.hour
  draftMinute.value = t.minute
  const next = formatValue(t.year, t.month, t.day, t.hour, t.minute)
  emitValue(next)
  if (props.mode === 'date') {
    closePicker(true)
  } else {
    activeTimeColumn.value = null
  }
}

function confirmDatetime() {
  if (!parsedValue.value && !isTodayDisabled.value) {
    const t = todayInfo.value
    emitValue(formatValue(t.year, t.month, t.day, draftHour.value, draftMinute.value))
  }
  closePicker(true)
}

function stepTime(unit: 'hour' | 'minute', delta: number) {
  if (unit === 'hour') {
    draftHour.value = (draftHour.value + delta + 24) % 24
  } else {
    draftMinute.value = (draftMinute.value + delta + 60) % 60
  }
  if (parsedValue.value) {
    const { year, month, day } = parsedValue.value
    emitValue(formatValue(year, month, day, draftHour.value, draftMinute.value))
  }
}

function selectHour(hour: number) {
  draftHour.value = hour
  activeTimeColumn.value = null
  if (parsedValue.value) {
    const { year, month, day } = parsedValue.value
    emitValue(formatValue(year, month, day, draftHour.value, draftMinute.value))
  }
}

function selectMinute(minute: number) {
  draftMinute.value = minute
  activeTimeColumn.value = null
  if (parsedValue.value) {
    const { year, month, day } = parsedValue.value
    emitValue(formatValue(year, month, day, draftHour.value, draftMinute.value))
  }
}

function toggleTimeColumn(column: 'hour' | 'minute') {
  activeTimeColumn.value = activeTimeColumn.value === column ? null : column
}

function cycleView() {
  activeTimeColumn.value = null
  if (view.value === 'days') view.value = 'months'
  else if (view.value === 'months') view.value = 'years'
}

function selectMonth(month: number) {
  if (isMonthDisabled(viewYear.value, month)) return
  viewMonth.value = month
  view.value = 'days'
}

function selectYear(year: number) {
  if (isYearDisabled(year)) return
  viewYear.value = year
  view.value = 'months'
}

function navigatePrevYear() {
  if (view.value === 'years') viewYear.value -= 10
  else viewYear.value -= 1
}

function navigateNextYear() {
  if (view.value === 'years') viewYear.value += 10
  else viewYear.value += 1
}

function navigatePrevMonth() {
  if (viewMonth.value === 0) {
    viewMonth.value = 11
    viewYear.value -= 1
  } else {
    viewMonth.value -= 1
  }
}

function navigateNextMonth() {
  if (viewMonth.value === 11) {
    viewMonth.value = 0
    viewYear.value += 1
  } else {
    viewMonth.value += 1
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (props.disabled || props.readonly) return
  if (!open.value) {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      void openPicker()
    }
    return
  }
  if (event.key === 'Escape') {
    event.preventDefault()
    if (activeTimeColumn.value) {
      activeTimeColumn.value = null
      return
    }
    closePicker(true)
  }
}

function handlePointerDown(event: PointerEvent) {
  if (!open.value) return
  const target = event.target as Node | null
  if (!target) return
  if (rootRef.value?.contains(target) || panelRef.value?.contains(target)) return
  closePicker(false)
}

watch(open, (isOpen) => {
  if (typeof window === 'undefined') return
  if (isOpen) {
    window.addEventListener('resize', schedulePositionUpdate)
    window.addEventListener('scroll', schedulePositionUpdate, true)
  } else {
    window.removeEventListener('resize', schedulePositionUpdate)
    window.removeEventListener('scroll', schedulePositionUpdate, true)
    if (rafId.value !== null) {
      window.cancelAnimationFrame(rafId.value)
      rafId.value = null
    }
  }
})

watch(
  () => props.modelValue,
  () => {
    if (open.value) syncDraftFromModel()
  },
)

onMounted(() => {
  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', handlePointerDown)
  }
})

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('pointerdown', handlePointerDown)
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', schedulePositionUpdate)
    window.removeEventListener('scroll', schedulePositionUpdate, true)
    if (rafId.value !== null) {
      window.cancelAnimationFrame(rafId.value)
      rafId.value = null
    }
  }
})

defineExpose({
  focus: () => triggerRef.value?.focus(),
  blur: () => triggerRef.value?.blur(),
  open: openPicker,
  close: () => closePicker(false),
})
</script>

<template>
  <div ref="rootRef" v-bind="rootAttrs" class="vk-datepicker" @keydown="handleKeydown">
    <input v-if="name" type="hidden" :name="name" :value="modelValue ?? ''" />
    <button
      :id="id"
      ref="triggerRef"
      v-bind="triggerAttrs"
      type="button"
      class="vk-datepicker__trigger"
      :class="[
        `vk-datepicker__trigger--${size}`,
        {
          'vk-datepicker__trigger--open': open,
          'vk-datepicker__trigger--invalid': invalid,
          'vk-datepicker__trigger--disabled': disabled,
          'vk-datepicker__trigger--readonly': readonly,
        },
      ]"
      :aria-expanded="open"
      aria-haspopup="dialog"
      :aria-invalid="invalid ? 'true' : undefined"
      :disabled="disabled"
      @click="togglePicker"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event)"
    >
      <span v-if="displayText" class="vk-datepicker__value">{{ displayText }}</span>
      <span v-else class="vk-datepicker__placeholder">{{ effectivePlaceholder }}</span>

      <span class="vk-datepicker__suffix">
        <span
          v-if="clearable && hasValue && !disabled && !readonly"
          role="button"
          tabindex="-1"
          class="vk-datepicker__clear"
          aria-label="清空日期"
          @click="handleClear"
        >
          <v-icon name="x" :size="14" />
        </span>
        <v-icon v-else :name="triggerIcon" :size="15" class="vk-datepicker__icon" />
      </span>
    </button>

    <teleport to="body">
      <transition name="vk-datepicker-pop">
        <div
          v-if="open"
          ref="panelRef"
          role="dialog"
          :aria-label="mode === 'datetime' ? '日期时间选择器' : '日期选择器'"
          class="vk-datepicker__panel"
          :class="{ 'vk-datepicker__panel--above': openAbove }"
          :style="panelStyle"
          @keydown="handleKeydown"
        >
          <div class="vk-datepicker__header">
            <div class="vk-datepicker__nav">
              <button
                type="button"
                class="vk-datepicker__nav-btn"
                :aria-label="view === 'years' ? '上一个十年' : '上一年'"
                @click="navigatePrevYear"
              >
                <v-icon name="chevrons-left" :size="15" />
              </button>
              <button
                v-if="view === 'days'"
                type="button"
                class="vk-datepicker__nav-btn"
                aria-label="上个月"
                @click="navigatePrevMonth"
              >
                <v-icon name="chevron-left" :size="15" />
              </button>
            </div>

            <button
              type="button"
              class="vk-datepicker__title"
              :disabled="view === 'years'"
              @click="cycleView"
            >
              {{ headerTitle }}
            </button>

            <div class="vk-datepicker__nav">
              <button
                v-if="view === 'days'"
                type="button"
                class="vk-datepicker__nav-btn"
                aria-label="下个月"
                @click="navigateNextMonth"
              >
                <v-icon name="chevron-right" :size="15" />
              </button>
              <button
                type="button"
                class="vk-datepicker__nav-btn"
                :aria-label="view === 'years' ? '下一个十年' : '下一年'"
                @click="navigateNextYear"
              >
                <v-icon name="chevrons-right" :size="15" />
              </button>
            </div>
          </div>

          <template v-if="view === 'days'">
            <div class="vk-datepicker__weekdays">
              <span v-for="wd in WEEKDAYS" :key="wd" class="vk-datepicker__weekday">
                {{ wd }}
              </span>
            </div>
            <div class="vk-datepicker__days" role="grid">
              <button
                v-for="cell in dayCells"
                :key="cell.key"
                type="button"
                class="vk-datepicker__day"
                :class="{
                  'vk-datepicker__day--outside': cell.outside,
                  'vk-datepicker__day--today': cell.isToday,
                  'vk-datepicker__day--selected': cell.isSelected,
                }"
                :data-date="cell.key"
                :aria-pressed="cell.isSelected"
                :disabled="cell.disabled"
                @click="selectDay(cell)"
              >
                {{ cell.day }}
              </button>
            </div>
          </template>

          <div v-else-if="view === 'months'" class="vk-datepicker__grid">
            <button
              v-for="item in monthCells"
              :key="item.month"
              type="button"
              class="vk-datepicker__cell"
              :class="{
                'vk-datepicker__cell--current': item.isCurrent,
                'vk-datepicker__cell--selected': item.isSelected,
              }"
              :disabled="item.disabled"
              @click="selectMonth(item.month)"
            >
              {{ item.label }}
            </button>
          </div>

          <div v-else class="vk-datepicker__grid">
            <button
              v-for="item in yearCells"
              :key="item.year"
              type="button"
              class="vk-datepicker__cell"
              :class="{
                'vk-datepicker__cell--outside': item.outside,
                'vk-datepicker__cell--current': item.isCurrent,
                'vk-datepicker__cell--selected': item.isSelected,
              }"
              :disabled="item.disabled"
              @click="selectYear(item.year)"
            >
              {{ item.year }}
            </button>
          </div>

          <div v-if="mode === 'datetime' && view === 'days'" class="vk-datepicker__time">
            <span class="vk-datepicker__time-label">
              <v-icon name="clock" :size="13" />
              时间
            </span>
            <div class="vk-datepicker__time-controls">
              <div class="vk-datepicker__time-unit">
                <button
                  type="button"
                  class="vk-datepicker__time-step"
                  aria-label="减少小时"
                  @click="stepTime('hour', -1)"
                >
                  -
                </button>
                <button
                  type="button"
                  class="vk-datepicker__time-btn"
                  :class="{ 'vk-datepicker__time-btn--active': activeTimeColumn === 'hour' }"
                  aria-label="选择小时"
                  @click="toggleTimeColumn('hour')"
                >
                  {{ pad2(draftHour) }}
                </button>
                <button
                  type="button"
                  class="vk-datepicker__time-step"
                  aria-label="增加小时"
                  @click="stepTime('hour', 1)"
                >
                  +
                </button>
              </div>
              <span class="vk-datepicker__time-sep">:</span>
              <div class="vk-datepicker__time-unit">
                <button
                  type="button"
                  class="vk-datepicker__time-step"
                  aria-label="减少分钟"
                  @click="stepTime('minute', -1)"
                >
                  -
                </button>
                <button
                  type="button"
                  class="vk-datepicker__time-btn"
                  :class="{ 'vk-datepicker__time-btn--active': activeTimeColumn === 'minute' }"
                  aria-label="选择分钟"
                  @click="toggleTimeColumn('minute')"
                >
                  {{ pad2(draftMinute) }}
                </button>
                <button
                  type="button"
                  class="vk-datepicker__time-step"
                  aria-label="增加分钟"
                  @click="stepTime('minute', 1)"
                >
                  +
                </button>
              </div>
            </div>

            <div v-if="activeTimeColumn === 'hour'" class="vk-datepicker__time-grid">
              <button
                v-for="h in hourOptions"
                :key="h"
                type="button"
                class="vk-datepicker__time-option"
                :class="{ 'vk-datepicker__time-option--selected': h === draftHour }"
                @click="selectHour(h)"
              >
                {{ pad2(h) }}
              </button>
            </div>
            <div v-else-if="activeTimeColumn === 'minute'" class="vk-datepicker__time-grid">
              <button
                v-for="m in minuteOptions"
                :key="m"
                type="button"
                class="vk-datepicker__time-option"
                :class="{ 'vk-datepicker__time-option--selected': m === draftMinute }"
                @click="selectMinute(m)"
              >
                {{ pad2(m) }}
              </button>
            </div>
          </div>

          <div class="vk-datepicker__footer">
            <button
              type="button"
              class="vk-datepicker__action"
              :disabled="isTodayDisabled"
              @click="selectToday"
            >
              {{ mode === 'datetime' ? '此刻' : '今天' }}
            </button>
            <div class="vk-datepicker__footer-right">
              <button
                v-if="clearable && hasValue"
                type="button"
                class="vk-datepicker__action vk-datepicker__action--muted"
                @click="handleFooterClear"
              >
                清空
              </button>
              <button
                v-if="mode === 'datetime'"
                type="button"
                class="vk-datepicker__confirm"
                @click="confirmDatetime"
              >
                确定
              </button>
            </div>
          </div>
        </div>
      </transition>
    </teleport>
  </div>
</template>
