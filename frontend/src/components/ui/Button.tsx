import type {ComponentType} from "react";
import type { IconProps } from "../icon/interface";

interface ButtonProps{
    text: string;
    variant: "primary" | "secondary";
    size: "sm" | "md" | "lg";
    StartIcon?: ComponentType<IconProps>;
    EndIcon?: ComponentType<IconProps>;
    onClick?: () => void;
    fullWidth?: boolean; 
    loading?: boolean;
}

const base: string = "overflow-hidden flex justify-center items-center gap-2 cursor-pointer";
const sizeStyle = {
    "sm": "w-30 h-10 rounded-md text-sm",
    "md": "w-40 h-11 rounded-lg text-md",
    "lg": "w-128 h-12 rounded-lg text-md"
}

const variantStyle = {
    "primary": "text-purple-400 bg-purple-200",
    "secondary": "bg-purple-400 text-purple-200"
}


export const Button = (props: ButtonProps) => {
    const {text, variant, size, StartIcon, EndIcon, onClick, fullWidth, loading} = props;

    const buttonStyle = `${base} ${sizeStyle[size]} ${variantStyle[variant]} ${fullWidth ? "w-full" : ""} ${loading ? "opacity-60" : ""}`

    return(
        <button className={buttonStyle} onClick={onClick}>
            {StartIcon && <StartIcon size={size}/>}
            <p>{text}</p>
            {EndIcon && <EndIcon size={size}/>}
        </button>
    )
}