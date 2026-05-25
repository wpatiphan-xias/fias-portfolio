<script setup lang="ts">
  import dayjs from 'dayjs'

  interface Experience {
    title: string
    growing: string[] | null
    company: string
    period: {
      start: string
      end: string
    }
    description: string
    link: string | null
    tags: string[]
  }
  const mouseX = ref<number>(0)
  const mouseY = ref<number>(0)
  const activeSection = ref<string>('about')
  const navBar = ref<{ name: string; link: string; label: string }[]>([
    { name: 'about', link: '#about', label: 'About' },
    { name: 'experience', link: '#experience', label: 'Experience' },
    // { name: 'freelance', link: '#freelance', label: 'Freelance' },
    { name: 'projects', link: '#projects', label: 'Projects' },
    { name: 'blogs', link: '#blogs', label: 'Blogs' },
  ])

  const socials = ref<{ name: string; link: string; icon: string }[]>([
    { name: 'github', link: 'https://github.com/wpatiphan-xias', icon: 'local-i:github' },
    { name: 'linkedin', link: 'https://www.linkedin.com/in/wpatiphan', icon: 'local-i:linked-in' },
    { name: 'instagram', link: 'https://www.instagram.com/fs.ptx', icon: 'local-i:instagram' },
  ])

  const experiences = ref<Experience[]>([
    {
      title: 'Senior Fullstack Engineer',
      growing: ['Fullstack Engineer'],
      company: 'RealSmart',
      period: {
        start: '2023-03-01',
        end: 'present',
      },
      description:
        'Leading technical modernization at RealSmart, I drive the engineering of high-concurrency systems for the financial and healthcare sectors. By architecting robust data structures and implementing modern standards like NestJS and TypeScript, I bridge the gap between complex backend logic and polished user interfaces. My mission is to ensure that every system I build is not only high-performing and scalable but also remains true to a design-first mindset, from the initial schema to the final pixel.',
      link: 'https://www.realsmart.co.th',
      tags: [
        'Nuxt.js',
        'Node.js',
        'Typescript',
        'Javascript',
        'Wordpress',
        'PHP',
        'HTML & CSS',
        'Tailwindcss',
        'Laravel',
        'Nest.js',
        'SQL',
        'MongoDB',
        'Docker',
        'SCSS',
      ],
    },
    {
      title: 'Fullstack Engineer',
      growing: null,
      company: 'IGENCO',
      period: {
        start: '2021-03-01',
        end: '2023-02-01',
      },
      description:
        'At IGENCO, I focused on modernizing the Enterprise experience. I architected scalable ERP suites while spearheading an end-to-end UI/UX redesign that significantly lowered operational complexity for users. By optimizing database schemas and server-side logic, I ensured that these systems remained fast and reliable even under heavy traffic—bridging the gap between robust government-grade infrastructure and modern, user-centric design.',
      link: 'https://www.igenco.co.th/index.php/th',
      tags: [
        'Vue.js',
        'Node.js',
        'Laravel',
        'SQL Server',
        'Javascript',
        'React Native',
        'PHP',
        'JQuery',
        'HTML & CSS',
        'Figma',
        'AdobeXD',
        'SCSS',
      ],
    },
    {
      title: 'Frontend Engineer',
      growing: null,
      company: 'WorkMotion Creative',
      period: {
        start: '2018-12-01',
        end: '2019-03-01',
      },
      description:
        'Starting at WorkMotion Creative, I honed my expertise in UX/UI Design and high-fidelity prototyping. My work centered on building strong digital footprints for corporate brands, blending aesthetic identity with modern web implementation. This early exposure to Figma and design thinking continues to shape my ability to deliver pixel-perfect, user-centric products in every project I touch today.',
      link: 'https://workmotion.co.th',
      tags: [
        'Node.js',
        'PHP',
        'Photoshop',
        'AdobeXD',
        'Laravel',
        'SCSS',
        'Illustrator',
        'HTML & CSS',
        'Javascript',
      ],
    },
    {
      title: 'Fullstack Hybrid Engineer',
      growing: null,
      company: 'Freelance',
      period: {
        start: '2023-03-01',
        end: 'present',
      },
      description:
        'As a freelance developer, I provide Full-Cycle Product Design for clients who need both technical depth and design excellence. I’ve engineered custom ERP and Modular HR systems that simplify administrative complexities through robust backend logic and thoughtful UX. A key specialty of mine is Data Visualization, where I build interactive, high-performance dashboards that turn raw data into intuitive insights. By handling every stage—from the first wireframe to the final deployment I ensure that every system is as technically scalable as it is aesthetically polished, from the schema to the final pixel.',
      link: null,
      tags: [
        'Vue.js',
        'Nuxt.js',
        'React.js',
        'Next.js',
        'Node.js',
        'Laravel',
        'SQL',
        'Javascript',
        'Typescript',
        'PHP',
        'JQuery',
        'HTML & CSS',
        'SCSS',
        'Tailwindcss',
        'Nest.js',
        'Figma',
        'AdobeXD',
      ],
    },
  ])
  onMounted(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeSection.value = entry.target.id
          }
        })
      },
      {
        rootMargin: '-40% 0px -60% 0px',
      }
    )

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section)
    })
    window.addEventListener('mousemove', handleMouseMove)
    onUnmounted(() => {
      observer.disconnect()
    })
  })
  onUnmounted(() => {
    window.removeEventListener('mousemove', handleMouseMove)
  })
  const handleMouseMove = (e: MouseEvent) => {
    mouseX.value = e.clientX
    mouseY.value = e.clientY
  }
