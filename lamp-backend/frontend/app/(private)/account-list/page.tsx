'use client';

import dynamic from 'next/dynamic';

const AccountList = dynamic(() => import('@/containers/list/AccountManagement/account-list'));

const AccountListPage = () => {
    return <AccountList />;
};

export default AccountListPage;
