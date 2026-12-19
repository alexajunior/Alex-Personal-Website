import { Icon } from "@iconify/react"
import adobeLogo from "@iconify-icons/logos/adobe"
import tableauLogo from "@iconify-icons/logos/tableau"
import notionLogo from "@iconify-icons/logos/notion"
import githubLogo from "@iconify-icons/logos/github"
import githubIcon from "@iconify-icons/logos/github-icon"
import { assetPath } from "../lib/assetPath"

export function Clients() {
  return (
    <section aria-labelledby="clients-title" className="pb-14">
      <h2 id="clients-title" className="px-6 text-[13px] text-muted-foreground lg:px-0">Worked with</h2>
      <div className="group mt-4 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max" style={{ animation: "marquee 20s linear infinite" }}>
          <LogoList />
          <LogoList hidden />
        </div>
      </div>
    </section>
  )
}

function LogoList({ hidden = false }: { hidden?: boolean }) {
  return (
      <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10 text-[#8a8a8a] dark:text-foreground dark:[&_svg]:invert dark:[&_img]:invert [&_li]:transition-[filter,opacity] [&_li]:duration-300">
        <li className="flex shrink-0 items-center gap-2 opacity-80 grayscale hover:opacity-100 hover:grayscale-0">
          <img src="https://www.google.com/s2/favicons?domain=clay.com&sz=128" alt="" width={22} height={22} className="h-[22px] w-[22px] rounded-[5px]" onError={(e) => { e.currentTarget.hidden = true }} />
          <span className="text-[19px] font-bold tracking-[-0.04em] text-[#141414] dark:text-foreground">clay</span>
        </li>
        <li className="flex shrink-0 items-center opacity-70 grayscale hover:opacity-100 hover:grayscale-0">
          <span className="sr-only">Tableau</span>
          <Icon icon={tableauLogo} height={22} aria-hidden="true" />
        </li>
        <li className="flex shrink-0 items-center opacity-70 grayscale hover:opacity-100 hover:grayscale-0">
          <span className="sr-only">Notion</span>
          <Icon icon={notionLogo} height={24} aria-hidden="true" />
        </li>
        <li className="flex shrink-0 items-center opacity-70 grayscale hover:opacity-100 hover:grayscale-0">
          <span className="sr-only">Adobe</span>
          <Icon icon={adobeLogo} height={19} aria-hidden="true" />
        </li>
        <li className="flex shrink-0 items-center gap-2 opacity-80 grayscale hover:opacity-100 hover:grayscale-0">
          <img src="https://www.google.com/s2/favicons?domain=lvlup.vc&sz=128" alt="" width={22} height={22} className="h-[22px] w-[22px] rounded-[5px]" onError={(e) => { e.currentTarget.hidden = true }} />
          <span className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#141414] dark:text-foreground">LvlUp Ventures</span>
        </li>
        <li className="flex shrink-0 items-center gap-2 opacity-80 grayscale hover:opacity-100 hover:grayscale-0">
          <img src={assetPath("mercury-attachments/boston-square-ventures.jpg")} alt="" width={22} height={22} className="h-[22px] w-[22px] rounded-[5px]" onError={(e) => { e.currentTarget.hidden = true }} />
          <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#141414] dark:text-foreground">Boston Square Ventures</span>
        </li>
        <li className="flex shrink-0 items-center gap-2 opacity-80 grayscale hover:opacity-100 hover:grayscale-0">
          <span className="sr-only">GitHub</span>
          <Icon icon={githubIcon} width={24} height={24} aria-hidden="true" />
          <Icon icon={githubLogo} width={74} height={20} aria-hidden="true" />
        </li>
        <li className="flex shrink-0 items-center gap-2 opacity-80 grayscale hover:opacity-100 hover:grayscale-0">
          <img src="https://www.google.com/s2/favicons?domain=aws.amazon.com&sz=128" alt="" width={24} height={24} className="h-6 w-6 rounded-[5px]" onError={(e) => { e.currentTarget.hidden = true }} />
          <span className="text-[16px] font-semibold tracking-[-0.01em] text-[#141414] dark:text-foreground">AWS</span>
        </li>
        <li className="flex shrink-0 items-center gap-2 opacity-80 grayscale hover:opacity-100 hover:grayscale-0">
          <img src="https://www.google.com/s2/favicons?domain=onbraveon.tech&sz=128" alt="" width={22} height={22} className="h-[22px] w-[22px] rounded-[5px]" onError={(e) => { e.currentTarget.hidden = true }} />
          <span className="text-[16px] font-medium tracking-[-0.01em] text-[#141414] dark:text-foreground">Braveon AI</span>
        </li>
      </ul>
  )
}
