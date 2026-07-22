// @ts-check
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import keystatic from '@keystatic/astro'
import vercel from '@astrojs/vercel'
import react from '@astrojs/react'
import markdoc from '@astrojs/markdoc'

export default defineConfig({
  adapter: vercel(),
  integrations: [starlight({
    title: 'UCSB Teaching Cleanroom',
    tagline: 'Tools, processes, and resources for the ECE TCR',
    favicon: '/favicon.svg',
    social: [
      { icon: 'github', label: 'GitHub', href: 'https://github.com/prashantUCSB' },
    ],
    customCss: ['./src/styles/custom.css'],
    lastUpdated: true,
    pagination: false,
    sidebar: [
      {
        label: 'About',
        items: [
          { label: 'Overview', slug: 'index' },
          { label: 'Facility & Access', slug: 'about/facility' },
          { label: 'Safety & Onboarding', slug: 'about/safety' },
        ],
      },
      {
        label: 'Tools',
        collapsed: false,
        items: [
          {
            label: 'Lithography',
            items: [{ label: 'MJB3 Mask Aligner', slug: 'tools/mjb3' }],
          },
          {
            label: 'Furnaces',
            items: [
              { label: 'MRL 906 HT Furnace', slug: 'tools/mrl906' },
              { label: 'Diffusion Furnace', slug: 'tools/diffusion-furnace' },
              { label: 'Strip Annealer', slug: 'tools/strip-annealer' },
            ],
          },
          {
            label: 'Deposition',
            items: [{ label: 'E-beam Evaporator', slug: 'tools/ebeam' }],
          },
          {
            label: 'Wet Process',
            items: [{ label: 'RCA / Corrosives Bench', slug: 'tools/rca-bench' }],
          },
          {
            label: 'Etch',
            items: [
              { label: 'MRC-51 Dry Etch (RIE)', slug: 'tools/mrc51' },
              { label: 'Plasma Asher', slug: 'tools/plasma-asher' },
            ],
          },
          {
            label: 'Coating',
            items: [{ label: 'Spin Coater', slug: 'tools/spin-coater' }],
          },
          {
            label: 'Characterization',
            items: [
              { label: 'Probe Station', slug: 'tools/probe-station' },
              { label: 'Profilometer', slug: 'tools/profilometer' },
            ],
          },
          {
            label: 'Metrology',
            items: [
              { label: 'Filmetrics F20', slug: 'tools/filmetrics-f20' },
              { label: 'Ellipsometer', slug: 'tools/ellipsometer' },
            ],
          },
          {
            label: 'Inspection',
            items: [{ label: 'Optical Microscope', slug: 'tools/optical-microscope' }],
          },
        ],
      },
      {
        label: 'Processes & Recipes',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'processes' },
          { label: 'nMOS Fabrication (ECE 120A)', slug: 'processes/nmos' },
          { label: 'Photolithography', slug: 'processes/lithography' },
          { label: 'Thermal Oxidation', slug: 'processes/oxidation' },
          { label: 'Wet Etch', slug: 'processes/wet-etch' },
        ],
      },
      {
        label: 'Metrology & Showcase',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'showcase' },
          { label: 'HP4145 Parameter Analyzer', slug: 'showcase/hp4145' },
          { label: 'SPC & Process Data', slug: 'showcase/spc' },
        ],
      },
    ],
  }), markdoc(), keystatic(), react()],
})