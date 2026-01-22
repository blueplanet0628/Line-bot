'use client';

import { FC, useEffect, useState } from 'react';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import { useUserContext } from '@/contexts/UserProvider';
import { getPlanData, createUserByAdmin } from '@/services/api';
import BotAlert from '@/components/BotAlert'
import Select from '@/components/atoms/select';

interface ICreateAccountProps { }

interface Store {
    _id: string;
    name: string;
    address: string;
    phone: string;
    businessType: string;
}

const CreateAccount: FC<ICreateAccountProps> = (props: any) => {

    const [email, setEmail] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [userName, setUserName] = useState('');
    const [phone, setPhone] = useState('');
    const [storeCount, setStoreCount] = useState("");
    const [selectedPlan, setSelectedPlan] = useState<string>('');
    const [alert, setAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [variant, setVariant] = useState('');
    const [userNameError, setUserNameError] = useState('');
    const [companyNameError, setCompanyNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [storeCountError, setStoreCountError] = useState('');
    const [status, setStatus] = useState('支払い遅延');
    const [statusError, setStatusError] = useState('');
    const [planError, setPlanError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [createdStores, setCreatedStores] = useState<Store[]>([]);
    const [showStorePreview, setShowStorePreview] = useState(false);

    interface Plan {
        _id: string
        level: string;
        name: string;
        price: string;
        features: string[];
    }

    const [userPlans, setUserPlans] = useState<Plan[]>([])

    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const response = await getPlanData();
                console.log("Fetched plans:", response);
                setUserPlans(response)
                if (response && response.length > 0) {
                    console.log("Setting default plan:", response[0]._id);
                    setSelectedPlan(response[0]._id);
                }
            } catch (error) {
                console.error('Failed to fetch plans:', error)
            }
    }
        fetchPlans();
    }, []);

    // Generate store preview when store count changes
    useEffect(() => {
        if (storeCount && parseInt(storeCount) > 0 && companyName) {
            const stores: Store[] = [];
            for (let i = 1; i <= parseInt(storeCount); i++) {
                stores.push({
                    _id: `preview-${i}`,
                    name: `${companyName}店舗${i}`,
                    address: "住所を設定してください",
                    phone: "電話番号を設定してください",
                    businessType: `${companyName}店舗${i}`
                });
            }
            setCreatedStores(stores);
            setShowStorePreview(true);
        } else {
            setCreatedStores([]);
            setShowStorePreview(false);
        }
    }, [storeCount, companyName]);

    const handleSave = async () => {
        console.log("handleSave called");
        setIsLoading(true);
        
        // Reset all errors first
        setUserNameError('');
        setCompanyNameError('');
        setEmailError('');
        setPhoneError('');
        setStoreCountError('');
        setPlanError('');
        
        // Validate all fields
        let hasErrors = false;
        
        if (email === '') {
            setEmailError('メールアドレスを入力してください');
            hasErrors = true;
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                setEmailError('有効なメールアドレスを入力してください');
                hasErrors = true;
            }
        }
        
        if (userName === '') {
            setUserNameError('担当者名を入力してください');
            hasErrors = true;
        }
        
        if (companyName === '') {
            setCompanyNameError('企業名を入力してください');
            hasErrors = true;
        }
        
        if (phone === '') {
            setPhoneError('電話番号を入力してください');
            hasErrors = true;
        }
        
        if (storeCount === '') {
            setStoreCountError('店舗数を入力してください');
            hasErrors = true;
        } else if (parseInt(storeCount) <= 0) {
            setStoreCountError('店舗数は1以上を入力してください');
            hasErrors = true;
        }
        
        console.log("Selected plan during validation:", selectedPlan);
        // If no plan is selected, set the first plan as default
        if (selectedPlan === '' || !selectedPlan) {
            if (userPlans.length > 0) {
                console.log("Setting default plan:", userPlans[0]._id);
                setSelectedPlan(userPlans[0]._id);
            } else {
                setPlanError('プランを選択してください');
                hasErrors = true;
            }
        }
        
        // If there are any errors, don't proceed
        if (hasErrors) {
            setIsLoading(false);
            return;
        }
        
        // Check if plans are loaded
        if (userPlans.length === 0) {
            setAlertMessage('プラン情報を読み込み中です。しばらくお待ちください。');
            setVariant('error');
            setAlert(true);
            setIsLoading(false);
            return;
        }
        
        // If no errors, proceed with submission
        try {
            // Ensure we have a planId - use first plan if none selected
            const finalPlanId = selectedPlan || (userPlans.length > 0 ? userPlans[0]._id : '');
            
            const data = {
                userName,
                companyName,
                email,
                phone,
                storeCount,
                planId: finalPlanId,
                status
            }
            console.log("Submitting data to createUserByAdmin:", data);
            
            const response = await createUserByAdmin(data);
            console.log("API Response from createUserByAdmin:", response);
            
            // Check if response contains an error message
            if (response && response.message === "exist") {
                console.log("User already exists");
                setAlertMessage('このメールアドレスは既に使用されています');
                setVariant('error');
                setAlert(true);
                return;
            }
            
            if(response !== undefined && response !== null ) {
                console.log("Account creation successful, response details:", {
                    createdBusinessTypes: response.createdBusinessTypes,
                    createdStores: response.createdStores,
                    userId: response._id
                });
                
                // Check if business types and stores were created successfully
                const businessTypesCreated = response.createdBusinessTypes || 0;
                const storesCreated = response.createdStores || 0;
                
                let successMessage = '正常に作成されました';
                if (businessTypesCreated > 0 && storesCreated > 0) {
                    successMessage = `正常に作成されました (業態: ${businessTypesCreated}件, 店舗: ${storesCreated}件)`;
                }
                
                setAlertMessage(successMessage);
                setVariant('success');
                setAlert(true);
                setUserName('');
                setCompanyName('');
                setEmail('');
                setPhone('');
                setStoreCount("");
                setSelectedPlan('');
                setStatus('支払い遅延');
                setCreatedStores([]);
                setShowStorePreview(false);
            }
        } catch (error: any) {
            console.error('Failed to create user:', error);
            console.error('Error details:', {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status
            });
            
            if (error.response?.data?.message === "exist") {
                setAlertMessage('このメールアドレスは既に使用されています');
            } else if (error.response?.data?.message) {
                setAlertMessage(error.response.data.message);
            } else {
                setAlertMessage('アカウント作成に失敗しました');
            }
            setVariant('error');
            setAlert(true);
        } finally {
            setIsLoading(false);
        }
    };

    const { userInfo } = useUserContext();

    const handlePlanSelect = (_id: string) => {
        setSelectedPlan(_id);
        setPlanError('');
    };

    const handleUserName = (value:string) => {
        setUserName (value);
        setUserNameError('')
    }
    const handleCompanyName = (value:string) => {
        setCompanyName (value);
        setCompanyNameError('')
    }
    const handleEmail = (value:string) => {
        setEmail (value);
        setEmailError('')
    }
    const handlePhone = (value:string) => {
        setPhone (value);
        setPhoneError('')
    }
    const handleStoreCount = (value:string) => {
        setStoreCount (value);
        setStoreCountError('')
    }

    return (
        <>
            {
                userInfo?.role === 'customer' ?
                <div className=''>
                </div>
                :
                <div className=''>
                    <h3 className='text-[24px] font-bold text-[#06272D] font-noto leading-7'>アカウント作成</h3>
                    <p className='font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[14px]'>新規アカウントの作成と初期設定を行います</p>
                    <div className='max-w-[1140px] pt-4 md:px-8 px-4 pb-8 bg-white rounded-[10px] shadow-box mt-[30px]'>
                        <p className='font-bold font-noto text-[18px] text-[#004D5F]'>基本情報</p>
                        <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px]'>企業名 <span className='text-[#F85B5B]'>*</span></p>
                        <Input className={`max-w-[550px] border-[1px] ${companyNameError !== '' ? 'border-red-700 bg-red-300' : ''}`} type="text" name="email-input" placeholder="例：株式会社サンプル" value={companyName} setValue={(val) => handleCompanyName(val)} />
                        <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px]'>担当者名 <span className='text-[#F85B5B]'>*</span></p>
                        <Input className={`max-w-[550px] border-[1px] ${userNameError !== '' ? 'border-red-700 bg-red-300' : ''}`} type="text" name="email-input" placeholder="例：山田太郎" value={userName} setValue={(val) => handleUserName(val)} />
                        <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px]'>メールアドレス <span className='text-[#F85B5B]'>*</span></p>
                        <Input className={`max-w-[550px] border-[1px] ${emailError !== '' ? 'border-red-700 bg-red-300' : ''}`} type="text" name="email-input" placeholder="例：example@company.com" value={email} setValue={(val) => {handleEmail(val)}} />
                        <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px]'>電話番号 <span className='text-[#F85B5B]'>*</span></p>
                        <Input className={`max-w-[550px] border-[1px] ${phoneError !== '' ? 'border-red-700 bg-red-300' : ''}`} type="text" name="email-input" placeholder="例：03-1234-5678" value={phone} setValue={(val) => handlePhone(val)} />
                        <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px]'>店舗数 <span className='text-[#F85B5B]'>*</span></p>
                        <Input className={`max-w-[550px] border-[1px] ${storeCountError !== '' ? 'border-red-700 bg-red-300' : ''}`} type="text" name="email-input" placeholder="例：10" value={storeCount} setValue={(val) => handleStoreCount(val)} />
                        <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px]'>状態 <span className='text-[#F85B5B]'>*</span></p>
                        <Select
                            name="status"
                            className='max-w-[550px] h-[30px] text-[12px] font-noto bg-white rounded-[4px]'
                            options={[
                                { value: '停止', label: '停止'},
                                { value: '有効', label: '有効' },
                                { value: '審査中', label: '審査中' },
                                { value: '支払い遅延', label: '支払い遅延' },
                            ]}
                            value={status}
                            setValue={setStatus}
                        />

                        {/* Store Preview Section */}
                        {showStorePreview && createdStores.length > 0 && (
                            <div className='border-t-[1px] border-[#CAD9DC] mt-[51px]'>
                                <p className='font-bold font-noto text-[18px] text-[#004D5F] mt-10'>作成される店舗</p>
                                <p className='font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[14px]'>アカウント作成時に以下の店舗が自動的に作成されます</p>
                                <div className='mt-[20px] space-y-3'>
                                    {createdStores.map((store, index) => (
                                        <div key={store._id} className='p-4 border border-[#CAD9DC] rounded-[8px] bg-[#F8F9FA]'>
                                            <div className='flex justify-between items-start'>
                                                <div>
                                                    <p className='font-bold font-noto text-[16px] text-[#004D5F]'>{store.name}</p>
                                                    <p className='font-noto text-[14px] text-[#666666] mt-1'>業態: {store.businessType}</p>
                                                    <p className='font-noto text-[14px] text-[#666666]'>住所: {store.address}</p>
                                                    <p className='font-noto text-[14px] text-[#666666]'>電話: {store.phone}</p>
                                                </div>
                                                <div className='bg-[#00A6CB] text-white px-3 py-1 rounded-full text-xs font-noto'>
                                                    店舗{index + 1}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className=' border-t-[1px] border-[#CAD9DC] mt-[51px]'>
                            <p className='font-bold font-noto text-[18px] text-[#004D5F] mt-10'>プラン設定</p>
                            {planError && <p className='text-red-600 text-sm mt-2'>{planError}</p>}
                            <div className='grid md:grid-cols-3 grid-cols-1 w-full gap-[16px] mt-[20px]'>
                                { userPlans.length > 0 && userPlans.map((plan) => (
                                    <div
                                        key={plan?._id}
                                        className={`col-span-1 h-[354px] max-w-[350px] w-full border-[1px] rounded-[10px] xl:px-[20px] xs:px-[8px] px-[20px] pt-[20px] md:mx-0 mx-auto cursor-pointer ${selectedPlan === plan._id ? 'bg-[#E7F8FC] text-white border-[#00A6CB] border-[4px]' : 'bg-white'}`}
                                        onClick={() => handlePlanSelect(plan?._id)}
                                    >
                                        <p className='font-normal font-noto xl:text-[18px] lg:text-[14px] text-[12px] text-[#06272D]'>{plan.name}</p>
                                        <p className='font-normal font-noto xl:text-[50px] lg:text-[30px] text-[28px] text-[#06272D]'>¥{plan?.price.toLocaleString()}<span className='text-[16px] font-medium text-[#444444]'>/月</span></p>
                                        <div className='h-[200px] border-[1px] border-[#CAD9DC] mt-[16px] pt-[6px] rounded-[5px] py-[10px] xl:px-[10px] xs:px-[5px] px-[20px]'>
                                            <p className='font-noto font-medium text-[12px] text-[#004D5F] border-b-[1px] border-[#CAD9DC] pb-2'>プラン内容</p>
                                            {plan.features.map((feature, index) => (
                                                <p key={index} className='font-noto font-normal text-[12px] text-[#666666] xl:mt-[8px] mt-[6px]'>・{feature}</p>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className='flex gap-[20px] mt-[24px] md:justify-start justify-center'>
                            <Button label='戻る' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={handleSave} />
                            <Button 
                                label={isLoading ? '保存中...' : '保存'} 
                                className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' 
                                onClick={() => !isLoading && handleSave()} 
                            />
                        </div>
                    </div>

                    <BotAlert message={alertMessage} show={alert} setShow={setAlert} variant={variant} />
                </div>
            }
        </>
    )
};

export default CreateAccount;
