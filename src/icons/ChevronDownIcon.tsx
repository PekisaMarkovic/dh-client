import { ICON_SVG_PROPS, IconProps } from "@/icons/svg-props";

// an arrow down: something opens below
const ChevronDownIcon = ({ className = "h-5 w-5" }: IconProps) => (
  <svg {...ICON_SVG_PROPS} className={className}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export default ChevronDownIcon;
