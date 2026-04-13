import CoolPortraitCard from "@/components/cool-portrait-card";
import MotionDiv from "@/components/motion-div";
import Image from "next/image";

export default function about() {
  return (
    <section
      id="about"
      className="mx-auto my-16 flex flex-col items-center justify-center gap-4 px-2 md:my-20  md:max-w-full lg:flex-row lg:items-start lg:gap-16"
    >
      <div className="order-2 lg:order-1 lg:w-2/3">
        <MotionDiv delayOffset={0.2}>
          <h2 className="mb-3 w-full text-center md:mb-6">About Me</h2>
        </MotionDiv>
        <article className="flex flex-col gap-4">
          <MotionDiv delayOffset={0.4}>
            <p>
              I&apos;m Devballav Mondal, a Full Stack Web Developer based in
              Contai, West Bengal, India. I have 2+ years of experience building
              scalable web applications with <b>Laravel</b>, <b>WordPress</b>,
              and <b>PHP</b>.
            </p>
          </MotionDiv>
          <MotionDiv delayOffset={0.5}>
            <p>
              My work focuses on custom CMS platforms, e-commerce features,
              REST API integrations, database optimization, and website
              maintenance. I care about clean architecture, maintainable code,
              and fast, responsive user experiences.
            </p>
          </MotionDiv>
          <MotionDiv delayOffset={0.6}>
            <p>
              Recent experience includes Laravel and WordPress development at
              Techinnovator Solutions Pvt Ltd and PHP development at Euphoria
              GenX, alongside projects in custom CMS, Shopify-integrated
              e-commerce, and responsive business websites.
            </p>
          </MotionDiv>
          <MotionDiv delayOffset={0.7}>
            <div className="grid gap-3 pt-2 md:grid-cols-3">
              <div className="rounded-xl border border-black/10 bg-white/70 p-4 text-left shadow-sm backdrop-blur">
                <p className="text-sm uppercase tracking-[0.18em] text-black/60">
                  Focus
                </p>
                <p className="mt-2 font-medium">Laravel, WordPress, PHP</p>
              </div>
              <div className="rounded-xl border border-black/10 bg-white/70 p-4 text-left shadow-sm backdrop-blur">
                <p className="text-sm uppercase tracking-[0.18em] text-black/60">
                  Strength
                </p>
                <p className="mt-2 font-medium">CMS, APIs, optimization</p>
              </div>
              <div className="rounded-xl border border-black/10 bg-white/70 p-4 text-left shadow-sm backdrop-blur">
                <p className="text-sm uppercase tracking-[0.18em] text-black/60">
                  Education
                </p>
                <p className="mt-2 font-medium">Diploma in CSE</p>
              </div>
            </div>
          </MotionDiv>
        </article>
      </div>
      <div className="lg:order-2 lg:w-1/3">
        <MotionDiv delayOffset={0.4}>
          <CoolPortraitCard className="hidden lg:block">
            <Image
              src="/photo.jpeg"
              alt="Devballav Mondal portrait"
              width={350}
              height={420}
              className="w-[350px] min-w-[300px] rounded-xl object-cover shadow-lg"
              priority
            />
          </CoolPortraitCard>
        </MotionDiv>
      </div>
    </section>
  );
}
