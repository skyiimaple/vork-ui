import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import {
  VArticleNav,
  VCommentSection,
  VLikeButton,
  type VCommentItem,
} from '../index'

describe('VLikeButton', () => {
  it('toggles liked state, emits updated count, formats thousands, and respects disabled', async () => {
    const wrapper = mount(VLikeButton, {
      props: { liked: false, count: 12, label: '喜欢' },
    })

    expect(wrapper.attributes('aria-pressed')).toBe('false')
    expect(wrapper.text()).toContain('12')

    await wrapper.trigger('click')
    expect(wrapper.emitted('update:liked')?.[0]).toEqual([true])
    expect(wrapper.emitted('toggle')?.[0]).toEqual([{ liked: true, count: 13 }])

    await wrapper.setProps({ liked: true, count: 1250 })
    expect(wrapper.text()).toContain('1.3k')

    await wrapper.setProps({ disabled: true })
    await wrapper.trigger('click')
    expect(wrapper.emitted('toggle')).toHaveLength(1)
  })
})

describe('VCommentSection', () => {
  const sampleComments: VCommentItem[] = [
    {
      id: 1,
      author: 'Maple',
      role: '作者',
      content: '第一条评论',
      createdAt: '2026-12-26 14:00',
      likes: 5,
      liked: false,
      canDelete: true,
      replies: [
        {
          id: 11,
          author: 'Alex',
          content: '收到！',
          createdAt: '2026-12-26 14:10',
          likes: 1,
          liked: false,
          replyTo: 'Maple',
        },
      ],
    },
  ]

  it('renders comments, submits root and reply comments, and emits like/delete/sort', async () => {
    const wrapper = mount(VCommentSection, {
      props: {
        comments: sampleComments,
        authorName: '访客',
        showSort: true,
        sort: 'latest',
      },
    })

    expect(wrapper.find('.vk-comments__count').text()).toBe('2')
    expect(wrapper.text()).toContain('第一条评论')
    expect(wrapper.text()).toContain('@Maple')

    // Sort toggle
    await wrapper.findAll('.vk-segmented__item')[1]!.trigger('click')
    expect(wrapper.emitted('update:sort')?.[0]).toEqual(['hot'])

    // Root submit
    const rootTextarea = wrapper.find('.vk-comments__composer textarea')
    await rootTextarea.setValue('很棒的文章！')
    await wrapper.find('.vk-comments__composer .vk-btn--primary').trigger('click')
    expect(wrapper.emitted('submit')?.[0]).toEqual([
      { content: '很棒的文章！', author: '访客' },
    ])

    // Inline reply submit
    await wrapper.find('.vk-comment__action').trigger('click')
    await nextTick()
    const replyTextarea = wrapper.find('.vk-comment__reply-box textarea')
    await replyTextarea.setValue('回复一下')
    await wrapper.find('.vk-comment__reply-box .vk-btn--primary').trigger('click')
    expect(wrapper.emitted('submit')?.[1]).toEqual([
      { content: '回复一下', author: '访客', parentId: 1, replyTo: 'Maple' },
    ])

    // Like and delete
    await wrapper.find('.vk-comment .vk-like').trigger('click')
    expect(wrapper.emitted('like')?.[0]?.[0]).toMatchObject({ id: 1 })
    await wrapper.find('.vk-comment__action--danger').trigger('click')
    expect(wrapper.emitted('delete')?.[0]?.[0]).toMatchObject({ id: 1 })
  })

  it('renders loading skeletons and empty state', () => {
    const loadingWrapper = mount(VCommentSection, {
      props: { comments: [], loading: true },
    })
    expect(loadingWrapper.findAll('.vk-skeleton')).toHaveLength(3)

    const emptyWrapper = mount(VCommentSection, {
      props: { comments: [], emptyText: '暂无留言' },
    })
    expect(emptyWrapper.text()).toContain('暂无留言')
  })
})

describe('VArticleNav', () => {
  it('renders prev/next items, emits select, and handles single-sided navigation', async () => {
    const wrapper = mount(VArticleNav, {
      props: {
        prev: { title: '上一篇文章标题', href: '/posts/prev', meta: '2026-12-20' },
        next: { title: '下一篇文章标题', meta: '2026-12-28' },
      },
    })

    const prevLink = wrapper.find('.vk-article-nav__card--prev')
    expect(prevLink.element.tagName).toBe('A')
    expect(prevLink.attributes('href')).toBe('/posts/prev')

    const nextBtn = wrapper.find('.vk-article-nav__card--next')
    expect(nextBtn.element.tagName).toBe('BUTTON')
    await nextBtn.trigger('click')
    expect(wrapper.emitted('select')?.[0]?.[0]).toMatchObject({
      direction: 'next',
      item: { title: '下一篇文章标题', meta: '2026-12-28' },
    })

    await wrapper.setProps({ prev: null })
    expect(wrapper.find('.vk-article-nav__slot--prev').exists()).toBe(false)
    expect(wrapper.find('.vk-article-nav__slot--next').exists()).toBe(true)
  })
})
