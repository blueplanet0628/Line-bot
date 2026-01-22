'use client';

import { FC, useState, useEffect } from 'react';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import Select from '@/components/atoms/select';
import axiosApi from '@/services/axiosApi';

interface ILineNotificationSettingProps { }

const LineNotificationSetting: FC<ILineNotificationSettingProps> = (props: any) => {

    const [sendTime, setSendTime] = useState('1');
    const [reservationTime, setReservationTime] = useState('1');
    const [deliverySchedule, setDeliverySchedule] = useState('1');
    const [lineAccountEmail, setLineAccountEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    // Fetch settings on component mount
    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            setLoading(true);
            const response = await axiosApi.get('/api/private/line/notification-settings');
            
            if (response.data.success) {
                setSendTime(response.data.data.afterTime?.toString() || '1');
                setReservationTime(response.data.data.reserveTime?.toString() || '1');
                setDeliverySchedule(response.data.data.regularTime || '1');
                setLineAccountEmail(response.data.data.testAccount || '');
            }
        } catch (error) {
            console.error('Error fetching settings:', error);
            setMessage('設定の取得に失敗しました');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        try {
            setLoading(true);
            setMessage('');

            const response = await axiosApi.post('/api/private/line/notification-settings', {
                afterTime: parseInt(sendTime),
                reserveTime: parseInt(reservationTime),
                regularTime: deliverySchedule,
                testAccount: lineAccountEmail
            });
            
            if (response.data.success) {
                setMessage('設定が正常に保存されました');
            } else {
                setMessage(response.data.message || '保存に失敗しました');
            }
        } catch (error) {
            console.error('Error saving settings:', error);
            setMessage('保存に失敗しました');
        } finally {
            setLoading(false);
        }
    };

    const handleTestNotification = async () => {
        try {
            setLoading(true);
            setMessage('');

            const response = await axiosApi.post('/api/private/line/test-notification', {
                testAccount: lineAccountEmail
            });
            
            if (response.data.success) {
                setMessage('テスト通知が正常に送信されました');
            } else {
                setMessage(response.data.message || 'テスト通知の送信に失敗しました');
            }
        } catch (error) {
            console.error('Error sending test notification:', error);
            setMessage('テスト通知の送信に失敗しました');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className=''>
                <h3 className="text-[30px] font-bold text-[#06272D] font-noto leading-7">通知設定</h3>
                <p className="font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[11px]">LINE Botからの自動通知の設定を行います</p>
                
                {message && (
                    <div className={`mt-4 p-3 rounded ${message.includes('成功') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {message}
                    </div>
                )}

                <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px]'>
                    <p className='font-bold font-noto text-[18px] text-[#004D5F]'>通知タイミング</p>

                    <p className='font-noto font-medium text-[14px] text-[#444444] mt-[15px]'>施術後のアンケート送信</p>
                    <p className='font-noto font-normal text-[12px] text-[#A6B3B5] mb-[11px]'>施術完了後、どのタイミングでアンケートを送信するか設定できます</p>
                    <Select
                        className="w-[110px] h-[40px] rounded-[4px]"
                        name="send-time"
                        value={sendTime}
                        setValue={setSendTime}
                        options={[
                            { value: "1", label: "1時間後" },
                            { value: "3", label: "3時間後" },
                            { value: "6", label: "6時間後" },
                            { value: "12", label: "12時間後" }
                        ]}
                    />

                    <p className='font-noto font-medium text-[14px] text-[#444444] mt-[20px]'>予約リマインド</p>
                    <p className='font-noto font-normal text-[12px] text-[#A6B3B5] mb-[11px]'>予約時間の何時間前にリマインドを送信するか設定できます</p>
                    <Select
                        className="w-[110px] h-[40px] rounded-[4px]"
                        name="reservation-time"
                        value={reservationTime}
                        setValue={setReservationTime}
                        options={[
                            { value: "1", label: "1時間前" },
                            { value: "3", label: "3時間前" },
                            { value: "6", label: "6時間前" },
                            { value: "12", label: "12時間前" },
                            { value: "24", label: "24時間前" }
                        ]}
                    />

                    <p className='font-noto font-medium text-[14px] text-[#444444] mt-[20px]'>  定期配信</p>
                    <p className='font-noto font-normal text-[12px] text-[#A6B3B5] mb-[11px]'>キャンペーンなどの定期的な配信スケジュールを設定できます</p>
                    <Select
                        className="w-[110px] h-[40px] rounded-[4px]"
                        name="delivery-schedule"
                        value={deliverySchedule}
                        setValue={setDeliverySchedule}
                        options={[
                            { value: "1", label: "毎月1日" },
                            { value: "15", label: "毎月15日" },
                            { value: "30", label: "毎月30日" },
                            { value: "weekly", label: "毎週" },
                            { value: "none", label: "なし" }
                        ]}
                    />
                </div>

                <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px]'>
                    <p className='font-bold font-noto text-[18px] text-[#004D5F]'>通知テスト</p>
                    <p className='font-noto font-medium text-[14px] text-[#444444] mt-[15px]'>テスト用のLINEアカウント</p>
                    <div className='md:flex gap-4 items-center whitespace-nowrap'>
                        <Input className="min-w-[550px] border-[1px]" type="text" name="email-input" placeholder="yamada@example.com" value={lineAccountEmail} setValue={setLineAccountEmail} />
                        <Button 
                            label={loading ? '送信中...' : 'テスト送信'} 
                            className='bg-[#00A6CB] min-w-[120px] text-center flex justify-center rounded-[100px] text-white h-[32px] font-medium text-[14px] font-noto md:mt-0 mt-2' 
                            onClick={handleTestNotification}
                        />
                    </div>
                </div>
                <div className='flex gap-[20px] mt-[24px] md:justify-start justify-center'>
                    <Button 
                        label='戻る' 
                        className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' 
                        onClick={() => {}} 
                    />
                    <Button 
                        label={loading ? '保存中...' : '保存'} 
                        className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' 
                        onClick={handleSave}
                    />
                </div>
            </div>
        </>
    )
};

export default LineNotificationSetting;
