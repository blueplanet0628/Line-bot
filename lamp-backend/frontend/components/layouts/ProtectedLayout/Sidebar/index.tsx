'use client';
import { useAuth } from '@/contexts';
import { logout } from '@/services';
import LoadingIndicator from '@/components/LoadingIndicator';
import clsx from 'clsx';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FC, useState, useEffect, useRef } from 'react';
import Menu from '../Menu';
import { useUserContext } from '@/contexts/UserProvider';

interface ISidebarProps {
    trigger: boolean;
    onCloseSidebar: () => void;
}

const Sidebar: FC<ISidebarProps> = ({ trigger, onCloseSidebar }) => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [collapse, setCollapse] = useState(false);
    // const { user } = useAuth();
    const menuRef = useRef<HTMLDivElement>(null);
    const sidebarRef = useRef<HTMLDivElement>(null);
    const { userInfo } = useUserContext();
    const handleLogout = async () => {
        setIsLoading(true);
        await logout();
        setIsLoading(false);
    };

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 769) {
                setCollapse(false);
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize();

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
                onCloseSidebar();
            }
        };

        if (trigger) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [trigger, onCloseSidebar]);

    return (
        <>
            <LoadingIndicator isLoading={isLoading} />
            <aside
                className={clsx(
                    'h-screen text-white lg:block hidden z-20 min-w-[224px] transition-all duration-30 fixed',
                    collapse ? 'w-[64px]' : '',
                    userInfo?.role === 'admin' ? 'bg-[#004D5F]' : 'bg-[#00A6CB]'
                )}
            >
                <div className='flex items-center justify-center mt-8'>
                    <Image
                        src='/images/page/logo.png'
                        width={110}
                        height={97}
                        alt="Logo"
                    />
                </div>
                <div className='pt-9'>
                    <Menu />
                </div>
                {
                    userInfo.role == 'admin' &&
                    <div className='flex items-center absolute bottom-8 justify-center w-full'>
                        <div className='w-[160px] h-[36px] bg-[#F6AB00] rounded-[6px] text-center font-noto font-bold text-[10px] text-white flex items-center justify-center'>管理者画面ログイン中</div>
                    </div>
                }
            </aside>
            {trigger && (
                <aside className='fixed inset-0 z-50 flex lg:hidden bg-[#004D5F] bg-opacity-30 shadow-sidebar'>
                    <div
                        ref={sidebarRef}
                        className={`h-screen relative max-h-screen overflow-y-auto bg-[#004D5F] text-white w-[75%] max-w-[224px] shadow-lg ${userInfo.role == 'admin' ? 'bg-[#004D5F]' : 'bg-[#00A6CB]'}`}
                    >
                        <div className='flex items-center justify-between pt-8 relative'>
                            <button className='absolute right-3' onClick={onCloseSidebar}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" stroke-linejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className='pt-4'>
                            <Menu />
                        </div>
                        {
                            userInfo.role == 'admin' &&
                            <div className='flex items-center absolute bottom-20 justify-center w-full'>
                                <Image
                                    src='/images/page/sidebar_mobile_logo.png'
                                    width={150}
                                    height={25}
                                    alt="Logo"
                                />
                            </div>
                        }
                    </div>
                </aside>
            )}
        </>
    );
};

export default Sidebar;
