'use client';

import React from 'react';
import Image from 'next/image';

type CommonProps = {
    label?: string;
    name: string;
    className?: string;
    placeholder?: string;
    tickWidth?: number
};

type TextInputProps = CommonProps & {
    type: 'text' | 'password' | 'email' | 'input';
    value: string;
    setValue: (val: string) => void;
};

type CheckboxInputProps = CommonProps & {
    type: 'checkbox';
    value: boolean;
    setValue: (val: boolean) => void;
};

type InputType = TextInputProps | CheckboxInputProps;

const Input: React.FC<InputType> = (props) => {
    const { label, type, name, className = '', placeholder, tickWidth=5 } = props;

    return (
        <div className=''>
            {label && (
                <label htmlFor={name} className='text-[#444444] font-noto font-medium text-[14px] mb-2'>
                    {label}
                </label>
            )}
            {type === 'checkbox' ? (
                <div className="relative flex items-center">
                    <input
                        id={name}
                        type={type}
                        checked={props.value}
                        onChange={(e) => props.setValue(e.target.checked)}
                        className="opacity-0 absolute cursor-pointer"
                    />
                    <div
                        className={` bg-white border-[2px]  transition-all duration-300 text-center justify-center flex ${className} ${props.value ? 'bg-[#00A6CB] rounded-[2px] border-[#00A6CB]' : 'bg-[#E7F8FC] border-[#CAD9DC] rounded-[1px]'}`}
                    >
                        {props.value && (
                            <Image src='images/icons/ic__checkbox_tick.svg' width={tickWidth} height={3} alt='' />

                        )}
                    </div>
                </div>
            ) : (
                <input
                    id={name}
                    type={type}
                    value={props.value}
                    placeholder={placeholder}
                    onChange={(e) => props.setValue(e.target.value)}
                    className={`w-full font-sans border-[1px] border-[#CCC] hover:border-[#00A6CB] focus:border-[#00A6CB] duration-300 transition-all rounded-[7px] outline-none text-[#667085] text-xl py-[7px] px-[12px] ${className}`}
                />
            )}
        </div>
    );
};

export default Input;
