'use client';

import dynamic from 'next/dynamic';

const GbpIntegrationSettings = dynamic(() => import('@/containers/list/StoreManagement/gbp-integration-settings'));

const GbpIntegrationSettingsPage = () => {
    return <GbpIntegrationSettings />;
};

export default GbpIntegrationSettingsPage;
