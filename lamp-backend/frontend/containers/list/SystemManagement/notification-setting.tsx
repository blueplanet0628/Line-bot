'use client';

import { FC, useEffect, useState } from 'react';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import { getNoticeSetting } from '@/services/api';

interface INotificationSettingProps { }
interface TableData {
    project: string;
    replies: string;
    action: string;
}



const NotificationSetting: FC<INotificationSettingProps> = (props: any) => {

    const [email, setEmail] = useState('');
    const [url, setUrl] = useState('');
    const [isError, setIsError] = useState(false);
    const [isBackup, setIsBackup] = useState(false);
    const [isRegistered, setIsRegistered] = useState(false);
    const [isRegularReport, setIsRegularReport] = useState(false)

    const [noticeSetting, setNoticeSetting] = useState(

    )
    useEffect(() => {
        const fetchNoticeSettings = async () => {
            try {
                const response = await getNoticeSetting();
                if (response && response.data && response.data.length > 0) {
                    setNoticeSetting(response.data[0]);
                }
            } catch(error) {
                console.error("Error fetching notice settings:", error);
            }
        }
        fetchNoticeSettings();
    }, [])
    const handleSave = () => {
        
    };
    
    return (
        <>
            <div className=''>
                <h3 className='text-[30px] font-bold text-[#06272D] font-noto leading-7'>通知設定</h3>
                <p className='font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[11px]'>システム通知の設定を管理します</p>
                <div className='max-w-[1140px] pt-4 px-8 pb-8 bg-white rounded-[10px] shadow-box mt-[30px]'>
                    <p className='font-bold text-[18px text-[#004D5F] font-noto]'>API制限設定</p>
                    <p className='font-noto text-[14px] font-medium text-[#444444] mt-[24px]'>レート制限（リクエスト/分）</p>
                    <Input className="max-w-[500px] mt-[7px] border-[1px]" type="text" name="email-input" placeholder="admin@meotools.com" value={email} setValue={setEmail} />
                    <p className='font-noto text-[14px] font-medium text-[#444444] mt-[24px]'>システム通知</p>
                    <div className='pt-[20px]'>
                        <div className='flex gap-[20px] items-center'>
                            <Input type='checkbox' name='' value={isError} tickWidth={15} setValue={setIsError} className='w-[20px] h-[20px]' />
                            <p className='font-noto font-normal text-[14px] text-[#333333]'>エラー発生時</p>
                        </div>
                        <div className='flex gap-[20px] items-center mt-[12px]'>
                            <Input type='checkbox' name='' value={isBackup} tickWidth={15} setValue={setIsBackup} className='w-[20px] h-[20px]' />
                            <p className='font-noto font-normal text-[14px] text-[#333333]'>バックアップ完了時</p>

                        </div>
                        <div className='flex gap-[20px] items-center mt-[12px]'>
                            <Input type='checkbox' name='' value={isRegistered} tickWidth={15} setValue={setIsRegistered} className='w-[20px] h-[20px]' />
                            <p className='font-noto font-normal text-[14px] text-[#333333]'>アカウント登録</p>
                        </div>
                        <div className='flex gap-[20px] items-center mt-[12px]'>
                            <Input type='checkbox' name='' value={isRegularReport} tickWidth={15} setValue={setIsRegularReport} className='w-[20px] h-[20px]' />
                            <p className='font-noto font-normal text-[14px] text-[#333333]'>定期レポート（週次）</p>
                        </div>
                    </div>
                </div>
                <div className='max-w-[1140px] pt-4 px-8 pb-[72px] bg-white rounded-[10px] shadow-box mt-[16px]'>
                    <p className='font-bold text-[18px text-[#004D5F] font-noto]'>LINE通知設定</p>
                    <p className='font-noto text-[14px] font-medium text-[#444444] mt-[24px]'>Webhook URL</p>
                    <Input className="max-w-[500px] mt-[7px] border-[1px]" type="text" name="url-input" placeholder="https://example.com/webhook/xxx-xxx-xxx" value={url} setValue={setUrl} />
                    <Button label='今すぐバックアップ' className='bg-[#00A6CB] min-w-[180px] text-center flex justify-center rounded-[100px] text-white  py-[6px] font-medium text-[14px] font-noto mt-[20px]' onClick={() => { handleSave }} />
                </div>
                <div className='flex gap-[20px] mt-[24px] md:justify-start justify-center'>
                    <Button label='戻る' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={() => { handleSave }} />
                    <Button label='保存' className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' onClick={() => { handleSave }} />
                </div>
            </div>
        </>
    )
};

export default NotificationSetting;
