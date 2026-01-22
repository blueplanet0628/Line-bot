'use client';

import { FC, useState } from 'react';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';

interface IBusinessTypeSettingsProps { }

const BusinessTypeSettings: FC<IBusinessTypeSettingsProps> = (props: any) => {

    const [reviewResponse, setReviewResponse] = useState('');
    const [improvementReply, setImprovementReply] = useState('');
    const [selectedPlan, setSelectedPlan] = useState<string>('type1');
    const [isWaitingTime, setIsWaitingTime] = useState<boolean>(false)
    const [isStaffResponse, setIsStaffResponse] = useState<boolean>(false)
    const [isSatisfaction, setIsSatisfaction] = useState<boolean>(false)

    const handleSave = () => {

    };

    const handlePlanSelect = (plan: string) => {
        setSelectedPlan(plan);
    };


    return (
        <>
            <div className=''>
                <h3 className='font-noto font-bold text-[30px] text-[#06272D]'>業態設定</h3>
                <p className='font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[14px]'>店舗の業態に合わせた最適化設定を行います</p>
                <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px]'>
                    <p className='font-bold text-[18px] font-noto text-[#004D5F]'>業態選択</p>

                    <div className='grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 w-full gap-[16px] mt-[15px]'>
                        <div
                            className={`col-1 min-h-[90px] w-[180px] py-[22px] text-center items-center lg:mx-0 mx-auto border-[1px] rounded-[4px] ${selectedPlan === 'type1' ? 'bg-[#EBF3FE] text-white border-[#4A90E2]' : 'bg-white'}`}
                            onClick={() => handlePlanSelect('type1')}
                        >
                            <p className='font-medium font-noto text-[16px] text-[#444444]'>クリニック</p>
                            <p className='font-noto font-normal text-[12px] text-[#444444]'>予約管理・施術管理</p>

                        </div>
                        <div
                            className={`col-1 min-h-[90px] w-[180px] py-[22px] text-center items-center lg:mx-0 mx-auto border-[1px] rounded-[4px] ${selectedPlan === 'type2' ? 'bg-[#EBF3FE] text-white border-[#4A90E2]' : 'bg-white'}`}
                            onClick={() => handlePlanSelect('type2')}
                        >
                            <p className='font-medium font-noto text-[16px] text-[#444444]'>整骨院</p>
                            <p className='font-noto font-normal text-[12px] text-[#444444]'>予約管理・施術管理</p>

                        </div>
                        <div
                            className={`col-1 min-h-[90px] w-[180px] py-[22px] text-center items-center lg:mx-0 mx-auto border-[1px] rounded-[4px] ${selectedPlan === 'type3' ? 'bg-[#EBF3FE] text-white border-[#4A90E2]' : 'bg-white'}`}
                            onClick={() => handlePlanSelect('type3')}
                        >
                            <p className='font-medium font-noto text-[16px] text-[#444444]'>美容室</p>
                            <p className='font-noto font-normal text-[12px] text-[#444444]'>予約管理・スタイリスト</p>
                        </div>
                        <div
                            className={`col-1 min-h-[90px] w-[180px] py-[22px] text-center items-center lg:mx-0 mx-auto border-[1px] rounded-[4px] ${selectedPlan === 'type4' ? 'bg-[#EBF3FE] text-white border-[#4A90E2]' : 'bg-white'}`}
                            onClick={() => handlePlanSelect('type4')}
                        >
                            <p className='font-medium font-noto text-[16px] text-[#444444]'>飲食店</p>
                            <p className='font-noto font-normal text-[12px] text-[#444444]'>予約管理・メニュー</p>
                        </div>
                        <div
                            className={`col-1 min-h-[90px] w-[180px] py-[22px] text-center items-center lg:mx-0 mx-auto border-[1px] rounded-[4px] ${selectedPlan === 'type5' ? 'bg-[#EBF3FE] text-white border-[#4A90E2]' : 'bg-white'}`}
                            onClick={() => handlePlanSelect('type5')}
                        >
                            <p className='font-medium font-noto text-[16px] text-[#444444]'>カスタム</p>
                            <p className='font-noto font-normal text-[12px] text-[#444444]'>自由設定</p>
                        </div>
                    </div>

                </div>
                <div className='max-w-[1140px] pt-4 px-8 pb-8 bg-white rounded-lg shadow-sm backdrop-blur-lg mt-[30px]'>
                    <p className='font-bold text-[18px] font-noto text-[#004D5F]'>最適化設定</p>
                    <p className='font-noto font-medium text-[14px] text-[#444444] leading-[16px] mt-[15px]'>アンケート設定</p>
                    <div className='border-[1px] border-[#CAD9DC] rounded-[5px] mt-[10px] p-[20px]'>
                        <div className='flex gap-[20px] items-center'>
                            <Input type='checkbox' name='' value={isSatisfaction} tickWidth={15} setValue={setIsSatisfaction} className='w-[20px] h-[20px]' />
                            <p className='font-noto font-normal text-[12px] text-[#444444]'>施術満足度</p>
                        </div>
                        <div className='flex gap-[20px] items-center mt-[12px]'>
                            <Input type='checkbox' name='' value={isStaffResponse} tickWidth={15} setValue={setIsStaffResponse} className='w-[20px] h-[20px]' />
                            <p className='font-noto font-normal text-[12px] text-[#444444]'>スタッフの対応</p>
                        </div>
                        <div className='flex gap-[20px] items-center mt-[12px]'>
                            <Input type='checkbox' name='' value={isWaitingTime} tickWidth={15} setValue={setIsWaitingTime} className='w-[20px] h-[20px]' />
                            <p className='font-noto font-normal text-[12px] text-[#444444]'>待ち時間</p>
                        </div>
                    </div>
                    <p className='font-noto font-medium text-[14px] text-[#444444] leading-[16px] mt-[30px]'>口コミ返信テンプレート</p>
                    <div className='border-[1px] border-[#CAD9DC] rounded-[5px] mt-[10px] p-[20px]'>
                        <p className='font-noto font-medium text-[14px] text-[#444444] leading-[16px]'>肯定的な口コミへの返信</p>
                        <textarea
                            className="w-full border-[1px] mt-[10px]"
                            placeholder="この度は○○整骨院をご利用いただき、ありがとうございます。..."
                            rows={5}
                            value={reviewResponse}
                            onChange={(e) => setReviewResponse(e.target.value)}
                        />
                        <Button label='テンプレートを修正する' className='bg-[#00A6CB] min-w-[180px] text-center flex justify-center rounded-[100px] text-white  py-[6px] font-medium text-[14px] font-noto mt-[20px]' onClick={() => {}} />

                        <div className='w-full border-t-[1px] border-t-[#CAD9DC] mt-[20px]'>
                            <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[20px]'>改善要望への返信</p>
                            <textarea
                            className="w-full border-[1px] mt-[10px]"
                            rows={5}
                            placeholder="この度は○○整骨院をご利用いただき、ありがとうございます。..."
                            value={improvementReply}
                            onChange={(e) => setImprovementReply(e.target.value)}
                            />
                            <Button label='テンプレートを修正する' className='bg-[#00A6CB] min-w-[180px] text-center flex justify-center rounded-[100px] text-white  py-[6px] font-medium text-[14px] font-noto mt-[20px]' onClick={() => {}} />
                        </div>


                    </div>
                    <p className='font-noto font-normal text-[12px] text-[#A6B3B5] mt-[17px]'>※の形式で店舗名を挿入できます</p>
                </div>
                <div className='flex gap-[20px] mt-[24px]'>
                    <Button label='戻る' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={() => { handleSave }} />
                    <Button label='保存' className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' onClick={() => { handleSave }} />
                </div>
            </div>
        </>
    )
};

export default BusinessTypeSettings;
