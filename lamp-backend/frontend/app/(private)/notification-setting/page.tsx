'use client';

import dynamic from 'next/dynamic';

const NotificationSetting = dynamic(() => import('@/containers/list/SystemManagement/notification-setting'));

const NotificationSettingPage = () => {
    return <NotificationSetting />;
};

export default NotificationSettingPage;
