import { AssetFrame } from "@/components/AssetFrame";
import { OutboundLink } from "@/components/OutboundLink";
import { SectionIntro } from "@/components/SectionIntro";
import { assets } from "@/data/assets";
import { nextSteps } from "@/data/actions";

export function NextSteps() {
  const background = assets.backgroundEnquire;

  return (
    <section id="enquire" className="relative scroll-mt-36 overflow-hidden bg-ink py-20 text-paper md:py-28">
      {background.src ? (
        <>
          <AssetFrame assetKey="backgroundEnquire" fit="cover" sizes="100vw" />
          <div className="absolute inset-0 bg-ink/80" aria-hidden="true" />
        </>
      ) : null}
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionIntro stage="Enquire" title="A clear next step." tone="dark">
          <p>
            Each action leaves this concept and opens a page on CFAO Mobility Kenya. The quotation action uses the contact page because a dedicated Hilux quotation address was not verified.
          </p>
        </SectionIntro>
        <ol className="mt-14 divide-y divide-line-dark border-y border-line-dark">
          {nextSteps.map((step, index) => (
            <li key={step.id} className="grid gap-4 py-8 md:grid-cols-[8rem_minmax(0,1fr)_auto] md:items-end md:gap-8">
              <p className="font-display text-4xl text-accent">0{index + 1}</p>
              <div>
                <h3 className="font-display text-3xl tracking-tight md:text-4xl">{step.title}</h3>
                <p className="mt-3 max-w-xl text-base leading-7 text-paper/70">{step.body}</p>
              </div>
              <OutboundLink href={step.href} event={step.event} className="btn btn-secondary w-full md:w-auto">
                {step.action}
              </OutboundLink>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
