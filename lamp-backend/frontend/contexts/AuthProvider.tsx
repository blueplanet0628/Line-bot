'use client';

//import { supabase } from '@/services';
// import { User } from '@supabase/supabase-js';
import { FC, ReactNode, createContext, useContext, useEffect, useState } from 'react';
import { PATH, STORAGE_KEY } from '../constants';
import { useLocalStorage } from '../hooks';
import { User } from "@/types/auth";
import { usePathname, useRouter } from 'next/navigation';
import { getMe } from '@/services';

interface AuthProviderProps {
    children: ReactNode;
}

interface AuthContextType {
    user: User | null;
    accessToken: string;
    isAuthenticated: boolean;
    loading: boolean;
    setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    accessToken: '',
    isAuthenticated: false,
    loading: false,
    setUser: function (user: User | null): void {
        throw new Error('Function not implemented.');
    }
});

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();
    const [accessToken] = useLocalStorage(STORAGE_KEY.ACCESS_TOKEN, null);
    const isAuthenticated = !!accessToken;

    useEffect(() => {
        if (!accessToken) {
            if (!pathname.includes('/sign-in')) {
                router.push(PATH.LOGIN);
            }
        }
        
        const fetchUser = async () => {
            const token = localStorage.getItem("accessToken");
            if (!token) {
                router.push(PATH.LOGIN);
                return;
            }

            try {
                const res = await getMe();
                if (!res) throw new Error(res.message);
                setUser(res.user);
                handleRoleBasedRedirect(res.user.role);
            } catch (error) {
                console.error("Auth error:", error);
                router.push(PATH.LOGIN);
            } finally {
                setLoading(false);
            }
        };
        
        fetchUser();
    }, []);

    const handleRoleBasedRedirect = (role: string) => {
        switch (role) {
            case 'admin':
                router.push(PATH.ADMIN);
                break;
            case 'staff':
                router.push(PATH.STAFF_DASHBOARD);
                break;
            default: // customer
                router.push(PATH.DASHBOARD);
                break;
        }
    };

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                accessToken,
                user,
                loading,
                setUser
            }}
        >
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
