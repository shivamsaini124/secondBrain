interface InputProps{
    divStyle?: string;
    placeholder: string;
    ref?: React.RefObject<HTMLInputElement | null>
}

const Input = (props: InputProps) => {
    return (
        <div className={`${props.divStyle}`}>
            <input ref={props.ref} className="w-full outline-0 bg-transparent" placeholder={props.placeholder}/>
        </div>
    )
}

export default Input;