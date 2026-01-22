import { FC, useEffect, useState } from 'react';
import MenuItem from './MenuItem';
import { getNavItems } from '@/constants/nav';
import { useUserContext } from '@/contexts/UserProvider';
import { useAuth } from '@/contexts';
import { getUserPermissions } from '@/services/api';

interface IMenuProps {
    onCloseSidebar?: () => void;
}



const Menu: FC<IMenuProps> = (props) => {
    const [openMenuIndex, setOpenMenuIndex] = useState<number | null>(null); // Manage which MenuItem is open
    const { userInfo } = useUserContext();

    const handleToggleMenu = (index: number) => {
        setOpenMenuIndex(openMenuIndex === index ? null : index); // Close if the same item is clicked
    };

    const [permissions, setPermissions] = useState<Record<string, boolean>>({});

    useEffect(() => {
        if (userInfo?.id) {
            console.log("userinfo.id")
            getUserPermissions(userInfo.id).then(fetchedPermissions => {
                // Remove `_id` and `userId` keys while setting permissions state
                console.log("permissions1 +", fetchedPermissions)
                const { _id, userId, ...parsedPermissions } = fetchedPermissions;
                setPermissions(parsedPermissions.permissions);
            })
        }
        
    }, [userInfo?.id]);
    
    const NAV_ITEMS = getNavItems(userInfo.role, permissions)

    return (
        <nav>
            <ul>
                {NAV_ITEMS.map((item, index) => (
                    <li className='last:mb-0' key={index}>
                        <MenuItem
                            {...props}
                            menuItem={item}
                            isOpen={openMenuIndex === index} // Pass isOpen state to MenuItem
                            onToggle={() => handleToggleMenu(index)} // Pass onToggle function to MenuItem
                        />
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Menu;
