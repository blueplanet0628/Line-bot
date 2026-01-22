'use client';

import dynamic from 'next/dynamic';

const PlanManagement = dynamic(() => import('@/containers/list/AccountManagement/plan-management'));

const PlanManagementPage = () => {
    return <PlanManagement />;
};

export default PlanManagementPage;
