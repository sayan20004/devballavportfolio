import ContactList from "@/components/contact-list";
import MotionDiv from "@/components/motion-div";

export default function contact() {
  return (
    <section
      className="my-4 mb-28 flex flex-col items-center gap-5 text-center md:mt-8"
      id="contact"
    >
      <MotionDiv>
        <h2>Contact</h2>
      </MotionDiv>
      <MotionDiv>
        <p>
          If you need a Laravel, WordPress, or PHP developer for backend work,
          CMS builds, or website maintenance, I&apos;m open to new projects and
          opportunities.
        </p>
      </MotionDiv>
      <ContactList />
    </section>
  );
}
