import woolTraceMockup from './mockups/mo/wooltrace.png'
import vitalPathMockup from './mockups/mo/vital-path.png'
import trafficLabMockup from './mockups/mo/traffic-lab.png'
import eCellMockup from './mockups/mo/ecell.png'
import institutionalMockup from './mockups/mo/sih-bmsit.png'
import codeRedMockup from './mockups/mo/codered26.png'
import startupPremierLeagueMockup from './mockups/mo/spl.png'
import ventureXImage from './projects/venturex.png'

export const projects = [
  { slug: 'venturex', title: 'VentureX', tags: ['Event website', 'Development'], image: ventureXImage, shape: 'wide', summary: 'A national stage for student founders to pitch their ventures directly to investors.', url: 'https://venturex26.xyz' },
  { slug: 'reward-point', title: 'Code Red 3.0', tags: ['Event website', 'Development'], image: codeRedMockup, shape: 'square', summary: 'The official Code Red 3.0 event website.', url: 'https://codered26.vercel.app' },
  { slug: 'clerk', title: 'Clerk', tags: ['Web design', 'Marketing'], image: woolTraceMockup, shape: 'wide', summary: 'A focused marketing experience for a growing product.' },
  { slug: 'stimulate', title: 'Stimulate', tags: ['Branding', 'Web design', 'Development'], image: vitalPathMockup, shape: 'square', summary: 'A lively identity and site for a creative agency.' },
  { slug: 'artem-astakhov', title: 'Artem Astakhov', tags: ['Web design', 'Development'], image: trafficLabMockup, shape: 'wide', summary: 'A personal site with a clear editorial rhythm.' },
  { slug: 'dibsy', title: 'Dibsy', tags: ['Branding', 'Platform design'], image: eCellMockup, shape: 'tall', summary: 'A distinctive identity shaped around movement and texture.' },
  { slug: 'caldera', title: 'SIH-BMSIT', tags: ['Event website', 'Development'], image: institutionalMockup, shape: 'wide', summary: 'The event website for Smart India Hackathon at BMSIT.' },
  { slug: 'startup-premier-league', title: 'Startup Premier League', tags: ['Branding', 'Web design', 'Development'], image: startupPremierLeagueMockup, shape: 'tall', summary: 'A bold event identity for Startup Premier League.' },
]
