'use client';

import dynamic from 'next/dynamic';

const CreateAccount = dynamic(() => import('@/containers/list/AccountManagement/create-account'));

const CreateAccountPage = () => {
    return <CreateAccount />;
};

export default CreateAccountPage;
