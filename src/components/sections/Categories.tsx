import SectionTitle from "@/components/core/typography/SectionTitle";
import CategoryCard from "@/components/drinks/CategoryCard";
import { ICategoriesSection } from "@/interfaces";
import { text } from "@/lib/site";

// "categories": the categories the admin picked in the dashboard; left out when none of them has drinks
const Categories = ({ section }: { section: ICategoriesSection }) => {
  if (!section.categories?.length) return null;

  return (
    <section className="bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20">
        {text(section.title) && <SectionTitle text={text(section.title)} />}
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {section.categories.map((category) => (
            <li key={category.categoryId}>
              <CategoryCard category={category} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Categories;
