import React, { useState, useEffect, useRef } from 'react';

interface SelectProps {
    label?: string;
    name: string;
    className?: string;
    options: { value: string; label: string }[];
    value: string;
    optionClass?: string;
    setValue: (value: string) => void;
}

const Select: React.FC<SelectProps> = ({ label, name, className = '', options, optionClass, value, setValue }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const toggleDropdown = () => setIsOpen(!isOpen);

    const handleOptionClick = (value: string) => {
        setValue(value);
        setIsOpen(false);
    };

    return (
        <div className="w-full relative">
            {label && (
                <label htmlFor={name} className="text-lg text-white">
                    {label}
                </label>
            )}
            <div className={`relative ${className}`} ref={dropdownRef}>
                <div
                    id={name}
                    className={`w-full font-sans border-[1px] rounded-[4px] min-w-[110px]
                        hover:border-[#00A6CB] focus:border-[#00A6CB] duration-300
                        transition-all outline-none bg-white cursor-pointer ${className}`}
                    onClick={toggleDropdown}
                >
                    <p className="text-center h-full font-noto font-normal text-[12px] text-[#444444] flex items-center justify-center">
                        {options.find(option => option.value === value)?.label}
                    </p>
                </div>

                {isOpen && (
                    <div className={`absolute bg-[#E7F8FC] min-w-[110px] border-[1px] border-[#00A6CB] mt-1 overflow-y-auto z-[5000] rounded-[4px] py-[12px] pl-[10px] pr-[10px] top-full right-0 ${optionClass}`}>
                        {options.map((option) => (
                            <div
                                key={option.value}
                                onClick={() => handleOptionClick(option.value)}
                                className={`px-[10px] rounded-[4px] mb-1 py-[4px] cursor-pointer text-[12px] font-noto font-normal text-[#444444] hover:bg-[#00A6CB] hover:text-white ${value === option.value ? 'bg-[#00A6CB] text-white' : ''}`}
                            >
                                {option.label}
                            </div>
                        ))}
                    </div>
                )}

                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none mt-[1px]">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path opacity="0.5" d="M9 1L5 5L1 1" stroke="#004D5F" strokeLinecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default Select;
