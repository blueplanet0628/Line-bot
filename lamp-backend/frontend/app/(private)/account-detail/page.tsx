'use client';

import dynamic from 'next/dynamic';

const AccountDetail = dynamic(() => import('@/containers/list/AccountManagement/account-detail'));

const AccountDetailPage = () => {
    return <AccountDetail />;
};

export default AccountDetailPage;
