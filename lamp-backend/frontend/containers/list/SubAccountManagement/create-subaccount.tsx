'use client';

import { FC, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import { createSubAccount, getSubAccountById, updateSubAccount } from '@/services/api';
import BotAlert from '@/components/BotAlert';

interface ICreateSubAccountProps {}

interface SubAccount {
    _id: string;
    userName: string;
    email: string;
    roleName: string;
    permissions?: {
        linebotSetting: boolean;
        rankingMeasurement: boolean;
        reviewManagement: boolean;
        surveyManagement: boolean;
    };
}

const CreateSubAccount: FC<ICreateSubAccountProps> = (props: any) => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isEditMode, setIsEditMode] = useState(false);
    const [accountId, setAccountId] = useState<string>('');
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [roleName, setRoleName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>('');
    
    // BotAlert states
    const [showAlert, setShowAlert] = useState<boolean>(false);
    const [alertMessage, setAlertMessage] = useState<string>('');
    const [variant, setVariant] = useState<'success' | 'error'>('success');
    
    const [isReviewManagement, setIsReviewManagement] = useState(false);
    const [isRankingMeasurement, setIsRankingMeasurement] = useState(false);
    const [isLineBotManagement, setIsLineBotManagement] = useState(false);
    const [isAnalytics, setIsAnalytics] = useState(false);

    // Check if we're in edit mode and load account data
    useEffect(() => {
        const editId = searchParams.get('edit');
        if (editId) {
            setIsEditMode(true);
            setAccountId(editId);
            loadAccountData(editId);
        }
    }, [searchParams]);

    const loadAccountData = async (id: string) => {
        try {
            setLoading(true);
            console.log("Loading account data for ID:", id);
            const account: SubAccount = await getSubAccountById(id);
            console.log("Loaded account data:", account);
            
            if (account) {
                setName(account.userName || '');
                setEmail(account.email || '');
                setRoleName(account.roleName || '');
                
                if (account.permissions) {
                    console.log("Setting permissions:", account.permissions);
                    setIsReviewManagement(account.permissions.reviewManagement || false);
                    setIsRankingMeasurement(account.permissions.rankingMeasurement || false);
                    setIsLineBotManagement(account.permissions.linebotSetting || false);
                    setIsAnalytics(account.permissions.surveyManagement || false);
                } else {
                    console.log("No permissions found for account");
                }
            } else {
                console.log("No account data returned");
            }
        } catch (error: any) {
            console.error('Error loading account:', error);
            alert('アカウントの読み込みに失敗しました');
        } finally {
            setLoading(false);
        }
    };
    
    const handleSave = async () => {
        // Clear previous errors
        setError('');
        
        // Validate required fields
        if (!name.trim()) {
            setAlertMessage('名前を入力してください');
            setVariant('error');
            setShowAlert(true);
            return;
        }
        if (!email.trim()) {
            setAlertMessage('メールアドレスを入力してください');
            setVariant('error');
            setShowAlert(true);
            return;
        }

        const formData = {
            email: email,
            name: name,
            roleName: roleName,
            permissions: {
                linebotSetting: isLineBotManagement,
                rankingMeasurement: isRankingMeasurement,
                reviewManagement: isReviewManagement,
                surveyManagement: isAnalytics
            }
        }

        try {
            setLoading(true);
            if (isEditMode) {
                // Update existing account
                await updateSubAccount(accountId, formData);
                setAlertMessage('サブアカウントが正常に更新されました');
                setVariant('success');
                setShowAlert(true);
            } else {
                // Create new account
                await createSubAccount(formData);
                setAlertMessage('サブアカウントが正常に作成されました');
                setVariant('success');
                setShowAlert(true);
            }
            
            // Navigate back to account list after a short delay
            setTimeout(() => {
                router.push('/sub-account-list');
            }, 2000);
        } catch (error: any) {
            console.error('Error saving account:', error);
            setAlertMessage(error.message || 'アカウントの保存に失敗しました');
            setVariant('error');
            setShowAlert(true);
        } finally {
            setLoading(false);
        }
    };

    const handleBack = () => {
        router.push('/sub-account-list');
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <p className="text-[#666666]">読み込み中...</p>
            </div>
        );
    }

    return (
        <div>
            <h3 className="text-[30px] font-bold text-[#06272D] font-noto leading-7">
                {isEditMode ? 'サブアカウント編集' : 'サブアカウント作成'}
            </h3>
            <p className="font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[11px]">
                {isEditMode ? '既存のサブアカウントを編集します' : '従業員用のサブアカウントを作成します'}
            </p>
            <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px]'>
                <p className='font-bold font-noto text-[18px] text-[#004D5F]'>基本情報</p>
                <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px] mb-2'>名前 <span className='text-[#F85B5B]'>*</span></p>
                <Input className="max-w-[550px] border-[1px]" type="text" name="name" placeholder="山田 太郎" value={name} setValue={setName} />
                <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px] mb-2'>メールアドレス <span className='text-[#F85B5B]'>*</span></p>
                <Input className="max-w-[550px] border-[1px]" type="text" name="email" placeholder="例：yamada@example.com" value={email} setValue={setEmail} />
                <p className='font-noto font-normal text-[14px] text-[#444444] leading-[16px] mt-[24px] mb-2'>役職 </p>
                <Input className="max-w-[550px] border-[1px]" type="text" name="role" placeholder="例：店長" value={roleName} setValue={setRoleName} />
            </div>


            <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px]'>
                <p className='font-bold font-noto text-[18px] text-[#004D5F]'>権限設定</p>
                <div className="flex gap-[20px] items-center mt-[12px]">
                    <Input type="checkbox" name='' tickWidth={10} className="w-[20px] h-[20px]" value={isReviewManagement} setValue={() => setIsReviewManagement(!isReviewManagement)} />
                    <p className="font-noto font-normal text-[12px] text-[#444444]">クチコミ設定</p>
                </div>
                <p className='font-noto font-normal text-[10px] text-[#444444] mt-1'>口コミの閲覧・返信が可能になります</p>

                <div className="flex gap-[20px] items-center mt-[12px]">
                    <Input type="checkbox" name='' tickWidth={10} className="w-[20px] h-[20px]" value={isRankingMeasurement} setValue={() => setIsRankingMeasurement(!isRankingMeasurement)} />
                    <p className="font-noto font-normal text-[12px] text-[#444444]">順位計測</p>
                </div>
                <p className='font-noto font-normal text-[10px] text-[#444444] mt-1'>検索順位の確認が可能になります</p>


                <div className="flex gap-[20px] items-center mt-[12px]">
                    <Input type="checkbox" name='' tickWidth={10} className="w-[20px] h-[20px]" value={isLineBotManagement} setValue={() => setIsLineBotManagement(!isLineBotManagement)} />
                    <p className="font-noto font-normal text-[12px] text-[#444444]">LINE Bot管理</p>
                </div>
                <p className='font-noto font-normal text-[10px] text-[#444444] mt-1'>LINE Botの設定変更が可能になります</p>


                <div className="flex gap-[20px] items-center mt-[12px]">
                    <Input type="checkbox" name='' tickWidth={10} className="w-[20px] h-[20px]" value={isAnalytics} setValue={() => setIsAnalytics(!isAnalytics)} />
                    <p className="font-noto font-normal text-[12px] text-[#444444]">アナリティクス</p>
                </div>
                <p className='font-noto font-normal text-[10px] text-[#444444] mt-1'>分析レポートの閲覧が可能になります</p>

            </div>
            <div className='flex gap-[20px] mt-[24px] md:justify-start justify-center'>
                <Button label='戻る' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={handleBack} />
                <Button 
                    label={loading ? '処理中...' : (isEditMode ? '更新' : '保存')} 
                    className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' 
                    onClick={() => !loading && handleSave()} 
                />
            </div>
            
            <BotAlert message={alertMessage} show={showAlert} setShow={setShowAlert} variant={variant} />
        </div>
    );
};

export default CreateSubAccount;
