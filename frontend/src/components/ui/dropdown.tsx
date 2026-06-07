interface DropdownProps{
    divStyle?: string;
    options: string[]
    setOption:React.Dispatch<React.SetStateAction<string>>
}

const Dropdown = (props: DropdownProps) => {
    return (
        <div className={`${props.divStyle}`}>
            <select className={"w-full outline-0"} onChange={((e) => props.setOption(e.target.value))}>
                {props.options.map((option, i) => {
                    return <option className="" value={option} key={i}>{option}</option>
                })}
            </select>
        </div>
    )
}

export default Dropdown;