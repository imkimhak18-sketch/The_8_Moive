<script setup>
import { computed } from 'vue'
import { SEAT_COLS, SEAT_ROWS, seatId } from '../lib/seats'

const props = defineProps({
  taken: { type: Array, default: () => [] },
  selected: { type: Array, default: () => [] },
})

const emit = defineEmits(['toggle'])

const takenSet = computed(() => new Set(props.taken))
const selectedSet = computed(() => new Set(props.selected))
</script>

<template>
  <div class="space-y-4">
    <div class="mx-auto w-full max-w-2xl">
      <div
        class="rounded-full bg-gradient-to-r from-zinc-200/70 via-zinc-100/90 to-zinc-200/70 py-2 text-center text-xs font-semibold tracking-[0.18em] text-zinc-600 shadow-sm shadow-black/5 dark:from-white/5 dark:via-white/15 dark:to-white/5 dark:text-zinc-300 dark:shadow-none"
      >
        SCREEN
      </div>
    </div>

    <div class="mx-auto w-full max-w-2xl overflow-x-auto">
      <div
        class="inline-block min-w-full rounded-2xl border border-zinc-200 bg-white/90 p-4 shadow-sm shadow-black/5 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none"
      >
        <div class="grid gap-2" :style="{ gridTemplateColumns: `24px repeat(${SEAT_COLS.length}, 1fr)` }">
          <div></div>
          <div
            v-for="c in SEAT_COLS"
            :key="`h-${c}`"
            class="text-center text-[10px] font-semibold text-zinc-500"
          >
            {{ c }}
          </div>

          <template v-for="r in SEAT_ROWS" :key="`r-${r}`">
            <div class="grid place-items-center text-[10px] font-semibold text-zinc-500">{{ r }}</div>
            <button
              v-for="c in SEAT_COLS"
              :key="`${r}-${c}`"
              type="button"
              :disabled="takenSet.has(seatId(r, c))"
              class="h-9 rounded-lg border text-xs font-semibold transition"
              :class="
                takenSet.has(seatId(r, c))
                  ? 'cursor-not-allowed border-zinc-200 bg-zinc-100 text-zinc-400 dark:border-white/5 dark:bg-white/5 dark:text-zinc-600'
                  : selectedSet.has(seatId(r, c))
                    ? 'border-red-500 bg-red-500/15 text-red-700 hover:bg-red-500/20 dark:border-red-400/50 dark:bg-red-500/20 dark:text-white dark:hover:bg-red-500/25'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/[0.07]'
              "
              @click="emit('toggle', seatId(r, c))"
            >
              {{ r }}{{ c }}
            </button>
          </template>
        </div>
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-center gap-3 text-xs text-zinc-600 dark:text-zinc-300">
      <div class="inline-flex items-center gap-2">
        <span
          class="h-3 w-3 rounded border border-zinc-200 bg-zinc-50 shadow-sm shadow-black/5 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none"
        />
        Available
      </div>
      <div class="inline-flex items-center gap-2">
        <span
          class="h-3 w-3 rounded border border-red-500 bg-red-500/20 shadow-sm shadow-black/5 dark:border-red-400/50 dark:bg-red-500/20"
        />
        Selected
      </div>
      <div class="inline-flex items-center gap-2">
        <span
          class="h-3 w-3 rounded border border-zinc-200 bg-zinc-100 shadow-sm shadow-black/5 dark:border-white/5 dark:bg-white/5 dark:shadow-none"
        />
        Taken
      </div>
    </div>
  </div>
</template>

