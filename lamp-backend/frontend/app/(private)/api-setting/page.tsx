'use client';

import dynamic from 'next/dynamic';

const ApiSetting = dynamic(() => import('@/containers/list/SystemManagement/api-setting'));

const ApiSettingPage = () => {
    return <ApiSetting />;
};

export default ApiSettingPage;
