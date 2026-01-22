import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { PATH } from '@/constants';

interface DropdownItem {
  label: string;
  icon: string;
  onClick: () => void;
}

const UserProfileDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // LogOut function
  const logOut = () => {
    localStorage.clear();
    window.location.href = PATH.LOGIN;
  };

  const menuItems: DropdownItem[] = [
    {
      label: 'プラン管理',
      icon: '/images/icons/button/icon_button_plan_management.svg',
      onClick: () => alert('プラン管理'),
    },
    {
      label: 'ログアウト',
      icon: '/images/icons/button/icon_button_logout.svg',
      onClick: logOut,
    },
    {
      label: 'プロフィール編集',
      icon: '/images/icons/button/icon_button_profileedit.svg',
      onClick: () => alert('プロフィール編集'),
    },
  ];

  const toggleDropdown = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(true);
      }
      if (
        dropdownRef.current && !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current && !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative inline-block" ref={buttonRef}>
      <Image
        src='/images/icons/ic__user_profile.svg'
        width={40}
        height={40}
        alt="Avatar"
        className="rounded-full cursor-pointer"
        onClick={toggleDropdown}
      />

      {isOpen && (
        <div>
          <div
            className="absolute right-0 mt-2 w-[176px] bg-white shadow-profile rounded-[4px] z-50 p-[20px] lg:block"
          >
            <div className="p-2">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center p-[13px] hover:bg-[#E7F8FC] min-w-[130px] cursor-pointer rounded-[6px] mt-1 gap-[11px]"
                onClick={(e) => {
                  e.stopPropagation();
                  item.onClick();
                }}
              >
                <Image
                  src={item.icon}
                  width={10}
                  height={10}
                  alt="Avatar"
                />
                <span className='font-noto font-medium text-[10px] text-[#444444] whitespace-nowrap'>{item.label}</span>
              </div>
            ))}
            </div>
          </div>

          <div
            ref={overlayRef}
            className="fixed inset-0 z-50 flex lg:hidden bg-[#004D5F] bg-opacity-30 shadow-sidebar"
          >
            <div
              ref={dropdownRef}
              className="absolute right-0 max-w-[640px] w-full h-screen bg-[#E7F8FC] shadow-mobileProfile z-50"
            >
              <div className="flex items-center justify-between relative">
                <button
                  className="absolute left-3 top-3 z-10"
                  onClick={() => setIsOpen(false)}
                >
                  <svg width="20" height="20" viewBox="0 0 32 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2.05273" width="40" height="2.90317" rx="1.45159" transform="rotate(45 2.05273 0)" fill="#00A6CB"/>
                    <rect width="40" height="2.90317" rx="1.45159" transform="matrix(-0.707107 0.707107 0.707107 0.707107 29.2842 0)" fill="#00A6CB"/>
                  </svg>
                </button>
              </div>
              <div className='flex mt-[86px] justify-center items-center gap-[30px]'>
                <Image
                  src='/images/icons/ic__user_profile.svg'
                  width={142}
                  height={142}
                  alt="Avatar"
                  className="rounded-full cursor-pointer"
                />
                <div>
                  <p className='font-noto font-medium text-[32px] text-[#06272D]'>山田 太郎</p>
                  <p className='font-noto font-medium text-[20px] text-[#06272D]'>システム管理者</p>
                </div>
              </div>

              <div className="xs:px-[75px] px-[30px] mt-[50px]">
                {menuItems.map((item, index) => (
                  <button
                    key={index}
                    className="flex items-center px-[35px] gap-[30px] hover:bg-white cursor-pointer rounded-[12px] h-[80px] mt-1"
                    onClick={item.onClick}
                  >
                    <Image
                      src={item.icon}
                      width={21}
                      height={21}
                      alt="Avatar"
                    />
                    <span className='font-noto font-bold text-[26px] text-[#444444]'>{item.label}</span>
                  </button>
                ))}
              </div>
              <Image
                  src='/images/page/logo_userprofile.png'
                  width={271}
                  height={67}
                  alt="Brand"
                  className="absolute bottom-10 left-[50%] transform -translate-x-1/2"
                />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfileDropdown;
