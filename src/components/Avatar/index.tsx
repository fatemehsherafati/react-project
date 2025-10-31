import type { FC } from "react";

type PropType = { src: string };

const Avatar: FC<PropType> = (props) => {
  const { src } = props;
  return (
    <div className="flex w-10 h-10 border rounded-full border-white">
      <img src={src} alt="avatar image" />
    </div>
  );
};
export default Avatar;
