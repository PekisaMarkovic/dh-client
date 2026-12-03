import Heading from "@/components/core/typography/Heading";
import Paragraph from "@/components/core/typography/Paragraph";
import ChevronDownIcon from "@/icons/ChevronDownIcon";

type Props = {
  title: string;
  text: string;
};

// a title that opens its text with a click: a native <details>, so it works without JavaScript and Google reads the closed text
const AccordionItem = ({ title, text }: Props) => (
  <details className="group border-b border-brand/40">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
      <Heading as="h3" size="xl" text={title} />
      <ChevronDownIcon className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-180" />
    </summary>
    {/* the lines of the answer are kept as they were typed */}
    <Paragraph text={text} className="whitespace-pre-line pb-5" />
  </details>
);

export default AccordionItem;
