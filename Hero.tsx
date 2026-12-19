import { Users } from "lucide-react"
import Avatar from "@winkfold/avatars"
import { SkyBody } from "./SkyBody"
import { WeatherChip } from "./WeatherChip"
import { Reveal } from "./Reveal"

export function Hero() {
  return (
    <section id="top" className="relative px-6 pt-14 pb-12 lg:px-0 lg:pt-24 lg:pb-16">
      <SkyBody />
      <Reveal>
        <div className="flex items-center gap-3">
          <Avatar name="Alex A. Junior" variant="blocks" colors={["#3fbf6f"]} shape="squircle" size={44} motion="always" interactive title="Alex A. Junior" />
          <p className="text-[15px] leading-[22.5px] font-medium text-muted-foreground">I’m Alex A. Junior</p>
        </div>
      </Reveal>
      <Reveal delay={0.12}>
      <h1 className="mt-4 text-[34px] leading-[39px] font-normal tracking-[-0.02em] lg:max-w-[620px] lg:text-[40px] lg:leading-[46px]">
        <span className="text-foreground">Community builder,</span>{" "}
        <span className="inline-grid h-[30px] w-[40px] -rotate-6 place-items-center animate-[wiggle_3.2s_ease-in-out_infinite] rounded-[8px] bg-foreground align-[-4px] text-[#3fbf6f] shadow-[0_4px_10px_rgba(0,0,0,0.18)]" aria-hidden="true">
          <Users className="h-4 w-4" strokeWidth={2.5} />
        </span>{" "}
        <span className="text-subtle">bringing people together around ideas worth</span>{" "}
        <span className="inline-grid h-[28px] w-[28px] place-items-center rounded-[8px] bg-subtle align-[-3px]" aria-hidden="true">
          <span className="flex gap-[3px]">
            <span className="h-[5px] w-[3px] origin-center animate-[blink_4s_ease-in-out_infinite] rounded-full bg-background" />
            <span className="h-[5px] w-[3px] origin-center animate-[blink_4s_ease-in-out_infinite] rounded-full bg-background" />
          </span>
        </span>{" "}
        <span className="text-subtle">building.</span>
      </h1>
      </Reveal>
      <Reveal delay={0.28}>
      <p className="mt-7 max-w-[440px] text-[15px] leading-[24px] text-muted-foreground">
        I grow and run communities for tech products — from the first ten members to thriving spaces where builders learn, ship and lift each other up. Events, programs, content and the small moments that make people stay.
      </p>
      <WeatherChip />
      </Reveal>
    </section>
  )
}
