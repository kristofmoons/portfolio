<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const duckUrl = `${import.meta.env.BASE_URL}images/rubber-duck-clean.png`

const tipCount = 6
const clicksForRain = 5
const ducksInRain = 28

const clicks = ref(0)
const bubbleVisible = ref(false)
const fallingDucks = ref([])
const raining = computed(() => fallingDucks.value.length > 0)
const message = computed(() => {
  if (!clicks.value) return ''
  return clicks.value % clicksForRain === 0 ? t('duck.party') : t(`duck.tips.${(clicks.value - 1) % tipCount}`)
})

let audioContext
let bubbleTimer
let rainTimer

function quack() {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (!AudioContext) return
  audioContext ??= new AudioContext()
  audioContext.resume()

  const start = audioContext.currentTime
  const oscillator = audioContext.createOscillator()
  const filter = audioContext.createBiquadFilter()
  const gain = audioContext.createGain()

  oscillator.type = 'sawtooth'
  oscillator.frequency.setValueAtTime(420, start)
  oscillator.frequency.exponentialRampToValueAtTime(210, start + 0.18)
  filter.type = 'bandpass'
  filter.frequency.value = 1100
  filter.Q.value = 2.5
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.2)

  oscillator.connect(filter).connect(gain).connect(audioContext.destination)
  oscillator.start(start)
  oscillator.stop(start + 0.22)
}

function startDuckRain() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  fallingDucks.value = Array.from({ length: ducksInRain }, (_, id) => ({
    id: `${clicks.value}-${id}`,
    style: {
      left: `${Math.random() * 100}%`,
      width: `${32 + Math.random() * 48}px`,
      animationDelay: `${Math.random() * 1.5}s`,
      animationDuration: `${2.2 + Math.random() * 1.8}s`,
    },
  }))
  clearTimeout(rainTimer)
  rainTimer = setTimeout(() => { fallingDucks.value = [] }, 5600)
}

function pokeDuck() {
  clicks.value += 1
  bubbleVisible.value = true
  quack()
  if (clicks.value % clicksForRain === 0) startDuckRain()
  clearTimeout(bubbleTimer)
  bubbleTimer = setTimeout(() => { bubbleVisible.value = false }, 5000)
}

onUnmounted(() => {
  clearTimeout(bubbleTimer)
  clearTimeout(rainTimer)
  audioContext?.close()
})
</script>

<template>
  <div class="duck">
    <div role="status">
      <p v-if="bubbleVisible" class="duck-bubble">{{ message }}</p>
    </div>
    <button class="duck-sticker" type="button" :aria-label="t('duck.label')" @click="pokeDuck">
      <img :key="clicks" :class="{ 'is-quacking': clicks > 0 }" :src="duckUrl" alt="">
    </button>
  </div>
  <Teleport to="body">
    <div v-if="raining" class="duck-rain" aria-hidden="true">
      <img v-for="duck in fallingDucks" :key="duck.id" :src="duckUrl" :style="duck.style" alt="">
    </div>
  </Teleport>
</template>
