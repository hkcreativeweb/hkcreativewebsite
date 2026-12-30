import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { AeroNexaExplorer } from '@/components/AeroNexaExplorer'
import { AeroNexaGallery, type Shot } from '@/components/AeroNexaGallery'
import { aeroNexa, aeroNexaRepo } from '@/data/projects'

const CHAPTERS = [
  { title: 'Design vision', image: 'glass-terminal', text: 'Airports and aircraft that are more comfortable, efficient and sustainable: calmer terminals, cleaner cabins and less time waiting.' },
  { title: 'Interactive airport', image: 'airport-3d', text: 'A compact masterplan and a terminal that opens floor by floor, from the rail platform to the solar roof, with a route planner for different passengers.' },
  { title: 'Walk the terminal', image: 'walkin', text: 'One open 3D floor to move around, with passengers on their way in and out, security lanes, duty free, sleep pods, a separate pet area and a guided tour of the places.' },
  { title: 'Terminal maps', image: 'terminal-map', text: '2D floor plans you can search and filter, with walking routes between places and a step-free option.' },
  { title: 'Passenger journey', image: 'journey', text: 'Seven steps from drop-off to exit in pictures, comparing a conventional airport with the concept one.' },
  { title: 'Drone travel', image: 'drone-route', text: 'An idea for domestic flights by passenger drone, with London to Edinburgh, Glasgow and Paris compared against plane, train and car. Every time and energy figure rests on stated assumptions.' },
  { title: 'Drone cargo', image: 'drone-cargo', text: 'An animated cargo drone being loaded and unloaded, drawn from the 3D scene. Heavy cargo drones like this are still a concept.' },
  { title: 'Drone cabin', image: 'drone-cabin', text: 'A roomier cabin idea with floor space for luggage, a social area and features to explore by day, evening or night.' },
  { title: 'Kinetic energy', image: 'kinetic', text: 'A speculative floor network that recovers a little energy from footsteps and movement, as a small extra source with illustrative figures.' },
  { title: 'Future aircraft', image: 'takeoff', text: 'AeroNexa Nova, a blended-wing concept with rear-mounted engines, rendered at dusk, by day and at night.' },
  { title: 'Inside the aircraft', image: 'cabin', text: 'Adaptable seating, smart windows, entertainment, pet-friendly zones and a concept target of 1 Gbps Wi-Fi to every seat. No airline offers that today.' },
  { title: 'Future seat design', image: 'seat', text: 'Travel, Sleep, Work and Dining modes on a 3D seat that can be rotated, adjusted and taken apart.' },
  { title: 'Runway innovation', image: 'airport-energy', text: 'A rapid-turnaround idea for a more compact airport, with runway sensors and maintenance robots, shown as a simulation and not a certified design.' },
  { title: 'Smart operations', image: 'control-centre', text: 'A 2D control centre with energy monitoring, a robot fleet and scenarios such as heavy rain. All readings are simulated.' },
  { title: 'Sustainability', image: 'energy-flow', text: 'Solar roofs, battery storage, electric ground vehicles, aircraft charging, wind turbines and water reuse, shown as concept systems.' },
  { title: 'Design approach', image: 'night-airport', text: 'Graphite, silver and soft white with a restrained electric blue. Pictures and 3D first, short text, and speculative ideas clearly labelled.' },
]

const GALLERY: Shot[] = [
  { name: 'takeoff', caption: 'Concept aircraft lifting off at dusk', wide: true },
  { name: 'walkin', caption: 'The open terminal in 3D', wide: true },
  { name: 'drone-cabin', caption: 'Inside the drone cabin' },
  { name: 'drone-cargo', caption: 'Cargo drone being loaded' },
  { name: 'drone-route', caption: 'London to Edinburgh by drone, compared' },
  { name: 'terminal-map', caption: 'Terminal floor plan' },
  { name: 'journey', caption: 'Passenger journey, step by step' },
  { name: 'kinetic', caption: 'Kinetic energy floor explorer' },
  { name: 'terminal-cutaway', caption: 'Terminal cutaway in 3D' },
  { name: 'glass-terminal', caption: 'Aircraft charging outside the glass terminal' },
  { name: 'airport-3d', caption: 'Airport masterplan with runways and gates' },
  { name: 'cabin-render', caption: 'Future cabin concept' },
  { name: 'seat', caption: 'Future seat in the 3D viewer' },
  { name: 'control-centre', caption: 'Airport control centre', wide: true },
  { name: 'robot-fleet', caption: 'Cleaning, baggage and delivery robots' },
  { name: 'airport-energy', caption: 'Energy overlay on the 3D airport' },
  { name: 'energy-flow', caption: 'Solar, battery and charging flow' },
  { name: 'night-airport', caption: 'The airport at night' },
]

export function AeroNexaStudy() {
  return (
    <>
      <section id="explore-3d" aria-labelledby="explore-h">
        <h2 id="explore-h" className="h2 mb-2">Explore in 3D</h2>
        <p className="mb-8 text-body">These are the models from AeroNexa itself. Nothing 3D loads until you ask for it.</p>
        <AeroNexaExplorer />
      </section>

      <div className="space-y-12">
        {CHAPTERS.map((c, i) => (
          <section key={c.title} aria-labelledby={`chapter-${i}`} className="grid items-center gap-8 lg:grid-cols-12">
            <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-2' : ''}`}>
              <h2 id={`chapter-${i}`} className="h2">{c.title}</h2>
              <p className="lead mt-4">{c.text}</p>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#10141b] lg:col-span-7">
              <Image src={`/images/portfolio/aeronexa-${c.image}-1440.webp`} alt={`AeroNexa: ${c.title.toLowerCase()}`} fill sizes="(min-width: 1024px) 700px, 92vw" className="object-cover object-top" />
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="gallery-h">
        <h2 id="gallery-h" className="h2 mb-8">Project gallery</h2>
        <AeroNexaGallery shots={GALLERY} />
      </section>

      <section aria-labelledby="visit-h" className="on-dark rounded-3xl bg-[#10141b] p-8 lg:p-12">
        <h2 id="visit-h" className="h2">A speculative design concept</h2>
        <p className="mt-4 max-w-2xl text-white/80">AeroNexa is an original HKcreative concept. It is not a real airport, aircraft or product, is not affiliated with any airport or airline, and its figures are illustrative. Pictures are computer-rendered concept art and screens from the concept site.</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          {aeroNexa.url && <a href={aeroNexa.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Visit AeroNexa <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
          {aeroNexaRepo && <a href={aeroNexaRepo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">View GitHub Repository <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
          <Link href="/portfolio" className="btn btn-ghost">Back to all work</Link>
        </div>
      </section>
    </>
  )
}
