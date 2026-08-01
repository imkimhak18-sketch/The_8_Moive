<script setup>
defineProps({
  title: { type: String, required: true },
  accent: { type: String, default: 'from-indigo-500/30 via-fuchsia-500/20 to-cyan-400/20' },
})
</script>

<template>
  <div
    class="relative overflow-hidden rounded-xl border border-white/10 bg-zinc-900 shadow-sm shadow-black/20"
  >
    <div class="absolute inset-0 bg-gradient-to-br" :class="accent" />
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(255,255,255,0.22),transparent_55%)]" />
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_80%_100%,rgba(0,0,0,0.35),transparent_55%)]" />

    <div class="relative flex h-full w-full items-end p-2">
      <div class="line-clamp-2 text-[10px] font-semibold leading-tight text-white/90">
        {{ title }}
      </div>
    </div>
  </div>
</template>

