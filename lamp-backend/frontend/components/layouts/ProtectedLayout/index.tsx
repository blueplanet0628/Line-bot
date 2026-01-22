import { FC, ReactNode, useState } from 'react';
import Image from 'next/image';
import Sidebar from './Sidebar';
import { useUserContext } from '@/contexts/UserProvider';
import UserProfileDropdown from '@/components/UserProfileDropDown';
import StoresDropDown from '@/components/StoresDropDown';
import { useAuth } from '@/contexts';

interface IProtectedLayoutProps {
    children: ReactNode;
}

export const ProtectedLayout: FC<IProtectedLayoutProps> = ({ children }) => {
    const [menuTrigger, setMenuTrigger] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const { user } = useAuth();
    console.log("user", user)
    const handleTrigger = () => {
        setMenuTrigger(!menuTrigger);
    };

    return (
        <div className='relative flex flex-col lg:overflow-hidden lg:flex-row'>
            <Sidebar trigger={menuTrigger} onCloseSidebar={() => setMenuTrigger(false)} />
            <div className='w-full lg:pl-[224px]'>
                <nav className=' bg-[#E7F8FC] z-10 h-[80px] border-b border-gray-300 shadow-nav w-full lg:block hidden'>
                    <div className='px-8 flex justify-between items-center h-full'>
                        <div className='flex items-center gap-4'>
                            <StoresDropDown />
                        </div>
                        <div className='flex items-center gap-4'>
                            <div className='text-right md:block hidden'>
                                <p className='font-noto font-medium text-[12px] text-[#06272D]'>{user?.userName}</p>
                                <p className='font-noto font-medium text-[12px] text-[#A6B3B5]'>{user?.role}</p>
                            </div>
                            {/* <Image
                                src='/images/icons/ic__user_profile.svg'
                                width={40}
                                height={40}
                                alt="Avatar"
                                className="rounded-full"
                            /> */}
                             <UserProfileDropdown  />
                        </div>
                    </div>
                </nav>
                <nav className={`z-10 h-[80px] border-b border-gray-300 w-full lg:hidden block shadow-nav ${user?.role == 'admin'? 'bg-[#004D5F]' : 'bg-[#00A6CB]'}` }>
                    <div className='px-8 flex justify-between items-center h-full'>
                        <div className='flex items-center justify-between w-full'>
                            <Image
                                src='/images/icons/ic__hamberger.svg'
                                width={32}
                                height={28}
                                alt="Menu"
                                className="cursor-pointer xs:w-[32px] xs:h-[28px] w-[25px] h-[20px]"
                                onClick={handleTrigger}
                            />
                            <Image
                                src='/images/page/nav_brand.svg'
                                width={225}
                                height={56}
                                alt="Logo"
                                className='xs:w-[225px] xs:h-[56px] w-[150px] h-[40px]'
                            />
                            <div className='flex items-center xs:gap-4 gap-2'>
                                <Image
                                    src='/images/icons/ic__nav_user_brand.svg'
                                    width={36}
                                    height={30}
                                    alt="Avatar"
                                    className="xs:w-[36px] xs:h-[30px] w-[30px] h-[25px]"
                                />
                                <UserProfileDropdown />
                            </div>
                        </div>
                    </div>
                </nav>
                <main className={`w-full overflow-y-auto py-6 md:px-10 px-4 h-full
                    ${user?.role === 'admin' ? 'bg-[#F5F5F5]' : 'bg-[#f8f8fb]'}`}
                >
                    {children}
                </main>
            </div>
        </div>
    );
};
