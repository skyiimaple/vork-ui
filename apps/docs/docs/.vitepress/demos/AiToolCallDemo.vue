<script setup lang="ts">
import { VAiToolCall } from 'vork-ui'
</script>

<template>
  <div class="ai-tool-demo">
    <v-ai-tool-call
      name="ai_gateway_invoke"
      status="running"
      summary="正在调用 deepseek-flash…"
      :input="{ platformCode: 'deepseek', model: 'deepseek-flash' }"
    />

    <v-ai-tool-call
      name="postgres_explain_query"
      status="success"
      summary="查询耗时 4.2ms · 命中 idx_posts_slug"
      :input="{ sql: 'SELECT id, title FROM posts WHERE slug = $1', params: ['vork-ui'] }"
      :output="{ rows: 1, plan: 'Index Scan using idx_posts_slug' }"
      :duration-ms="240"
      default-open
    />

    <v-ai-tool-call
      name="redis_flush_namespace"
      status="error"
      summary="权限校验未通过"
      error="Forbidden: missing scope cache:admin"
      :duration-ms="45"
    />
  </div>
</template>

<style scoped>
.ai-tool-demo {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
