'use client';

import { FC, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import { useUserContext } from '@/contexts/UserProvider';
import { getPlanData, getUserById, updateUserByAdmin } from '@/services/api';
import BotAlert from '@/components/BotAlert';
import Select from '@/components/atoms/select';
import Pagination from '@/components/atoms/pagination';

interface IEditAccountProps {
    userId: string;
}

const EditAccount: FC<IEditAccountProps> = ({ userId }) => {
    console.log("edit account userID", userId)
    const router = useRouter();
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

    interface Plan {
        _id: string
        level: string;
        name: string;
        price: string;
        features: string[];
    }

    const [userPlans, setUserPlans] = useState<Plan[]>([])

    // --- 店舗情報管理 (Store Information Management) UI State ---
    const [stores, setStores] = useState([
        { id: 1, name: '店舗1', status: '有効' },
        { id: 2, name: '店舗2', status: '停止' },
        { id: 3, name: '店舗3', status: '有効' },
        { id: 4, name: '店舗4', status: '有効' },
        { id: 5, name: '店舗5', status: '有効' },
    ]);
    const [currentPage, setCurrentPage] = useState(1);
    const storesPerPage = 5;
    const [deleteMessage, setDeleteMessage] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                console.log("Fetching data for user ID:", userId);
                // Fetch plans
                const plansResponse = await getPlanData();
                setUserPlans(plansResponse);

                // Fetch user data
                const userResponse = await getUserById(userId);
                console.log("User response:", userResponse);
                if (userResponse) {
                    setEmail(userResponse.email || '');
                    setCompanyName(userResponse.companyName || '');
                    setUserName(userResponse.userName || '');
                    setPhone(userResponse.phone || '');
                    setStoreCount(userResponse.storeCount?.toString() || '');
                    setSelectedPlan(userResponse.planId || '');
                    setStatus(userResponse.status || '支払い遅延');
                }
            } catch (error) {
                console.error('Failed to fetch data:', error);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        setStores((prevStores) => {
            let arr = [...prevStores];
            const count = Number(storeCount);
            if (count > arr.length) {
                // Add new stores
                for (let i = arr.length + 1; i <= count; i++) {
                    arr.push({ id: i, name: `店舗${i}`, status: '有効' });
                }
            } else if (count < arr.length) {
                // Remove extra stores
                arr = arr.slice(0, count);
            }
            return arr;
        });
        // If current page is now out of range, go to last page
        const count = Number(storeCount);
        const newTotalPages = Math.max(1, Math.ceil(count / storesPerPage));
        if (currentPage > newTotalPages) setCurrentPage(newTotalPages);
    }, [storeCount]);

    // Pagination logic
    const count = Number(storeCount);
    const totalPages = Math.max(1, Math.ceil(count / storesPerPage));
    const startIdx = (currentPage - 1) * storesPerPage;
    const endIdx = startIdx + storesPerPage;
    const pageStores = stores.slice(startIdx, endIdx);
    // Fill with empty rows if needed
    const rowsToShow: (typeof stores[number] | undefined)[] = [...pageStores];
    while (rowsToShow.length < storesPerPage) {
        rowsToShow.push(undefined);
    }

    // Handle status change
    const handleStoreStatusChange = (id: number, newStatus: string) => {
        setStores((prev) => prev.map(store => store && store.id === id ? { ...store, status: newStatus } : store));
    };

    // --- End 店舗情報管理 UI State ---

    const handleSave = async () => {
        try {
            // Reset all errors first
            setEmailError('');
            setUserNameError('');
            setCompanyNameError('');
            setPhoneError('');
            setStoreCountError('');

            let hasError = false;

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email || !emailRegex.test(email)) {
                setEmailError('有効なメールアドレスを入力してください。');
                hasError = true;
            }

            // User name validation
            if (!userName || userName.trim() === '') {
                setUserNameError('担当者名を入力してください。');
                hasError = true;
            }

            // Company name validation
            if (!companyName || companyName.trim() === '') {
                setCompanyNameError('企業名を入力してください。');
                hasError = true;
            }

            // Phone validation
            if (!phone || phone.trim() === '') {
                setPhoneError('電話番号を入力してください。');
                hasError = true;
            }

            // Store count validation
            if (!storeCount || storeCount.trim() === '') {
                setStoreCountError('店舗数を入力してください。');
                hasError = true;
            }

            // If no errors, proceed with save
            if (!hasError) {
                const data = {
                    userName,
                    companyName,
                    email,
                    phone,
                    storeCount,
                    planId: selectedPlan,
                    status
                }
                const response = await updateUserByAdmin(userId, data);
                if(response !== undefined && response !== null) {
                    setAlertMessage('正常に更新されました');
                    setVariant('success');
                    setAlert(true);
                    // Add a small delay before navigation to show the success message
                    setTimeout(() => {
                        router.push('/account-list');
                    }, 1000);
                }
            } else {
                setAlertMessage('必須項目を入力してください。');
                setVariant('error');
                setAlert(true);
            }
        } catch (error) {
            console.error('Failed to update user:', error);
            setAlertMessage('更新に失敗しました');
            setVariant('error');
            setAlert(true);
        }
    };

    const { userInfo } = useUserContext();

    const handlePlanSelect = (_id: string) => {
        setSelectedPlan(_id);
    };

    const handleUserName = (value:string) => {
        setUserName(value);
        setUserNameError('')
    }
    const handleCompanyName = (value:string) => {
        setCompanyName(value);
        setCompanyNameError('')
    }
    const handleEmail = (value:string) => {
        setEmail(value);
        setEmailError('')
    }
    const handlePhone = (value:string) => {
        setPhone(value);
        setPhoneError('')
    }
    const handleStoreCount = (value:string) => {
        setStoreCount(value);
        setStoreCountError('')
    }

    const handleBack = () => {
        router.push('/account-list');
    };

    // --- BasicInfoSection Component ---
    const BasicInfoSection = ({
        companyName, setCompanyName, companyNameError,
        userName, setUserName, userNameError,
        email, setEmail, emailError,
        phone, setPhone, phoneError,
        handleCompanyName, handleUserName, handleEmail, handlePhone
    }: any) => (
        <div className='max-w-[1140px] pt-4 md:px-8 px-4 pb-8 bg-white rounded-[10px] shadow-box mt-[30px]'>
            <p className='font-bold font-noto text-[18px] text-[#004D5F] mb-4'>基本情報</p>
            <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px]'>企業名 <span className='text-[#F85B5B]'>*</span></p>
            <Input className={`max-w-[550px] border-[1px] ${companyNameError !== '' ? 'border-red-700 bg-red-300' : ''}`} type="text" name="email-input" placeholder="例：株式会社サンプル" value={companyName} setValue={handleCompanyName} />
            <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px]'>担当者名 <span className='text-[#F85B5B]'>*</span></p>
            <Input className={`max-w-[550px] border-[1px] ${userNameError !== '' ? 'border-red-700 bg-red-300' : ''}`} type="text" name="email-input" placeholder="例：山田太郎" value={userName} setValue={handleUserName} />
            <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px]'>メールアドレス <span className='text-[#F85B5B]'>*</span></p>
            <Input className={`max-w-[550px] border-[1px] ${emailError !== '' ? 'border-red-700 bg-red-300' : ''}`} type="text" name="email-input" placeholder="例：example@company.com" value={email} setValue={handleEmail} />
            <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px]'>電話番号 <span className='text-[#F85B5B]'>*</span></p>
            <Input className={`max-w-[550px] border-[1px] ${phoneError !== '' ? 'border-red-700 bg-red-300' : ''}`} type="text" name="email-input" placeholder="例：03-1234-5678" value={phone} setValue={handlePhone} />
        </div>
    );
    // --- End BasicInfoSection ---

    // --- PlanSettingsSection Component ---
    const PlanSettingsSection = ({ userPlans, selectedPlan, handlePlanSelect, status, setStatus }: any) => (
        <div className='max-w-[1140px] pt-4 md:px-8 px-4 pb-8 bg-white rounded-[10px] shadow-box mt-[30px]'>
            <p className='font-bold font-noto text-[18px] text-[#004D5F] mb-4'>プラン設定</p>
            <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px]'>状態 <span className='text-[#F85B5B]'>*</span></p>
            <Select
                name="status"
                className='max-w-[550px] h-[30px] text-[12px] font-noto bg-white rounded-[4px]'
                options={[
                    { value: '有効', label: '有効' },
                    { value: '審査中', label: '審査中' },
                    { value: '支払い遅延', label: '支払い遅延' },
                    { value: '停止', label: '停止'}
                ]}
                value={status}
                setValue={setStatus}
            />
            <div className='grid md:grid-cols-3 grid-cols-1 w-full gap-[16px] mt-[20px]'>
                { userPlans.length > 0 && userPlans.map((plan: any) => (
                    <div
                        key={plan?._id}
                        className={`col-span-1 h-[354px] max-w-[350px] w-full border-[1px] rounded-[10px] xl:px-[20px] xs:px-[8px] px-[20px] pt-[20px] md:mx-0 mx-auto cursor-pointer ${selectedPlan === plan._id ? 'bg-[#E7F8FC] text-white border-[#00A6CB] border-[4px]' : 'bg-white'}`}
                        onClick={() => handlePlanSelect(plan?._id)}
                    >
                        <p className='font-normal font-noto xl:text-[18px] lg:text-[14px] text-[12px] text-[#06272D]'>{plan.name}</p>
                        <p className='font-normal font-noto xl:text-[50px] lg:text-[30px] text-[28px] text-[#06272D]'>¥{plan?.price.toLocaleString()}<span className='text-[16px] font-medium text-[#444444]'>/月</span></p>
                        <div className='h-[200px] border-[1px] border-[#CAD9DC] mt-[16px] pt-[6px] rounded-[5px] py-[10px] xl:px-[10px] xs:px-[5px] px-[20px]'>
                            <p className='font-noto font-medium text-[12px] text-[#004D5F] border-b-[1px] border-[#CAD9DC] pb-2'>プラン内容</p>
                            {plan.features.map((feature: any, index: number) => (
                                <p key={index} className='font-noto font-normal text-[12px] text-[#666666] xl:mt-[8px] mt-[6px]'>・{feature}</p>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
    // --- End PlanSettingsSection ---

    return (
        <>
            {
                userInfo?.role === 'customer' ?
                <div className=''>
                </div>
                :
                <div className=''>
                    <h3 className='text-[24px] font-bold text-[#06272D] font-noto leading-7'>アカウント編集</h3>
                    <p className='font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[14px]'>アカウント情報の編集を行います</p>
                    <BasicInfoSection
                        companyName={companyName} setCompanyName={setCompanyName} companyNameError={companyNameError}
                        userName={userName} setUserName={setUserName} userNameError={userNameError}
                        email={email} setEmail={setEmail} emailError={emailError}
                        phone={phone} setPhone={setPhone} phoneError={phoneError}
                        handleCompanyName={handleCompanyName}
                        handleUserName={handleUserName}
                        handleEmail={handleEmail}
                        handlePhone={handlePhone}
                    />
                    <PlanSettingsSection
                        userPlans={userPlans}
                        selectedPlan={selectedPlan}
                        handlePlanSelect={handlePlanSelect}
                        status={status}
                        setStatus={setStatus}
                    />
                    {/* --- 店舗情報管理 Section --- */}
                    <div className='max-w-[1140px] pt-4 md:px-8 px-4 pb-8 bg-white rounded-[10px] shadow-box mt-[30px]'>
                        <p className='font-bold font-noto text-[18px] text-[#004D5F] mb-4'>店舗情報管理</p>
                        <div className='mb-4'>
                            <label className='font-noto text-[14px] text-[#444] mr-2'>店舗数 <span className="text-[#F85B5B]">*</span></label>
                            <input
                                type='number'
                                className={`border rounded px-2 py-1 w-20 text-center bg-[#F7F7F7] ${storeCountError !== '' ? 'border-red-700 bg-red-300' : ''}`}
                                value={storeCount}
                                onChange={e => handleStoreCount(e.target.value)}
                                min={0}
                            />
                        </div>
                        <div className='overflow-x-auto rounded-[10px] bg-[#F9FBFC]'>
                            <table className='w-full text-left'>
                                <thead>
                                    <tr className='bg-[#E9F1F3] text-[#7A9297] text-[14px]'>
                                        <th className='py-2 px-4 font-noto font-bold'>店舗名</th>
                                        <th className='py-2 px-4 font-noto font-bold'>状態</th>
                                        <th className='py-2 px-4 font-noto font-bold'>操作</th>
                                        <th className='py-2 px-4 font-noto font-bold'></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rowsToShow.map((store, idx) => (
                                        <tr key={store ? store.id : `empty-${idx}`} className='border-b last:border-b-0'>
                                            <td className='py-3 px-4 font-noto text-[15px]'>
                                                {store ? store.name : ''}
                                            </td>
                                            <td className='py-3 px-4'>
                                                {store ? (
                                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[13px] font-noto ${store.status === '有効' ? 'bg-[#E3F7F3] text-[#3AC1A4]' : 'bg-[#F3F3F3] text-[#B3B3B3]'}`}>
                                                        {store.status === '有効' ? (
                                                            <svg className='w-4 h-4 mr-1' fill='none' stroke='#3AC1A4' strokeWidth='2' viewBox='0 0 24 24'><circle cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='2' fill='white'/><path d='M8 12l2 2 4-4' stroke='currentColor' strokeWidth='2' fill='none'/></svg>
                                                        ) : (
                                                            <svg className='w-4 h-4 mr-1' fill='none' stroke='#B3B3B3' strokeWidth='2' viewBox='0 0 24 24'><circle cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='2' fill='white'/><line x1='8' y1='12' x2='16' y2='12' stroke='currentColor' strokeWidth='2'/></svg>
                                                        )}
                                                        {store.status}
                                                    </span>
                                                ) : ''}
                                            </td>
                                            <td className='py-3 px-4 flex gap-2 items-center'>
                                                {store ? (
                                                    <Select
                                                        name={`store-status-${store.id}`}
                                                        className='max-w-[150px] h-[30px] text-[12px] font-noto bg-white rounded-[4px]'
                                                        options={[
                                                            { value: '有効', label: '有効' },
                                                            { value: '停止', label: '停止' }
                                                        ]}
                                                        value={store.status}
                                                        setValue={(val: string) => handleStoreStatusChange(store.id, val)}
                                                    />
                                                ) : ''}
                                            </td>
                                            <td className='py-3 px-4'>
                                                {store ? (
                                                    <button className='bg-[#FF6B6B] text-white px-6 py-1 rounded-full font-noto text-[14px] flex items-center gap-1'>
                                                        <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path opacity="0.5" d="M1 2.94118H11M4.125 1H7.875M4.75 9.41176V5.52941M7.25 9.41176V5.52941M8.1875 12H3.8125C3.12214 12 2.5625 11.4206 2.5625 10.7059L2.27713 3.61517C2.26233 3.24756 2.5462 2.94118 2.90158 2.94118H9.09842C9.4538 2.94118 9.73767 3.24756 9.72287 3.61517L9.4375 10.7059C9.4375 11.4206 8.87786 12 8.1875 12Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                                                        </svg>
                                                        削除
                                                    </button>
                                                ) : ''}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className='flex justify-between items-center mt-2'>
                            <span className='text-[13px] text-[#7A9297] font-noto'>全{count}件中 {startIdx + 1}-{Math.min(endIdx, count)}件を表示</span>
                            <div className='flex items-center gap-2'>
                                <Pagination
                                    totalPages={totalPages}
                                    currentPage={currentPage}
                                    handlePage={setCurrentPage}
                                />
                            </div>
                        </div>
                        {deleteMessage && (
                            <div className='bg-[#FFEAEA] text-[#FF6B6B] px-4 py-2 rounded mt-3 font-noto text-[14px]'>
                                {deleteMessage}
                            </div>
                        )}
                    </div>
                    {/* --- End 店舗情報管理 Section --- */}
                    <div className='flex gap-[20px] mt-[24px] md:justify-start justify-center mb-10'>
                        <Button label='戻る' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={handleBack} />
                        <Button label='保存' className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' onClick={handleSave} />
                    </div>
                </div>
            }
        </>
    )
};

export default EditAccount;