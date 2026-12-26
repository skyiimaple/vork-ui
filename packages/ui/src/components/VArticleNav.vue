<script setup lang="ts">
import VIcon from '../icons/VIcon.vue'

export interface VArticleNavItem {
  title: string
  href?: string
  label?: string
  meta?: string
}

export interface VArticleNavProps {
  prev?: VArticleNavItem | null
  next?: VArticleNavItem | null
  prevLabel?: string
  nextLabel?: string
}

withDefaults(defineProps<VArticleNavProps>(), {
  prev: null,
  next: null,
  prevLabel: '上一篇',
  nextLabel: '下一篇',
})

const emit = defineEmits<{
  select: [payload: { direction: 'prev' | 'next'; item: VArticleNavItem; event: MouseEvent }]
}>()

function handleSelect(direction: 'prev' | 'next', item: VArticleNavItem, event: MouseEvent) {
  emit('select', { direction, item, event })
}
</script>

<template>
  <nav
    v-if="prev || next || $slots.prev || $slots.next"
    class="vk-article-nav"
    aria-label="文章导航"
  >
    <div v-if="prev || $slots.prev" class="vk-article-nav__slot vk-article-nav__slot--prev">
      <slot name="prev" :item="prev">
        <component
          :is="prev!.href ? 'a' : 'button'"
          :href="prev!.href"
          :type="prev!.href ? undefined : 'button'"
          class="vk-article-nav__card vk-article-nav__card--prev"
          @click="handleSelect('prev', prev!, $event)"
        >
          <span class="vk-article-nav__label">
            <v-icon name="arrow-left" :size="14" class="vk-article-nav__arrow" />
            <span>{{ prev!.label ?? prevLabel }}</span>
          </span>
          <span class="vk-article-nav__title">{{ prev!.title }}</span>
          <span v-if="prev!.meta" class="vk-article-nav__meta">{{ prev!.meta }}</span>
        </component>
      </slot>
    </div>

    <div v-if="next || $slots.next" class="vk-article-nav__slot vk-article-nav__slot--next">
      <slot name="next" :item="next">
        <component
          :is="next!.href ? 'a' : 'button'"
          :href="next!.href"
          :type="next!.href ? undefined : 'button'"
          class="vk-article-nav__card vk-article-nav__card--next"
          @click="handleSelect('next', next!, $event)"
        >
          <span class="vk-article-nav__label">
            <span>{{ next!.label ?? nextLabel }}</span>
            <v-icon name="arrow-right" :size="14" class="vk-article-nav__arrow" />
          </span>
          <span class="vk-article-nav__title">{{ next!.title }}</span>
          <span v-if="next!.meta" class="vk-article-nav__meta">{{ next!.meta }}</span>
        </component>
      </slot>
    </div>
  </nav>
</template>
