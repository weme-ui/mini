---
outline: deep
---

<script setup>
import { useData } from 'vitepress'

const { params } = useData()
</script>

<Suspense>
  <ComponentDoc :name="params.name" />
</Suspense>
