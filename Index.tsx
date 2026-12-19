import { MotionConfig } from "framer-motion"
import { Header } from "./Header"
import { Hero } from "./Hero"
import { Clients } from "./Clients"
import { Work } from "./Work"
import { Lab } from "./Lab"
import { Experience } from "./Experience"
import { Events } from "./Events"
import { Conferences } from "./Conferences"
import { Writing } from "./Writing"
import { Contact } from "./Contact"
import { Reveal } from "./Reveal"
import { About } from "./About"
import { Assistant } from "./Assistant"
import { SideRail } from "./SideRail"
import { Toast } from "./Toast"
import { WeatherEffects } from "./WeatherEffects"
import { Sea } from "./Sea"

export default function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen overflow-x-clip bg-background text-foreground">
        <WeatherEffects />
        <Header />
        <SideRail />
        <div className="relative z-[2] mx-auto max-w-[640px] lg:mx-0 lg:ml-[260px] lg:max-w-[760px] xl:ml-[300px]">
          <Hero />
          <Reveal delay={0.45}>
            <Clients />
          </Reveal>
          <Work />
          <About />
          <Reveal>
            <Lab />
          </Reveal>
          <Reveal>
            <Experience />
          </Reveal>
          <Reveal>
            <Events />
          </Reveal>
          <Reveal>
            <Conferences />
          </Reveal>
          <Reveal>
            <Writing />
          </Reveal>
          <Reveal>
            <Contact />
          </Reveal>
        </div>
        <Sea />
        <Assistant />
        <Toast />
      </main>
    </MotionConfig>
  )
}

