# useVirtualList 虚拟滚动

零依赖虚拟滚动引擎，同时服务于 `VVirtualList` 与 `VDataTable`。内置 `requestAnimationFrame` 滚动合帧、`ResizeObserver` 容器尺寸监听、数据骤减时的 `scrollTop` 钳制，以及定高 / 动态高度双模式。

## 基础用法

```ts
import { ref } from 'vue'
import { useVirtualList } from 'vork-ui'

const containerRef = ref<HTMLElement | null>(null)
const items = ref(Array.from({ length: 10000 }, (_, i) => ({ id: i, name: `Item ${i}` })))

const { visibleItems, topPadding, bottomPadding, scrollToIndex } = useVirtualList({
  items,
  containerRef,
  itemHeight: 40,
  overscan: 6,
  getItemKey: (item) => item.id,
})
```

## 动态行高

将 `dynamic` 设为 `true`，并在列表项元素的 `:ref` 中调用 `measureItem(entry.index, el)` 即可启用高度缓存、前缀和偏移、二分查找与向上滚动抖动补偿。

```ts
const { visibleItems, topPadding, bottomPadding, measureItem, invalidateHeights } = useVirtualList({
  items,
  containerRef,
  itemHeight: 56, // 初始估算高度
  dynamic: true,
  getItemKey: (item) => item.id,
})
```

## Options

| 参数           | 类型                                           | 默认值   | 说明                                 |
| -------------- | ---------------------------------------------- | -------- | ------------------------------------ |
| `items`        | `MaybeRefOrGetter<readonly T[]>`               | **必填** | 数据列表                             |
| `containerRef` | `Ref<HTMLElement \| null>`                     | **必填** | 纵向滚动容器引用                     |
| `itemHeight`   | `MaybeRefOrGetter<number>`                     | **必填** | 固定行高或动态模式初始估算高度       |
| `overscan`     | `MaybeRefOrGetter<number>`                     | `6`      | 上下缓冲行数                         |
| `enabled`      | `MaybeRefOrGetter<boolean>`                    | `true`   | 是否启用虚拟化（关闭时返回全量条目） |
| `dynamic`      | `MaybeRefOrGetter<boolean>`                    | `false`  | 是否开启动态行高测量                 |
| `getItemKey`   | `(item: T, index: number) => string \| number` | 下标     | 条目唯一键提取函数                   |

## Return Value

- `visibleItems`：当前应渲染的窗口条目（含 `item`、`index`、`key`、`offsetTop`、`size`）
- `startIndex` / `endIndex`：当前可见区间起止下标
- `topPadding` / `bottomPadding`：上下占位高度（像素）
- `totalHeight`：内容总高度（像素）
- `scrollTop` / `containerHeight`：当前滚动位置与容器高度
- `measureItem(index, el)`：上报动态行高元素
- `invalidateHeights()`：清除动态高度缓存
- `scrollToIndex(index, { align, behavior })`：`align` 支持 `'auto' | 'start' | 'center' | 'end'`
- `scrollToOffset(offset, behavior)`：滚动到指定像素偏移
