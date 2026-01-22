'use client';

import dynamic from 'next/dynamic';

const AnalysisReport = dynamic(() => import('@/containers/list/ReviewManagement/analysis-report'));


const AnalysisReportPage = () => {
    return <AnalysisReport />
}

export default AnalysisReportPage;