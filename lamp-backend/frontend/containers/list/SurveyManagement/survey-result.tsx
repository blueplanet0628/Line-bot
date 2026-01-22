'use client';

import { FC, useState, Fragment } from 'react';
import Button from '@/components/atoms/button';

interface ISurveyResultProps { }

const SurveyResult: FC<ISurveyResultProps> = (props: any) => {

    const surveyReportData = {
        totalResponses: {
            value: 158,
            changeRate: 12,
        },
        averageSatisfaction: {
            value: 4.5,
            changeRate: 0.2,
        },
        aiAnalysisScore: {
            value: 85,
            changeRate: -3,
        }
    };

    const questions = [
        {
            question: "スタッフの評価はどのように評価しましたか？",
            ratings: [5, 20, 40, 30, 5]
        },
        {
            question: "サービスの品質は満足ですか？",
            ratings: [10, 30, 40, 15, 5]
        },
        {
            question: "全体的な体験はいかがでしたか？",
            ratings: [20, 25, 35, 15, 5]
        }
    ];

    return (
        <>
            <div className=''>
                <h3 className='text-[30px] font-bold text-[#06272D] font-noto leading-7'>アンケート結果分析</h3>
                <div className='md:flex w-full justify-between mt-[36px] items-center max-w-[1140px]'>
                    <div className='text-center py-[12px] xs:max-w-[282px] max-w-[420px] px-3 shadow-box bg-white rounded-[5px] text-[14px] font-noto font-medium text-[#A6B3B5]'>
                    施術満足度調査（2024/04/26-05/26）
                    </div>
                    <Button label='PDF形式でダウンロード' className='bg-[#00A6CB] min-w-[212px] text-center flex justify-center rounded-[100px] text-white h-[32px] font-medium text-[14px] font-noto md:mt-0 mt-[20px]' onClick={() => {}} />

                </div>
                <div className='max-w-[1140px] p-[20px] bg-white rounded-lg shadow-box mt-[30px]'>
                    <p className='font-bold font-noto text-[18px] text-[#004D5F]'>集計結果</p>
                    <div className='max-w-[1140px] grid sm:grid-cols-3 grid-cols-1 md:gap-[30px] gap-[10px] mt-11'>
                        <div className='col-1 bg-white rounded-[10px] py-[16px] w-full border-[1px] border-[#cad9dc] px-5'>
                            <p className='font-bold font-noto text-[14px] text-[#06272D]'>総回答数</p>
                            <p className='font-medium font-noto text-[36px] text-[#06272D]'>{surveyReportData.totalResponses.value}</p>
                            <p className='font-normal text-[12px] font-noto text-[#444444]'>
                                <span className='font-medium text-[16px] text-[#2CB67D]'>↑ {surveyReportData.totalResponses.changeRate} </span>
                                前月比
                            </p>
                        </div>

                        <div className='col-1 bg-white rounded-[10px] py-[16px] w-full border-[1px] border-[#cad9dc] px-5'>
                            <p className='font-bold font-noto text-[14px] text-[#06272D]'>平均満足度</p>
                            <p className='font-medium font-noto text-[36px] text-[#06272D]'>{surveyReportData.averageSatisfaction.value}</p>
                            <p className='font-normal text-[12px] font-noto text-[#444444]'>
                                <span className='font-medium text-[16px] text-[#2CB67D]'>↑ {surveyReportData.averageSatisfaction.changeRate} </span>
                                前月比
                            </p>
                        </div>

                        <div className='col-1 bg-white rounded-[10px] py-[16px] w-full border-[1px] border-[#cad9dc] px-5'>
                            <p className='font-bold font-noto text-[14px] text-[#06272D]'>AI分析スコア</p>
                            <p className='font-medium font-noto text-[36px] text-[#06272D]'>{surveyReportData.aiAnalysisScore.value}</p>
                            <p className='font-normal text-[12px] font-noto text-[#444444]'>
                                <span className='font-medium text-[16px] text-[#F85B5B]'>↓ {surveyReportData.aiAnalysisScore.changeRate}</span>
                                前月比
                            </p>
                        </div>
                    </div>
                </div>
                <div className='max-w-[1140px] p-[20px] bg-white rounded-lg shadow-box mt-[30px]'>
                    <p className='font-bold font-noto text-[18px] text-[#004D5F]'>質問別分析</p>
                    <div className="">
                    {questions.map((item, index) => (
                        <div key={index}>
                            <p className='font-noto font-medium text-[14px] text-[#444444] w-full mt-3'>Q{ index + 1 }</p>
                        <div className="bg-white rounded-[4px] border-[1px] border-[#CAD9DC] mt-2 p-[20px]">
                            <p className='font-noto font-medium text-[14px] text-[#444444]'>質問文</p>
                            <h2 className="font-noto font-normal text-[12px] text-[#444444] w-full bg-[#F7F7F7] py-[12px] px-[20px] rounded-[4px] mt-[10px]">{item.question}</h2>
                            <p className='font-noto text-[14px] font-medium text-[#444444] mt-[28px] pb-1'>評価</p>
                            {item.ratings.map((rating, idx) => (
                            <div key={idx} className='flex items-center space-x-2'>
                                <p className='font-noto font-normal text-[14px] text-[#444444] w-12 whitespace-nowrap'>
                                {idx + 1}... <span className='text-[11px]'>{rating}%</span>
                                </p>
                                <div className="bg-gray-200 rounded-full h-4 w-full">
                                <div
                                    className="bg-orange-500 h-4 rounded-full"
                                    style={{ width: `${rating}%`, minWidth: '5px' }}
                                />
                                </div>
                            </div>
                    ))}
                    <div className="mt-[30px] rounded-[4px] bg-[#f0f4fe] py-[15px] px-[20px]">
                        <h3 className="font-medium font-noto text-[14px] text-[#406DF3]">AI分析コメント</h3>
                        <p className='font-normal text-[#444444] font-noto text-[12px] mt-[6px]'>スタッフの接客満足度は全体的に高く、特に「とても満足」の回答が48%と高水準です。</p>
                    </div>
                </div>
            </div>
            ))}
        </div>

                </div>

            </div>
        </>
    )
};

export default SurveyResult;
