'use client';

import dynamic from 'next/dynamic';
import type { FC } from 'react';

const EditAccount = dynamic<{ userId: string }>(() => 
    import('@/containers/list/AccountManagement/edit-account')
);

const EditAccountPage = ({ params }: { params: { id: string } }) => {
    return <EditAccount userId={params.id} />;
};

export default EditAccountPage; 