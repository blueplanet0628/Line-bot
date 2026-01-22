'use client';

import { FC, Key, useEffect, useState } from 'react';
import Button from '@/components/atoms/button';
import { getPlanData, updatePlanData } from '@/services/api';
import { useUserContext } from '@/contexts/UserProvider';
import { IPlan } from '@/types/plan';

interface IPlanManagementProps { }

const PlanManagement: FC<IPlanManagementProps> = (props: any) => {
    const [userPlans, setUserPlans] = useState<IPlan[]>([]);
    const [selectedPlan, setSelectedPlan] = useState<string>('');
    const [editingPlanId, setEditingPlanId] = useState<string | null>(null);
    const [editedPlan, setEditedPlan] = useState<any>(null);

    const {userInfo} = useUserContext();

    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const response = await getPlanData();
                setUserPlans(response)
            } catch (error) {
                console.error('Failed to fetch plans:', error)
            }
    }
        fetchPlans();
    }, []);

    const handlePlanSelect = (planId: string) => {
        setSelectedPlan(planId);
    };

    const startEditingPlan = (plan: any) => {
        setEditingPlanId(plan._id);
        setEditedPlan({ ...plan });
    };

    const savePlan = async () => {
        try {
            const response = await updatePlanData(editedPlan._id, editedPlan);
            if (response.message = 'ok') {
                const updatedPlan = await response.data;
                setUserPlans((prevPlans) => prevPlans.map((plan) => (plan._id === updatedPlan._id ? updatedPlan : plan)));
                setEditingPlanId(null);
                setEditedPlan(null);
            } else {
                console.error('Failed to save plan');
            }
        } catch (error) {
            console.error("Error saving plan;", error);
        }
    }
    return (
        <>
            {userInfo.role === 'customer' ? (
                <div></div>
            ) : (
                <div>
                    <h3 className='text-[24px] font-bold text-[#06272D] font-noto leading-7'>プラン管理</h3>
                    <p className='font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[14px]'>
                        プランの設定と管理を行います
                    </p>
                    <div className='grid md:grid-cols-3 grid-cols-1 w-full gap-[10px] mt-[46px]'>
                        {userPlans.map((plan) => (
                            <div
                                key={plan._id}
                                className={`col-span-1 h-[530px] max-w-[370px] w-full border-[1px] rounded-[10px] xl:px-[20px] xs:px-[8px] px-[20px] pt-[20px] md:mx-0 mx-auto cursor-pointer ${
                                    selectedPlan === plan._id
                                        ? 'bg-[#E7F8FC] text-white border-[#00A6CB] border-[4px]'
                                        : 'bg-white'
                                }`}
                                onClick={() => handlePlanSelect(plan._id)}
                            >
                                {editingPlanId === plan._id ? (
                                    <>
                                        <input
                                            type='text'
                                            value={editedPlan.name}
                                            onChange={(e) => setEditedPlan({ ...editedPlan, name: e.target.value })}
                                            className='font-normal w-full my-2 font-noto xl:text-[18px] lg:text-[14px] text-[12px] text-[#06272D]'
                                        />
                                        <input
                                            type='text'
                                            value={editedPlan.price}
                                            onChange={(e) => setEditedPlan({ ...editedPlan, price: e.target.value })}
                                            className='font-normal w-full my-2 font-noto xl:text-[50px] lg:text-[30px] text-[28px] text-[#06272D]'
                                        />
                                        <div className='h-[200px] border-[1px] border-[#CAD9DC] mt-[16px] py-[10px] rounded-[5px] xl:px-[20px] xs:px-[5px] px-[20px]'>
                                            <p className='font-noto font-medium text-[12px] text-[#004D5F] border-b-[1px] border-[#CAD9DC] pb-2'>
                                                プラン内容
                                            </p>
                                            {editedPlan.features.map((feature: string | number | readonly string[] | undefined, index: number) => (
                                                <input
                                                    key={index}
                                                    type='text'
                                                    value={feature}
                                                    onChange={(e) => {
                                                        const newFeatures = [...editedPlan.features];
                                                        newFeatures[index] = e.target.value;
                                                        setEditedPlan({ ...editedPlan, features: newFeatures });
                                                    }}
                                                    className='font-noto font-normal text-[12px] text-[#666666] xl:mt-[8px] mt-[6px]'
                                                />
                                            ))}
                                        </div>
                                        <Button 
                                            label='保存' 
                                            onClick={savePlan}
                                            className='py-[6px] font-noto text-[14px] font-medium text-[#004D5F] rounded-[100px] min-w-[90px] flex justify-center mt-[22px] min-h-[32px] md:mx-0 mx-auto z-9999 bg-[#CAD9DC]'
                                        />
                                        <Button 
                                            label='キャンセル' 
                                            onClick={() => setEditingPlanId(null)}
                                            className='py-[6px] font-noto text-[14px] font-medium text-[#004D5F] rounded-[100px] min-w-[90px] flex justify-center mt-[22px] min-h-[32px] md:mx-0 mx-auto z-9999 bg-white'
                                        />
                                    </>
                                ) : (
                                    <>
                                        <p className='font-normal font-noto xl:text-[18px] lg:text-[14px] text-[12px] text-[#06272D]'>
                                            {plan.name}
                                        </p>
                                        <p className='font-normal font-noto xl:text-[50px] lg:text-[30px] text-[28px] text-[#06272D]'>
                                            {plan.price}
                                            <span className='text-[16px] font-medium text-[#444444]'>/月</span>
                                        </p>
                                        <div className='h-[200px] border-[1px] border-[#CAD9DC] mt-[16px] py-[10px] rounded-[5px] xl:px-[20px] xs:px-[5px] px-[20px]'>
                                            <p className='font-noto font-medium text-[12px] text-[#004D5F] border-b-[1px] border-[#CAD9DC] pb-2'>
                                                プラン内容
                                            </p>
                                            {plan.features.map((feature, index) => (
                                                <p
                                                    key={index}
                                                    className='font-noto font-normal text-[12px] text-[#666666] xl:mt-[8px] mt-[6px]'
                                                >
                                                    {feature}
                                                </p>
                                            ))}
                                        </div>
                                        <div className='h-[100px] border-[1px] border-[#CAD9DC] mt-[16px] pt-[6px] rounded-[5px] py-[10px] xl:px-[20px] xs:px-[10px] px-[20px]'>
                                            <p className='font-noto font-medium text-[12px] text-[#004D5F] border-b-[1px] border-[#CAD9DC] pb-2'>
                                                利用アカウント数
                                            </p>
                                            <p className='mt-[14px] text-[#06272D] font-noto font-medium text-[30px]'>
                                                {plan.usedAccount}
                                            </p>
                                        </div>
                                        <Button
                                            label='編集'
                                            className={`py-[6px] font-noto text-[14px] font-medium text-[#004D5F] rounded-[100px] min-w-[90px] flex justify-center mt-[22px] min-h-[32px] md:mx-0 mx-auto z-9999 ${
                                                selectedPlan === plan._id ? 'bg-[#00A6CB] text-white' : 'bg-[#CAD9DC]'
                                            }`}
                                            onClick={() => startEditingPlan(plan)}
                                        />
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
};

export default PlanManagement;
