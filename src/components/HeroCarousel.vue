<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  slides: {
    type: Array,
    default: () => [],
  },
})

const router = useRouter()

const active = ref(0) // index inside extendedSlides
const hovering = ref(false)
const animating = ref(false)
const instant = ref(false) // disable transition when we "snap"
let timer = null

const base = computed(() => props.slides || [])
const count = computed(() => base.value.length)

// Clone first + last so we can loop in one direction without reversing
const extendedSlides = computed(() => {
  if (count.value <= 1) return base.value
  const first = base.value[0]
  const last = base.value[count.value - 1]
  return [last, ...base.value, first]
})

// Map extended index back to logical slide index (for dots)
const logicalIndex = computed(() => {
  if (!count.value) return 0
  if (count.value === 1) return 0
  if (active.value === 0) return count.value - 1 // left clone
  if (active.value === extendedSlides.value.length - 1) return 0 // right clone
  return active.value - 1
})

function goToLogical(i) {
  if (!count.value) return
  if (count.value === 1) {
    active.value = 0
    return
  }
  // real slides start at index 1
  active.value = i + 1
}

function next() {
  if (!count.value || animating.value) return
  animating.value = true
  active.value += 1
}

function prev() {
  if (!count.value || animating.value) return
  animating.value = true
  active.value -= 1
}

function handleTransitionEnd() {
  if (!count.value || count.value === 1) {
    animating.value = false
    return
  }

  const lastIndex = extendedSlides.value.length - 1

  if (active.value === lastIndex) {
    // We moved onto the right clone of the first slide; snap back to real first
    instant.value = true
    active.value = 1
    nextTick(() => {
      instant.value = false
    })
  } else if (active.value === 0) {
    // We moved onto the left clone of the last slide; snap back to real last
    instant.value = true
    active.value = lastIndex - 1
    nextTick(() => {
      instant.value = false
    })
  }

  animating.value = false
}

function startAuto() {
  stopAuto()
  if (!count.value || count.value === 1) return
  timer = setInterval(() => {
    if (!hovering.value) next()
  }, 6500)
}

function stopAuto() {
  if (timer) clearInterval(timer)
  timer = null
}

function handleClick(slide) {
  if (!slide?.movieId) return
  router.push({ name: 'movie', params: { movieId: slide.movieId } })
}

onMounted(() => {
  if (count.value <= 1) {
    active.value = 0
  } else {
    active.value = 1
  }
  startAuto()
})

onBeforeUnmount(stopAuto)

watch(
  () => props.slides.length,
  () => {
    if (count.value <= 1) {
      active.value = 0
    } else {
      active.value = 1
    }
    startAuto()
  },
)
</script>

<template>
  <section v-if="count" class="relative">
    <div
      class="relative overflow-hidden rounded-3xl border border-zinc-200/80 bg-zinc-900 text-white shadow-xl shadow-black/30 dark:border-white/10"
      @mouseenter="hovering = true"
      @mouseleave="hovering = false"
    >
      <div class="relative h-[260px] sm:h-[320px] lg:h-[360px]">
        <div
          class="flex h-full"
          :class="instant ? 'duration-0' : 'duration-500 ease-out'"
          :style="{
            width: `${extendedSlides.length * 100}%`,
            transform: `translateX(-${(active * 100) / extendedSlides.length}%)`,
            transitionProperty: 'transform',
          }"
          @transitionend="handleTransitionEnd"
        >
          <div
            v-for="slide in extendedSlides"
            :key="slide.id + '-extended'"
            class="flex h-full w-full flex-shrink-0 items-stretch"
          >
            <button
              type="button"
              class="group flex h-full w-full items-stretch text-left"
              @click="handleClick(slide)"
            >
              <!-- Left: 'video' area -->
              <div
                class="relative hidden w-1/2 overflow-hidden border-r border-white/10 bg-black/80 sm:block"
              >
                <div
                  class="absolute inset-0 bg-gradient-to-br"
                  :class="slide.accent"
                />
                <div
                  class="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(255,255,255,0.22),transparent_55%)]"
                />
                <div
                  class="absolute inset-0 bg-[radial-gradient(circle_at_80%_100%,rgba(0,0,0,0.55),transparent_55%)]"
                />

                <div
                  class="relative flex h-full flex-col items-center justify-center gap-4 px-6 text-center"
                >
                  <div
                    class="inline-flex items-center gap-3 rounded-full bg-black/50 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-zinc-200 ring-1 ring-white/20 backdrop-blur"
                  >
                    <span
                      class="grid h-7 w-7 place-items-center rounded-full bg-white text-xs text-zinc-900"
                    >
                      ▶
                    </span>
                    <span>Trailer preview</span>
                  </div>
                  <div class="max-w-xs text-sm text-zinc-200">
                    Click to jump straight to
                    <span class="font-semibold">{{ slide.title }}</span>
                    showtimes and campuses.
                  </div>
                </div>
              </div>

              <!-- Right: content -->
              <div
                class="flex w-full flex-1 flex-col justify-between gap-4 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black px-5 py-5 sm:px-8 sm:py-7"
              >
                <div class="space-y-2">
                  <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                    Now showing
                  </p>
                  <h2
                    class="line-clamp-2 text-xl font-semibold tracking-tight text-white sm:text-2xl lg:text-3xl"
                  >
                    {{ slide.title }}
                  </h2>
                  <p class="max-w-xl text-xs text-zinc-300 sm:text-sm">
                    {{ slide.tagline }}
                  </p>
                </div>

                <div class="flex flex-wrap items-center gap-3 text-xs text-zinc-300">
                  <span
                    class="inline-flex items-center rounded-full bg-white text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-900 shadow-sm shadow-black/30 group-hover:bg-amber-200 group-hover:text-zinc-950"
                  >
                    <span class="px-3 py-1">Book showtime</span>
                  </span>
                  <span class="hidden h-4 w-px bg-white/20 sm:inline-block" />
                  <span class="text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                    Tap to choose campus & time
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      <!-- Controls -->
      <div class="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-4 pb-4">
        <div class="pointer-events-auto flex gap-2">
          <button
            type="button"
            class="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/40 text-xs text-white backdrop-blur hover:bg-black/70"
            @click.stop="prev"
          >
            ‹
          </button>
          <button
            type="button"
            class="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/40 text-xs text-white backdrop-blur hover:bg-black/70"
            @click.stop="next"
          >
            ›
          </button>
        </div>

        <div class="pointer-events-auto flex gap-1.5">
          <button
            v-for="(slide, i) in base"
            :key="slide.id"
            type="button"
            class="h-1.5 rounded-full transition-all"
            :class="
              i === logicalIndex
                ? 'w-6 bg-white'
                : 'w-2 bg-white/40 hover:bg-white/70'
            "
            @click.stop="goToLogical(i)"
          />
        </div>
      </div>
    </div>
  </section>
</template>

