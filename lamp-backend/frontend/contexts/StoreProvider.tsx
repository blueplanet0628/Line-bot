'use client';

import { useLocalStorage } from "@/hooks";
import React, { useEffect } from "react";
import { Store } from '@/types/store';
import { getStores } from '@/services/api';

interface IStoreProviderProps {
    children: React.ReactNode;
}

interface IStoreContext {
    selectedStore: Store | null;
    setSelectedStore: (store: Store | null) => void;
}

const StoreContext = React.createContext<IStoreContext>({} as IStoreContext);

export const useStoreContext = () => {
    const context = React.useContext(StoreContext);
    if (!context) {
        throw new Error('AuthContext must be used within provider!');
    }
    return context;
};

const StoreProvider: React.FunctionComponent<IStoreProviderProps> = (props) => {

    const [selectedStore, setSelectedStore] = useLocalStorage("selectedStore", null);

    // Auto-select first store if no store is selected
    useEffect(() => {
        const autoSelectStore = async () => {
            if (!selectedStore) {
                try {
                    const response = await getStores();
                    if (response && response.stores && response.stores.length > 0) {
                        console.log('Auto-selecting first store:', response.stores[0]);
                        setSelectedStore(response.stores[0]);
                    }
                } catch (error) {
                    console.error('Error fetching stores for auto-selection:', error);
                }
            }
        };

        autoSelectStore();
    }, [selectedStore, setSelectedStore]);

    return(
        <StoreContext.Provider
            value={{ selectedStore, setSelectedStore }}    
        >
            {props.children}
        </StoreContext.Provider>
    );
}

export default StoreProvider;