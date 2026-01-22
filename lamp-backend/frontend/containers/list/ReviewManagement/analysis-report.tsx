'use client';

import { FC, useState } from 'react';
import AccountChart from '@/components/atoms/chart';
import Button from '@/components/atoms/button';


interface IAnalysisReportProps {}

const AnalysisReport: FC<IAnalysisReportProps> = (props: any) => {
    const [reportData, setReportData] = useState({
        period: '2024年4月1日 - 4月30日',
        overallRating: 4.5,
        ratingChange: 12,
        totalReviews: 42,
        reviewChange: 8,
        ratingDistribution: {
            good: 80,
            neutral: 15,
            bad: 5
        },
        responseRate: 95
    });

    const chartData = [
        { month: "1月", accounts: 4.0 },
        { month: "2月", accounts: 4.2 },
        { month: "3月", accounts: 4.6 },
        { month: "4月", accounts: 4.7 },
        { month: "5月", accounts: 4.7 },
        { month: "6月", accounts: 4.8 },
    ];

    const highRateKeywords = ['丁寧', '説明がわかりやすい', '親切']
    const improvementKeywords = ['待ち時間', '混雑']


    return (
        <>
            <div>
                <h3 className="text-[30px] font-bold text-[#06272D] font-noto leading-7">アンケート結果分析</h3>
                <div className='max-w-[240px] px-[16px] py-[12px] bg-white text-[14px] font-medium font-noto text-[#A6B3B5] shadow-box rounded-[4px] mt-[44px]'>
                    {reportData.period}
                </div>

                <div className='max-w-[1140px] mt-4'>

                    <div className='grid md:grid-cols-4 grid-cols-2 w-full gap-[20px]'>
                        <div className='rounded-[5px] md:text-left text-center pt-[16px] px-[19px] pb-[26px] bg-white shadow-box'>
                            <p className='font-noto font-bold text-[14px] text-[#06272d]'>総合評価</p>
                            <p className='font-noto font-medium text-[36px] text-[#06272d] mt-[2px]'>{reportData.overallRating}</p>
                            <p className='font-noto font-normal text-[12px] text-[#666666]'>
                                <span className='text-[#4CAF50]'>{reportData.ratingChange > 0 ? `↑ ${reportData.ratingChange}%` : `↓ ${Math.abs(reportData.ratingChange)}%`}</span> 前月比
                            </p>
                        </div>

                        <div className='rounded-[5px] md:text-left text-center pt-[16px] px-[19px] pb-[26px] bg-white shadow-box'>
                            <p className='font-noto font-bold text-[14px] text-[#06272d]'>口コミ件数</p>
                            <p className='font-noto font-medium text-[36px] text-[#06272d] mt-[2px]'>{reportData.totalReviews}</p>
                            <p className='font-noto font-normal text-[12px] text-[#666666]'>
                                <span className='text-[#4CAF50]'>{reportData.reviewChange > 0 ? `↑ ${reportData.reviewChange}` : `↓ ${Math.abs(reportData.reviewChange)}`}</span> 前月比
                            </p>
                        </div>

                        <div className='rounded-[5px] md:text-left text-center pt-[16px] px-[19px] pb-[26px] bg-white shadow-box'>
                            <p className='font-noto font-bold text-[14px] text-[#06272d]'>評価別割合</p>
                            <div className='mt-2'>
                                <div className='flex items-center space-x-2'>
                                    <div>
                                        <p className='text-[12px] font-noto text-[#444444] whitespace-nowrap'>良い {reportData.ratingDistribution.good}%</p>
                                        <p className='text-[12px] font-noto text-[#444444]'>普通 {reportData.ratingDistribution.neutral}%</p>
                                        <p className='text-[12px] font-noto text-[#444444]'>悪い {reportData.ratingDistribution.bad}%</p>
                                    </div>
                                    <div className='w-full space-y-3'>
                                        <div className="bg-yellow-100 rounded-full h-[8px] w-full">
                                            <div className='h-[8px] bg-[#F6AB00] rounded-full' style={{ width: `${reportData.ratingDistribution.good}%` }}></div>
                                        </div>
                                        <div className="bg-yellow-100 rounded-full h-[8px] w-full">
                                            <div className='h-[8px] bg-[#F6AB00] rounded-full' style={{ width: `${reportData.ratingDistribution.neutral}%` }}></div>
                                        </div>
                                        <div className="bg-yellow-100 rounded-full h-[8px] w-full">
                                            <div className='h-[8px] bg-[#F6AB00] rounded-full' style={{ width: `${reportData.ratingDistribution.bad}%` }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='rounded-[5px] md:text-left text-center pt-[16px] px-[19px] pb-[26px] bg-white shadow-box'>
                            <p className='font-noto font-bold text-[14px] text-[#06272d]'>返信率</p>
                            <p className='font-noto font-medium text-[36px] text-[#06272d] mt-[2px]'>{reportData.responseRate}%</p>
                            <p className='font-noto font-normal text-[12px] text-[#666666]'>
                                <span className='text-[#4CAF50]'>{reportData.reviewChange > 0 ? `↑ ${reportData.reviewChange}` : `↓ ${Math.abs(reportData.reviewChange)}`}</span> 前月比
                            </p>
                        </div>

                    </div>
                </div>
                <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px]'>
                    <p className='font-bold font-noto text-[18px] text-[#004D5F]'>評価トレンド</p>
                    <p className='font-noto text-[14px] font-normal text-[#444444] mb-4'>過去6ヶ月間の推移</p>
                    <AccountChart data={chartData} />
                </div>
                <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px]'>
                    <p className='font-bold font-noto text-[18px] text-[#004D5F]'>キーワード分析</p>
                    <div className='flex gap-2 mt-[21px]'>
                        <img src="/images/icons/status/ic__completed.svg" alt="" />
                        <p className='font-noto font-medium text-[14px] text-[#2CB67D]'>高評価キーワード</p>
                    </div>
                    <div className='xs:flex gap-[20px] mt-[7px]'>
                        {
                            highRateKeywords.map((keyword, index) =>
                                <Button key={index} label={keyword} className='mt-2 whitespace-nowrap flex justify-center py-[4px] font-noto font-medium text-[12px] min-w-[114px] px-[15px] text-[#2CB67D] bg-[#e5f6ef] rounded-[100px]' onClick={() => {}}/>
                            )
                        }
                    </div>
                    <div className='flex gap-2 mt-[27px]'>
                        <img src="/images/icons/status/ic__alert.svg" alt="" />
                        <p className='font-noto font-medium text-[14px] text-[#F85B5B]'>改善キーワード</p>
                    </div>
                    <div className='xs:flex gap-[20px] mt-[7px]'>
                        {
                            improvementKeywords.map((keyword, index) =>
                                <Button key={index} label={keyword} className='mt-2 whitespace-npwrap flex justify-center py-[4px] font-noto font-medium text-[12px] min-w-[114px] px-[15px] text-[#F85B5B] bg-[#feebeb] rounded-[100px]' onClick={() => {}}/>
                            )
                        }
                    </div>
                </div>

            </div>
        </>
    );
};

export default AnalysisReport;
