import BrainIcon from "../icon/BrainIcon"

interface LogoProps{
    variant: "full" | "partial";
    divStyle?: string;
}

const logoVariants = {
    "full": "flex gap-3 items-center",
    "partial": ""
}

export const Logo = ({variant, divStyle}: LogoProps) => {
    return(
        <div className={`${logoVariants[variant]} ${divStyle}`}>
            <BrainIcon size="xl" iconStyle={"text-purple-400"}/>
            {variant === "full" ?  <p className="text-2xl font-semibold">Second Brain</p> : null}
        </div>
        
    )
}