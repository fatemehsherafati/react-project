import type { FC, SVGProps } from "react";

type PropType = { icon: SVGProps<SVGSVGElement> };

const Icon: FC<PropType> = (props) => {
  const { icon } = props;
  return <>{icon}</>;
};
export default Icon;
