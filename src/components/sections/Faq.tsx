import AccordionItem from "@/components/core/accordion/AccordionItem";
import SectionTitle from "@/components/core/typography/SectionTitle";
import { IFaqSection } from "@/interfaces";
import { text } from "@/lib/site";

// "faq": the questions of the dashboard, each opens its answer
const Faq = ({ section }: { section: IFaqSection }) => {
  if (!section.faq?.length) return null;

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-16">
        {text(section.title) && <SectionTitle text={text(section.title)} className="mb-6" />}
        {section.faq.map((item, index) => (
          <AccordionItem key={index} title={item.question} text={item.answer} />
        ))}
      </div>
    </section>
  );
};

export default Faq;
