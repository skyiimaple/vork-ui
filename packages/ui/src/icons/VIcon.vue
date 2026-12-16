<script lang="ts">
import { computed, defineComponent, h, useId } from 'vue'
import { resolveIcon } from './registry'
import { sanitizeSvgMarkup } from './svg-sanitizer'

export default defineComponent({
  name: 'VIcon',
  props: {
    name: {
      type: String,
      required: true,
    },
    size: {
      type: [Number, String],
      default: 16,
    },
    strokeWidth: {
      type: [Number, String],
      default: 1.75,
    },
    label: {
      type: String,
      default: '',
    },
  },
  setup(props) {
    const uid = useId()
    const resolved = computed(() => resolveIcon(props.name))
    const sizeValue = computed(() =>
      typeof props.size === 'number' ? `${props.size}px` : props.size,
    )
    const sanitizedMarkup = computed(() => {
      if (resolved.value?.kind !== 'markup') return ''
      return sanitizeSvgMarkup(resolved.value.markup, { scopeId: `vki_${uid}` })
    })

    return () => {
      const ariaProps = props.label
        ? { role: 'img', 'aria-label': props.label }
        : { 'aria-hidden': 'true' }

      if (!resolved.value) {
        return h('span', {
          class: 'vk-icon vk-icon--missing',
          style: { width: sizeValue.value, height: sizeValue.value },
          ...ariaProps,
        })
      }

      if (resolved.value.kind === 'nodes') {
        return h(
          'svg',
          {
            class: 'vk-icon',
            xmlns: 'http://www.w3.org/2000/svg',
            width: sizeValue.value,
            height: sizeValue.value,
            viewBox: '0 0 24 24',
            fill: 'none',
            stroke: 'currentColor',
            'stroke-width': String(props.strokeWidth),
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            ...ariaProps,
          },
          resolved.value.nodes.map(([tag, attrs]) => h(tag, attrs)),
        )
      }

      return h('span', {
        class: 'vk-icon',
        style: { width: sizeValue.value, height: sizeValue.value },
        innerHTML: sanitizedMarkup.value,
        ...ariaProps,
      })
    }
  },
})
</script>
