import ContactList from "@/components/contact-list";
import MotionText from "@/components/motion-text";
import MotionDiv from "@/components/motion-div";

export default function hero() {
  return (
    <section className="my-8 flex flex-col items-center justify-center">
      <h1 className="mb-4 text-[1.4rem] md:text-[2rem]">
        <MotionText delayOffset={0}>Hi, I&apos;m Devballav Mondal 👋</MotionText>
      </h1>
      <div className="flex items-center justify-center rounded-full border border-black/10 bg-white/70 px-5 py-3 text-sm font-medium shadow-sm backdrop-blur md:px-6 md:py-4">
        <MotionDiv>
          Full Stack Web Developer • Laravel • WordPress • PHP
        </MotionDiv>
      </div>
      <h1 className="text-center">
        <MotionDiv delayOffset={0.8}>Building scalable CMS and e-commerce systems</MotionDiv>
      </h1>
      <div className="my-12 flex w-full flex-col gap-2 text-center lg:w-[50%]">
        <MotionDiv delayOffset={1.2}>
          <p>I build practical web applications that help teams ship faster.</p>
        </MotionDiv>
        <MotionDiv delayOffset={1.4}>
          <p>
            With 2+ years of experience, I focus on Laravel, WordPress, PHP,
            REST APIs, and performance-driven maintenance work.
          </p>
        </MotionDiv>
      </div>
      <div className="my-8">
        <ContactList delayOffset={1.45} showWhenInView={false} />
      </div>
    </section>
  );
}