</script>

<template>
  <div
    class="relative mx-auto min-h-screen max-w-7xl px-6 py-12 font-sans transition-colors duration-300 md:px-8 md:py-16 lg:py-0"
  >
    <div
      class="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      :style="`background: radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(0, 220, 130, 0.08), transparent 80%);`"
    />
    <div class="lg:flex lg:justify-between lg:gap-4">
      <div
        class="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-24"
      >
        <div class="flex flex-col gap-16">
          <div>
            <h1 class="text-default mb-4 text-5xl font-bold tracking-tight">Patiphan Wannasuth</h1>
            <h3 class="text-primary text-xl font-medium">Senior Fullstack Engineer</h3>
            <h3 class="text-muted mt-1 text-base">
              Specialized in Nuxt & Node Hybrid Architecture
            </h3>
            <p class="text-muted mt-6 max-w-xs text-sm leading-relaxed">
              Bridging the gap between <span class="text-default font-medium">design</span> and
              <span class="text-default font-medium">logic</span>: I engineer high-performance
              systems from the database schema to the final pixel.
            </p>
          </div>

          <div class="hidden lg:block">
            <ul class="w-max space-y-1">
              <li v-for="menu in navBar" :key="menu.name">
                <a
                  :href="menu.link"
                  class="group flex items-center py-2 text-xs font-bold tracking-widest uppercase transition-all"
                  :class="
                    activeSection === menu.name ? 'text-default' : 'text-muted hover:text-default'
                  "
                >
                  <span
                    class="mr-4 h-px transition-all duration-300"
                    :class="
                      activeSection === menu.name
                        ? 'bg-default w-16'
                        : 'bg-muted group-hover:bg-default w-8 group-hover:w-16'
                    "
                  />
                  {{ menu.label }}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <ul class="social mt-8 ml-1 flex items-center gap-5">
          <li v-for="social in socials" :key="social.name" :name="social.name" class="shrink-0">
            <a :href="social.link" class="text-muted hover:text-primary transition-colors">
              <Icon :name="social.icon" size="24" />
            </a>
          </li>
        </ul>
      </div>

      <div class="space-y-24 pt-24 lg:w-[56%] lg:py-24">
        <section id="about" class="scroll-mt-24">
          <div class="text-muted space-y-6 text-sm leading-relaxed">
            <p>
              I’m a Senior Fullstack Engineer who builds at the intersection of design and logic. I
              believe in a simple philosophy:
              <span class="text-default font-medium">"If not now, when?"</span> a mindset that
              drives me to learn fast and build even faster.
            </p>

            <div
              class="space-y-4 rounded-xl border border-white/5 bg-white/5 p-6 shadow-lg backdrop-blur-md"
            >
              <p class="text-default text-base font-semibold">My Journey</p>
              <ul class="space-y-3">
                <li class="flex gap-3">
                  <span class="text-primary mt-1 text-xs">•</span>
                  <span>
                    <strong class="text-default font-medium">From Design to Architecture:</strong>
                    I started in the fast-paced world of software houses, designing and building ERP
                    systems for government agencies. Today, at RealSmart, I’ve evolved from a
                    hands-on designer into a Technical Lead, architecting scalable systems and
                    leading our migration to modern stacks like TypeScript, NestJS, and Tailwind
                    CSS.</span
                  >
                </li>
                <li class="flex gap-3">
                  <span class="text-primary mt-1 text-xs">•</span>
                  <span
                    ><strong class="text-default font-medium">The Best of Both Worlds:</strong>
                    Having worked in both gritty software houses and large corporate environments, I
                    understand the balance between rapid delivery and long-term system
                    stability.</span
                  >
                </li>
                <li class="flex gap-3">
                  <span class="text-primary mt-1 text-xs">•</span>
                  <span
                    ><strong class="text-default font-medium">Solo Architect:</strong> Outside my
                    9-to-5, I run a freelance practice where I handle everything from initial UX
                    strategy to final deployment, and I share my learnings through dev
                    blogging.</span
                  >
                </li>
              </ul>
            </div>
            <p>
              Beyond the code, when I'm not optimizing schemas, you’ll find me on a basketball
              court, cruising on a skateboard, or traveling. I’m always chasing new technologies and
              new experiences.
            </p>
          </div>
        </section>

        <section id="experience" class="scroll-mt-24">
          <ol class="group/list space-y-4">
            <li v-for="(experience, index) in experiences" :key="index">
              <a
                v-if="experience.link !== null"
                :href="experience.link"
                target="_blank"
                class="group-hover:shadow-primary/10 relative grid cursor-pointer grid-cols-1 gap-4 rounded-2xl border border-transparent p-6 transition-all duration-300 ease-out group-hover/list:opacity-50 hover:-translate-y-1 hover:border-white/10 hover:bg-white/5 hover:opacity-100! hover:shadow-2xl hover:backdrop-blur-md sm:grid-cols-8"
              >
                <div class="mt-1 flex gap-1 sm:col-span-2">
                  <span
                    class="text-muted group-hover:text-default text-xs font-semibold tracking-wider uppercase transition-colors"
                  >
                    <div class="inline-block">
                      {{ dayjs(experience.period.start).format('MMM YYYY') }}
                    </div>
                    -
                    <div class="inline-block">
                      {{
                        experience.period.end === 'present'
                          ? 'PRESENT'
                          : dayjs(experience.period.end).format('MMM YYYY')
                      }}
                    </div>
                  </span>
                </div>
                <div class="sm:col-span-6">
                  <h3
                    class="text-default group-hover:text-primary flex items-center text-lg font-semibold transition-colors duration-300"
                  >
                    {{ experience.title }}
                    <span class="text-muted mx-2 font-normal">•</span>
                    {{ experience.company }}
                    <Icon
                      name="local-i:link-out"
                      class="text-primary ml-2 translate-x-2 -translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                    />
                  </h3>
                  <div v-if="experience.growing !== null" class="mt-1">
                    <p
                      v-for="position in experience.growing"
                      :key="position"
                      class="text-muted text-sm font-medium"
                    >
                      {{ position }}
                    </p>
                  </div>
                  <p
                    class="text-muted group-hover:text-default/80 py-3 text-sm leading-relaxed transition-colors"
                  >
                    {{ experience.description }}
                  </p>
                  <ol class="mt-2 flex flex-wrap gap-2">
                    <li v-for="tag in experience.tags" :key="tag">
                      <Tags :label="tag" />
                    </li>
                  </ol>
                </div>
              </a>
            </li>
          </ol>
        </section>
        <section id="projects" class="scroll-mt-24">
          <div
            class="group hover:shadow-primary/5 relative flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/5 bg-white/5 p-16 text-center backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-white/10 hover:shadow-2xl"
          >
            <div
              class="bg-primary/10 text-primary flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
            >
              <Icon name="ph:code-bold" size="28" class="animate-pulse" />
            </div>

            <h3 class="text-default text-xl font-semibold tracking-tight">Compiling Projects...</h3>
            <p class="text-muted max-w-sm text-sm leading-relaxed">
              I'm currently polishing the pixels and optimizing the queries for my case studies.
              Real-world applications are dropping here soon.
            </p>
          </div>
        </section>

        <section id="blogs" class="scroll-mt-24">
          <div
            class="group hover:shadow-primary/5 relative flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/5 bg-white/5 p-16 text-center backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-white/10 hover:shadow-2xl"
          >
            <div
              class="bg-primary/10 text-primary flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
            >
              <Icon name="ph:keyboard-bold" size="28" />
            </div>

            <h3 class="text-default text-xl font-semibold tracking-tight">Drafting Thoughts</h3>
            <p class="text-muted max-w-sm text-sm leading-relaxed">
              Documenting my journey through Nuxt, Node.js, and system architecture. The first batch
              of articles is in the pipeline.
            </p>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
