import type { ComponentType } from "react";
import { Logo } from "./Logo"
import type { IconProps } from "../icon/interface";

interface SidebarProps{
    buttons: SidebarButtonProps[]
}

export const Sidebar = (props: SidebarProps) => {
  return (
    <div className='bg-white w-md border-r-2 border-r-gray-400 p-5'>
      <Logo variant="full" divStyle="mb-12"/>
      {props.buttons.map((e, i) => <SidebarButton key={i} Icon={e.Icon} text={e.text} onClick={e.onClick} divStyle={e.divStyle}/>)}

    </div>
  )
}

interface SidebarButtonProps{
    divStyle?: string;
    Icon: ComponentType<IconProps>;
    text: string;
    onClick?: () => void;
}

const SidebarButton = ({Icon, text, divStyle, onClick}: SidebarButtonProps) => {
    return (
        <div className={`${divStyle} flex gap-3 mb-3 px-3 py-2 items-center text-gray-600 rounded-lg hover:bg-gray-400 cursor-pointer`} onClick={onClick}>
            <Icon size="md"/>
            <p>{text}</p>
        </div>
    )
}
