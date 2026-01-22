'use client';

import { IMenuItem } from '@/types/nav';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FC } from 'react';
import { useUserContext } from '@/contexts/UserProvider';

interface IMenuItemProps {
    menuItem: IMenuItem;
    isOpen: boolean;
    onToggle: () => void;
    onCloseSidebar?: () => void;
}

const MenuItem: FC<IMenuItemProps> = ({ menuItem, isOpen, onToggle, onCloseSidebar }) => {
    const pathName = usePathname();

    const { userInfo } = useUserContext();

    const isActive =
        (menuItem?.href && pathName.includes(menuItem.href)) ||
        (menuItem?.children?.some((child) => child.href && pathName.includes(child.href)) ?? false);

    const handleClickNavItem = () => {
        if (onCloseSidebar) onCloseSidebar();
    };

    return (
        <>
            {menuItem && (
                <div className="flex flex-col">
                    {menuItem?.href ? (
                        <Link
                            href={menuItem.href}
                            className={clsx(
                                'flex items-center cursor-pointer w-full h-[50px] pl-5 transition-colors duration-300 relative',
                                isActive
                                    ? 'bg-white text-[#004D5F]'
                                    : userInfo.role === 'customer'
                                    ? 'hover:bg-[#0085A2] text-white'
                                    : 'hover:bg-[#003642] text-white'
                            )}
                            onClick={handleClickNavItem}
                        >
                            <div className={clsx('w-[6px] bg-[#F6AB00] h-[42px] absolute left-0 rounded-tr-[8px] rounded-br-[8px]', isActive ? 'block' : 'hidden')}></div>
                            <img
                                src={menuItem.icon}
                                width={6}
                                height={6}
                                alt="Menu icon"
                                className={clsx(
                                    'w-4 h-4 transition-all duration-300',
                                    isActive
                                        ? 'brightness-0 invert-[18%] sepia-[100%] saturate-[500%] hue-rotate-[160deg] contrast-[95%]'
                                        : 'brightness-0 invert'
                                )}
                            />
                            <p className="text-xl ml-3 font-lato font-medium">{menuItem.label}</p>
                        </Link>
                    ) : (
                        <div
                            className={clsx(
                                'flex items-center cursor-pointer pl-5 h-[50px] transition-colors duration-300 relative',
                                isActive
                                ? 'bg-white text-[#004D5F]'
                                : userInfo.role === 'customer'
                                ? 'hover:bg-[#0085A2] text-white'
                                : 'hover:bg-[#003642] text-white'
                            )}
                            onClick={onToggle}
                        >
                            <div className={clsx('w-[6px] bg-[#F6AB00] h-[42px] absolute left-0 rounded-tr-[8px] rounded-br-[8px]', isActive ? 'block' : 'hidden')}></div>
                            <img
                                src={menuItem.icon}
                                width={6}
                                height={6}
                                alt="Menu icon"
                                className={clsx(
                                    'w-4 h-4 transition-all duration-300',
                                    isActive
                                        ? 'brightness-0 invert-[18%] sepia-[100%] saturate-[500%] hue-rotate-[160deg] contrast-[95%]'
                                        : 'brightness-0 invert'
                                )}
                            />
                            <p className="text-xl ml-3 font-lato font-medium">{menuItem.label}</p>
                            {menuItem?.children && (
                                <button className="ml-auto pr-5" onClick={onToggle}>
                                    <img
                                        src={isOpen ? "/images/icons/ic__tick_up.svg" : "/images/icons/ic__tick_down.svg"}
                                        width={8}
                                        height={4}
                                        alt="Expand menu"
                                        className={clsx(
                                            'w-[8px] h-[4px] transition-all duration-300',
                                            isActive
                                                ? 'brightness-0 invert-[18%] sepia-[100%] saturate-[500%] hue-rotate-[160deg] contrast-[95%]'
                                                : 'brightness-0 invert'
                                        )}
                                    />
                                </button>
                            )}
                        </div>
                    )}
                    {
                        <div className={clsx('bg-[#003642]',
                            userInfo.role === 'customer' ? 'bg-[#0085A2]' : '')
                        }>
                            {isOpen && menuItem?.children?.map((child, index) => (
                                <Link
                                    key={index}
                                    href={child.href ?? '#'}
                                    onClick={handleClickNavItem}
                                    className={clsx(
                                        'flex items-center pl-6 h-[56px] mx-3 transition-colors duration-300 my-2 rounded-[6px]',
                                        child.href && pathName.includes(child.href)
                                            ? userInfo.role === 'customer'
                                                ? 'bg-[#4ca9be]'
                                                : 'bg-[#4c727a]'
                                            : userInfo.role === 'admin'
                                            ? 'hover:bg-[#4c727a]'
                                            : 'hover:bg-[#4ca9be]'
                                    )}

                                >
                                    <img
                                        src={child.icon}
                                        alt="Child menu icon"
                                        className="cursor-pointer"
                                        style={{width: '16px', height: '16px', objectFit: 'contain', marginRight: '10px'}}
                                    />
                                    <p className="text-xl font-lato font-medium">{child.label}</p>
                                </Link>
                            ))}
                        </div>
                    }

                </div>
            )}
        </>
    );
};

export default MenuItem;
