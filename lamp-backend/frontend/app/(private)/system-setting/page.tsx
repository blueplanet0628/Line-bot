'use client';

import dynamic from 'next/dynamic';

const SystemSetting = dynamic(() => import('@/containers/list/SystemManagement/system-setting'));

const SystemSettingPage = () => {
    return <SystemSetting />;
};

export default SystemSettingPage;
