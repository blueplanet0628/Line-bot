'use client';

import dynamic from 'next/dynamic';

const AddStoreInformation = dynamic(() => import('@/containers/list/StoreManagement/add-store-information'));

const AddStoreInformationPage = () => {
    return <AddStoreInformation />;
};

export default AddStoreInformationPage;
