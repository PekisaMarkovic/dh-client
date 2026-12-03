import Link from "next/link";
import Heading from "@/components/core/typography/Heading";
import ChevronDownIcon from "@/icons/ChevronDownIcon";
import { ICategory } from "@/interfaces";
import { menuPathOf } from "@/modules/drinks-menu/menu-state";

// a category as a link to its page of the drinks menu (/karta-pica/rakija)
const CategoryCard = ({ category }: { category: ICategory }) => (
  <Link
    href={menuPathOf(category)}
    className="group flex h-full items-center justify-between gap-4 rounded-lg border border-brand/40 bg-background px-5 py-6 transition-colors hover:border-brand"
  >
    <Heading as="h3" size="xl" text={category.name} />
    <ChevronDownIcon className="h-5 w-5 shrink-0 -rotate-90 text-brand transition-transform group-hover:translate-x-1" />
  </Link>
);

export default CategoryCard;
