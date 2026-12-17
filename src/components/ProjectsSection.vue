<script setup>
import { useI18n } from 'vue-i18n'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import SectionHeading from './SectionHeading.vue'

const { t } = useI18n()
const imageUrl = (name) => `${import.meta.env.BASE_URL}images/projects/${name}.webp`
const projects = [
  {
    id: 'wippen',
    title: 'Wippen Score Tracker',
    year: '2024 – 2026',
    technologies: ['React', 'Chart.js', 'Bootstrap'],
    code: 'https://github.com/kristofmoons/wippen',
    live: 'https://kristofmoons.github.io/wippen/',
  },
  {
    id: 'runner',
    title: 'Runner',
    year: '2026',
    technologies: ['JavaScript', 'HTML5 Canvas'],
    code: 'https://github.com/kristofmoons/LeGame',
  },
  {
    id: 'taste-trail',
    title: 'Taste Trail',
    year: '2023',
    technologies: ['Flutter', 'Dart'],
    code: 'https://github.com/kristofmoons/flutter_ReceptenApp',
  },
  {
    id: 'repairaza',
    title: 'Repairaza',
    year: '2022',
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'Thymeleaf'],
    code: 'https://github.com/kristofmoons/repairaza',
  },
]
</script>

<template>
  <section id="projects" class="page-section projects-section">
    <SectionHeading :eyebrow="t('projects.eyebrow')" :title="t('projects.title')" :description="t('projects.description')" />
    <div class="project-grid">
      <article v-for="project in projects" :key="project.id" class="project-item">
        <img class="project-cover" :src="imageUrl(project.id)" :alt="t('projects.screenshot', { title: project.title })" width="1000" height="625" loading="lazy">
        <div class="project-copy">
          <p class="project-label">{{ t(`projects.items.${project.id}.type`) }} · {{ project.year }}</p>
          <h3>{{ project.title }}</h3>
          <p>{{ t(`projects.items.${project.id}.description`) }}</p>
          <ul class="project-technologies" :aria-label="t('projects.technologies')">
            <li v-for="technology in project.technologies" :key="technology">{{ technology }}</li>
          </ul>
          <div class="project-links">
            <a v-if="project.live" class="text-link" :href="project.live" :aria-label="`${t('projects.live')}: ${project.title}`">{{ t('projects.live') }} <span aria-hidden="true">↗</span></a>
            <a class="text-link" :href="project.code" :aria-label="`${t('projects.code')}: ${project.title}`"><FontAwesomeIcon :icon="faGithub" aria-hidden="true" /> {{ t('projects.code') }}</a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
