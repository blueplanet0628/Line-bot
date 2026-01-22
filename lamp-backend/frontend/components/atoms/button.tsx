type ButtonType = {
    className?: string;
    label: string;
    onClick: () => void;
    icon?: string;
    iconSize?: string;
};

const Button = ({ label, className, onClick, icon, iconSize }: ButtonType) => {
    return (
        <button className={`flex items-center gap-2 ${className}`} onClick={onClick}>
            {icon && <img src={icon} alt="icon" className={` ${iconSize}`} />}
            <span>{label}</span>
        </button>
    );
};

export default Button;
