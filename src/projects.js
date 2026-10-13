import woolTraceMockup from './mockups/mo/wooltrace.png'
import vitalPathMockup from './mockups/mo/vital-path.png'
import trafficLabMockup from './mockups/mo/traffic-lab.png'
import eCellMockup from './mockups/mo/ecell.png'
import institutionalMockup from './mockups/mo/sih-bmsit.png'
import codeRedMockup from './mockups/mo/codered26.png'
import startupPremierLeagueMockup from './mockups/mo/spl.png'

// Existing project order, labels, and layout; only the artwork is local.
export const projects = [
  { slug: 'clerk', title: 'Clerk', tags: ['Web design', 'Marketing'], image: woolTraceMockup, shape: 'wide', summary: 'A focused marketing experience for a growing product.' },
  { slug: 'stimulate', title: 'Stimulate', tags: ['Branding', 'Web design', 'Development'], image: vitalPathMockup, shape: 'square', summary: 'A lively identity and site for a creative agency.' },
  { slug: 'artem-astakhov', title: 'Artem Astakhov', tags: ['Web design', 'Development'], image: trafficLabMockup, shape: 'wide', summary: 'A personal site with a clear editorial rhythm.' },
  { slug: 'reward-point', title: 'Reward Point', tags: ['Branding', 'Platform design'], image: codeRedMockup, shape: 'square', summary: 'A bold visual language for a rewards platform.' },
  { slug: 'dibsy', title: 'Dibsy', tags: ['Branding', 'Platform design'], image: eCellMockup, shape: 'tall', summary: 'A distinctive identity shaped around movement and texture.' },
  { slug: 'caldera', title: 'Caldera', tags: ['Branding', 'Platform design'], image: institutionalMockup, shape: 'wide', summary: 'A vibrant system for an ambitious technology company.' },
  { slug: 'startup-premier-league', title: 'Startup Premier League', tags: ['Branding', 'Web design', 'Development'], image: startupPremierLeagueMockup, shape: 'tall', summary: 'A bold event identity for Startup Premier League.' },
]
