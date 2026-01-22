'use client';

import { STORAGE_KEY } from '@/constants';
import { useLocalStorage } from '@/hooks';
import { useEffect, useState } from 'react';
import * as React from 'react';
import { jwtDecode } from 'jwt-decode';
import { useAuth } from '.';
import { getUserPermissions } from '@/services/api';
import { permission } from 'process';

interface IUserProviderProps {
    children: React.ReactNode;
}
interface IUserContext {
    userInfo: any;
    permissionInfo: any;
}

const UserContext = React.createContext<IUserContext>({} as IUserContext);

export const useUserContext = () => {
    const context = React.useContext(UserContext);
    if (!context) {
        throw new Error('AuthContext must be used within provider!');
    }
    return context;
};

const UserProvider: React.FunctionComponent<IUserProviderProps> = (props) => {
    const [userId] = useLocalStorage(STORAGE_KEY.USER_ID);
    const [userInfo, setUserInfo] = useState<any>(null);
    const [permissionInfo, setPermissionInfo] = useState<any>(null);

    const [accessToken] = useLocalStorage(STORAGE_KEY.ACCESS_TOKEN);

    const { user } = useAuth();

    useEffect(() => {
        if (accessToken) {

            try {
                const decoded: any = jwtDecode(accessToken);
                setUserInfo(decoded)
            } catch (error) {
                console.error("Invalid token:", error);
                setUserInfo(null);
            }
        } else {
            setUserInfo(null);
        }

        if (user) {
            getUserPermissions(user._id).then(permissions => {
                setPermissionInfo({
                    permissions
                });
            })
        }
    }, [accessToken, user]);


    return (
        <UserContext.Provider
            value={{ userInfo: userInfo, permissionInfo: permissionInfo }}
        >
            {props.children}
        </UserContext.Provider>
    );
};

export default UserProvider;