import { MotionConfig } from "framer-motion"
import { Header } from "../components/Header"
import { Hero } from "../components/Hero"
import { Clients } from "../components/Clients"
import { Work } from "../components/Work"
import { Lab } from "../components/Lab"
import { Experience } from "../components/Experience"
import { Events } from "../components/Events"
import { Conferences } from "../components/Conferences"
import { Writing } from "../components/Writing"
import { Contact } from "../components/Contact"
import { Reveal } from "../components/Reveal"
import { About } from "../components/About"
import { Assistant } from "../components/Assistant"
import { SideRail } from "../components/SideRail"
import { Toast } from "../components/Toast"
import { WeatherEffects } from "../components/WeatherEffects"
import { Sea } from "../components/Sea"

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
