// components/SystemSetting.tsx

'use client';

import { FC, useEffect, useState } from 'react';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import ToggleSwitch from '@/components/ToggleSwitch';
import TextArea from '@/components/atoms/textarea';
import Table from '@/components/atoms/table';
import Select from '@/components/atoms/select';
import { getDataSetting, getGeneralSetting, getSecuritySetting } from '@/services/api';

interface ISystemSettingProps { }

interface TableData {
    backupDate: string;
    size: string;
    status: string;
}


const SystemSetting: FC<ISystemSettingProps> = (props: any) => {
    const [activeTab, setActiveTab] = useState<string>('tab1');
    // const [frequency, setFrequency] = useState<string>('');
    // const [time, setTime] = useState<string>('');
    // const [maintainMode, setMaintainMode] = useState<boolean>(false);
    // const [registerLimitaion, setRegisterLimitaion] = useState<boolean>(false);
    // const [logLastPeriod, setLogLastPeriod] = useState<boolean>(false);
    // const [isDataEncryption, setIsDataEncryption] = useState<boolean>(false);

    const [generalSetting, setGeneralSetting] = useState({
        serviceName: '',
        passwordPolicy: '',
        maintainMode: false,
        registerLimitation: true,
        logLastPeriod: '',
        autoBackupCycle: ''
    })

    const [securitySetting, setSecuritySetting] = useState({
        twoFactorAuth: false,
        sessionTimeout: 10,
        ipLimitation: [''],
        encodingSetting: '',
        dataEncoding: false
    })

    const [dataSetting, setDataSetting] = useState({
        autoBackupCycle: '',
        time: '',
        logDataClean: '',
        analysisDataClean: "180日",
        backupClean: "30日"
    })

    const updateSetting = (key: string, value: string | boolean) => {
        setGeneralSetting((prevSettings) => ({
          ...prevSettings,
          [key]: value,
        }));
      };
    
    const updateSecuritySetting = (key: string, value: string | boolean) => {
        setSecuritySetting((prevSettings) => ({
            ...prevSettings,
            [key]: value,
        }));
    };
    
    const updateDataSetting = (key: string, value: string | boolean) => {
        setDataSetting((prevSettings) => ({
            ...prevSettings,
            [key]: value,
        }));
    };

    const saveGeneralSetting = (e: { serviceName: string; passwordPolicy: string; maintainMode: boolean; registerLimitation: boolean; logLastPeriod: string; autoBackupCycle: string; }) => {
        
    };

    const saveSecuritySetting = (e: { twoFactorAuth: boolean; sessionTimeout: number; ipLimitation: string[]; encodingSetting: string; dataEncoding: boolean; }) => {

    };

    const saveDataSetting = (e: { autoBackupCycle: string; time: string; logDataClean: string; }) => {

    };

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const tableData: TableData[] = [
        { backupDate: '2024/04/26 03:00', size: '2.1 GB', status: '成功' },
        { backupDate: '2024/04/25 03:00', size: '2.0 GB', status: '失敗' },
        { backupDate: '2024/04/25 03:00', size: '2.0 GB', status: '成功' },
    ];

    const headerData = [
        { key: 'backupDate', displayName: 'バックアップ日時' },
        { key: 'size', displayName: 'サイズ' },
        { key: 'status', displayName: 'ステータス' },
        { key: 'restore', displayName: '操作' },
    ];

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentData = tableData.slice(indexOfFirstItem, indexOfLastItem);

    const handleSave = async() => {
        try {
            if (activeTab === 'tab1') {
                await saveGeneralSetting(generalSetting);
            } else if (activeTab === 'tab2') {
                await saveSecuritySetting(securitySetting);
            } else if (activeTab === 'tab3') {
                await saveDataSetting(dataSetting);
            }
            console.log("Settings saved successfully");
        } catch (error) {
            console.error('Error saving settings:', error)
        }
    }

    useEffect(() => {
        const fetchGeneralSettings = async () => {
            try {
                const response = await getGeneralSetting();
                if (response && response.length > 0) {
                    setGeneralSetting(response[0]);
                }
            } catch(error) {
                console.error("Error fetching general settings:", error);
            }
        }
        fetchGeneralSettings();
    }, [])

    useEffect(() => {
        const fetchSecuritySettings = async () => {
            try {
                const response = await getSecuritySetting();
                if (response && response.length > 0) {
                    setSecuritySetting(response[0]);
                }
            } catch (error) {
                console.error("Error fetching security settings:", error);
            }
        }
        fetchSecuritySettings();
    },[])
    
    useEffect(() => {
        const fetchDataSettings = async () => {
            try {
                const response = await getDataSetting();
                if (response && response.length > 0) {
                    setDataSetting(response[0]);
                }
            } catch (error) {
                console.error("Error fetching data settings", error);
            }
        }
        fetchDataSettings();
    }, [])
    const handleTab = (tab: string) => {
        setActiveTab(tab);
    };

    const checkValid = () => { };

    return (
        <div>
            <h3 className="text-[30px] font-bold text-[#06272D] font-noto leading-7">
            システム設定
            </h3>
            <div className='bg-white shadow-box max-w-[1140px] rounded-[10px] p-[20px] mt-[27px]'>
                <div className="w-full backdrop-blur-lg whitespace-nowrap flex border-b-[#CAD9DC] border-b-[1px] h-[40px] overflow-auto">
                    <Button
                        label="一般設定"
                        icon="/images/icons/button/ic__button_system_setting.svg"
                        className={`text-[14px] font-noto min-w-[130px] text-[#004D5F] font-medium py-4 md:px-8 px-3 rounded-tl-[8px] rounded-tr-[8px] ${activeTab === 'tab1'
                            ? 'bg-[#E7F8FC]'
                            : ''
                            } hover:bg-[#E7F8FC]`}
                        onClick={() => handleTab('tab1')}
                    />
                    <Button
                        label="セキュリティ"
                        icon="/images/icons/button/ic__button_system_lock.svg"
                        className={`text-[14px] font-noto min-w-[130px] text-[#004D5F] font-medium py-4 md:px-8 px-3 rounded-tl-[8px] rounded-tr-[8px] ${activeTab === 'tab2'
                            ? 'bg-[#E7F8FC]'
                            : ''
                            } hover:bg-[#E7F8FC]`}
                        onClick={() => handleTab('tab2')}
                    />
                    <Button
                        label="データ管理"
                        icon="/images/icons/button/ic__button_system_data.svg"
                        className={`text-[14px] font-noto min-w-[130px] text-[#004D5F] font-medium py-4 md:px-8 px-3 rounded-tl-[8px] rounded-tr-[8px] ${activeTab === 'tab3'
                            ? 'bg-[#E7F8FC]'
                            : ''
                            } hover:bg-[#E7F8FC]`}
                        onClick={() => handleTab('tab3')}
                    />
                </div>
                {
                    activeTab == 'tab1' &&
                    <div className="">
                        <div>
                            <p className="font-noto font-bold text-[18px] text-[#004D5F] leading-[16px] mt-[29px]">サービス基本設定</p>
                            <p className="font-noto font-medium text-[14px] text-[#444444]] mt-[16px]">
                                サービス名
                            </p>
                            <Input
                                className="max-w-[550px] border-[1px] mt-2"
                                type="text"
                                name="email-input"
                                placeholder="MEOツール"
                                value={generalSetting['serviceName']}
                                setValue={(e) => updateSetting('serviceName', e)}
                            />
                            <p className="font-noto font-medium text-[14px] text-[#444444]] mt-[24px] mb-2">
                                メンテナンスモード
                            </p>
                            <div className="flex items-center">
                                <ToggleSwitch
                                    checked={generalSetting['maintainMode']}
                                    onChange={(e) => updateSetting('maintainMode', e)}
                                />
                                <p className="font-normal font-noto text-[12px] text-[#a6b3b5] ml-4">
                                    {generalSetting['maintainMode'] ? '有効' : '無効'}
                                </p>
                            </div>
                        </div>
                        <div className='mt-4 border-t-[1px] border-[#CAD9DC]'>
                            <p className="font-noto font-bold text-[18px] text-[#004D5F] leading-[16px] mt-[29px]">アカウント設定</p>
                            <p className="font-noto font-medium text-[14px] text-[#444444]] mt-4 mb-3">
                                新規登録の制限
                            </p>
                            <div className="flex items-center">
                                <ToggleSwitch
                                    checked={generalSetting['registerLimitation']}
                                    onChange={(e) => updateSetting('registerLimitation', e)}
                                />
                                <p className="font-normal font-noto text-[12px] text-[#a6b3b5] ml-4">
                                    {generalSetting['registerLimitation'] ? '有効' : '無効'}
                                </p>
                            </div>
                            <p className="font-noto font-medium text-[14px] text-[#444444]] mt-[24px]">
                                パスワードポリシー
                            </p>
                            <Input
                                className="max-w-[550px] border-[1px] mt-2"
                                type="text"
                                name="email-input"
                                placeholder="8文字以上、英数字混在必須"
                                value={generalSetting['passwordPolicy']}
                                setValue={(e) => updateSetting('SetPasswordPolicy', e)}
                            />
                        </div>
                        <div className='mt-4 border-t-[1px] border-[#CAD9DC]'>
                            <p className="font-noto font-bold text-[18px] text-[#004D5F] leading-[16px] mt-[29px]">データ保存設定</p>
                            <p className="font-noto font-medium text-[14px] text-[#444444]] mt-4">
                                ログ保存期間
                            </p>
                            <Input
                                className="max-w-[160px] border-[1px] mt-2"
                                type="text"
                                name="email-input"
                                placeholder="90日"
                                value={generalSetting['logLastPeriod']}
                                setValue={(e) => updateSetting('logLastPeriod', e)}
                            />
                            <p className="font-noto font-medium text-[14px] text-[#444444]] mt-4">
                                自動バックアップ頻度
                            </p>
                            <Input
                                className="max-w-[160px] border-[1px] mt-2"
                                type="text"
                                name="email-input"
                                placeholder="毎日"
                                value={generalSetting['autoBackupCycle']}
                                setValue={(e) => updateSetting('autoBackupCycle', e)}
                            />
                        </div>
                        <div className='flex gap-[20px] mt-[24px] md:justify-start justify-center'>
                            <Button label='戻る' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={() => { handleSave }} />
                            <Button label='保存' className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' onClick={() => { handleSave }} />
                        </div>
                    </div>
                }
                {
                    activeTab == 'tab2' &&
                    <div className="">
                        <div>
                            <p className="font-noto font-bold text-[18px] text-[#004D5F] leading-[16px] mt-[29px]">バックアップ設定</p>
                            <p className="font-noto font-medium text-[14px] text-[#444444]] mt-[24px] mb-2">
                            2要素認証強制
                            </p>
                            <div className="flex items-center">
                                <ToggleSwitch
                                    checked={securitySetting['twoFactorAuth']}
                                    onChange={(e) => updateSecuritySetting('twoFactorAuth', e)}
                                />
                                <p className="font-normal font-noto text-[12px] text-[#a6b3b5] ml-4">
                                    {securitySetting['twoFactorAuth'] ? '有効' : '無効'}
                                </p>
                            </div>
                            <p className="font-noto font-medium text-[14px] text-[#444444]] mt-[19px]">
                                セッションタイムアウト
                            </p>
                            <Select
                                name="session-timeout"
                                className="max-w-[110px] mt-1 h-[40px]"
                                options={[
                                    { value: "30分", label: "30分" },
                                    { value: "20分", label: "20分" },
                                    { value: "10分", label: "10分" }
                                ]}
                                value={securitySetting['sessionTimeout']?.toString()}
                                setValue={(e) => updateSecuritySetting('sessionTimeout', e)}
                            />
                            <p className="font-noto font-medium text-[14px] text-[#444444]] mt-[19px]">IPアクセス制限</p>
                            <TextArea
                                name="ipprotection"
                                placeholder=""
                                value={securitySetting['ipLimitation'].toString()}
                                setValue={(e) => updateSecuritySetting('ipLimitation', e)}
                                rows={4}
                                className="border-[1px] mt-2 max-w-[550px]"
                            />
                        </div>
                        <div className='mt-4 border-t-[1px] border-[#CAD9DC]'>
                            <p className="font-noto font-bold text-[18px] text-[#004D5F] leading-[16px] mt-[29px]">暗号化設定</p>
                            <p className="font-noto font-medium text-[14px] text-[#444444]] mt-4">
                            SSL/TLSバージョン
                            </p>
                            <Input
                                className="max-w-[110px] border-[1px]"
                                type="text"
                                name="session-timeout"
                                placeholder=""
                                value={securitySetting['encodingSetting']}
                                setValue={(e) => updateSecuritySetting('encodingSetting', e)}
                            />

                            <p className="font-noto font-medium text-[14px] text-[#444444]] mt-[16px] mb-2">
                                データ暗号化
                            </p>
                            <div className="flex items-center">
                                <ToggleSwitch
                                    checked={securitySetting['dataEncoding']}
                                    onChange={(e) => updateSecuritySetting('dataEncoding', e)}
                                />
                                <p className="font-normal font-noto text-[12px] text-[#a6b3b5] ml-4">
                                    {securitySetting['dataEncoding'] ? '有効' : '無効'}
                                </p>
                            </div>
                        </div>
                        <div className='flex gap-[20px] mt-[24px] md:justify-start justify-center'>
                            <Button label='戻る' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={() => { handleSave }} />
                            <Button label='保存' className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' onClick={() => { handleSave }} />
                        </div>
                    </div>
                }
                {
                    activeTab == 'tab3' &&
                    <div className="">
                        <div>
                            <p className="font-noto font-bold text-[18px] text-[#004D5F] leading-[16px] mt-[29px]">データバックアップ</p>
                            <p className="font-noto font-medium text-[14px] text-[#444444]] mt-[16px]">自動バックアップ</p>
                            <div className='rounded-md max-w-[550px] mt-[17px] md:flex block gap-[60px]'>
                                <div className='flex gap-[10px] items-center'>
                                    <p className="font-noto font-medium text-[14px] text-[#444444] whitespace-nowrap">頻度</p>
                                    <Select
                                        name="frequency"
                                        className="max-w-[120px] rounded-[4px] max-h-[32px] min-h-[40px] min-w-[110px]"
                                        options={[
                                            { value: "毎日", label: "毎日" },
                                            { value: "毎週", label: "毎週" },
                                            { value: "毎月", label: "毎月" }
                                        ]}
                                        value={dataSetting['autoBackupCycle']}
                                        setValue={(e) => updateDataSetting('autoBackupCycle', e)}
                                    />
                                </div>
                                <div className='flex gap-[10px] items-center md:mt-0 mt-2'>
                                    <p className="font-noto font-medium text-[14px] text-[#444444] whitespace-nowrap">時間</p>
                                    <Select
                                        name="time"
                                        className="max-w-[120px] rounded-[4px] max-h-[32px] min-h-[40px] min-w-[110px]"
                                        options={[
                                            { value: "03:00", label: "03:00" },
                                            { value: "04:00", label: "04:00" },
                                            { value: "05:00", label: "05:00" },
                                        ]}
                                        value={dataSetting['time']}
                                        setValue={(e) => updateDataSetting('time', e)}
                                    />
                                </div>
                            </div>
                            <Button label='今すぐバックアップ' className='bg-[#00A6CB] min-w-[180px] text-center flex justify-center rounded-[100px] text-white  py-[6px] font-medium text-[14px] font-noto mt-[20px]' onClick={() => { handleSave }} />
                        </div>
                        <div className='pb-[35px] border-t-[1px] border-t-[#CAD9DC] mt-[35px]'>
                            <p className="font-noto font-bold text-[18px] text-[#004D5F] leading-[16px] mt-[29px]">バックアップリストア</p>
                            <div className='border-[1px] border-[#E0E0E0] rounded-md w-full mt-[19px] overflow-y-hidden'>
                                <Table
                                    headers={headerData}
                                    data={currentData.map((row) => ({
                                        ...row,
                                        status: (
                                            <Button
                                                icon={row.status=='成功' ? '/images/icons/status/ic__completed.svg' : row.status=='失敗' ? "/images/icons/status/ic__delay_payment.svg":''}
                                                label={row.status}
                                                onClick={() => checkValid()}
                                                className={`text-[12px] font-normal font-noto px-[20px] bg-[#4CAF501A] py-[5px] rounded-[20px] ${row.status === '成功'
                                                    ? 'text-[#4CAF50]'
                                                    : row.status === '審査中'
                                                        ? 'text-[#FFA000]'
                                                        : 'text-[#F44336] bg-[#feebeb]'
                                                    }`}
                                            />
                                        ),
                                        restore: (
                                            <Button
                                                label="リストア"
                                                onClick={() => checkValid()}
                                                className="bg-white text-[#004D5F] text-[14px] font-normal font-noto px-[32px] py-[8px] rounded-[100px] border-[#ccdbdf] border-[1px] hover:text-white hover:bg-[#00A6CB]"
                                            />
                                        ),


                                    })
                                )}
                                headerClassName="bg-[#CAD9DC]"
                                bodyClassName="border-t-[1px] border-t-[#CAD9DC]"
                                />

                            </div>
                        </div>
                        <div className='mt-[26px] pb-[15px] border-t-[1px] border-t-[#CAD9DC]'>
                            <p className="font-noto font-bold text-[18px] text-[#004D5F] leading-[16px] mt-[29px]">データ削除設定</p>
                            <p className="font-noto font-medium text-[14px] text-[#444444]] mt-[16px]">自動データクリーンアップ</p>
                            <div className='rounded-md mt-2 whitespace-nowrap md:flex gap-[60px] block'>
                                <div className='flex gap-[20px] items-center'>
                                    <p className="font-noto font-normal text-[12px] text-[#444444]">ログデータ</p>
                                    <Input
                                        className="max-w-[120px] min-h-[40px] rounded-[4px] border-[1px]"
                                        type="text"
                                        name="frequency"
                                        placeholder="90日"
                                        value={dataSetting['logDataClean']}
                                        setValue={(e) => updateDataSetting('logDataClean', e)}
                                    />
                                </div>
                                <div className='flex gap-[20px] items-center md:mt-0 mt-2'>
                                    <p className="font-noto font-normal text-[12px] text-[#444444]">分析データ</p>
                                    <Input
                                        className="max-w-[120px] min-h-[40px] rounded-[4px] border-[1px]"
                                        type="text"
                                        name="time"
                                        placeholder="180日"
                                        value={dataSetting['analysisDataClean']}
                                        setValue={(e) => updateDataSetting('analysisDataClean', e)}
                                    />
                                </div>
                                <div className='flex md:gap-[20px] gap-[7px] items-center md:mt-0 mt-2'>
                                    <p className="font-noto font-normal text-[12px] text-[#444444]">バックアップ</p>
                                    <Input
                                        className="max-w-[120px] min-h-[40px] rounded-[4px] border-[1px]"
                                        type="text"
                                        name="time"
                                        placeholder="30日"
                                        value={dataSetting['backupClean']}
                                        setValue={(e) => updateDataSetting('backupClean', e)}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className='flex gap-[20px] mt-[24px] md:justify-start justify-center'>
                            <Button label='戻る' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={() => {  }} />
                            <Button label='保存' className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' onClick={() => {  }} />
                        </div>
                    </div>
                }
            </div>
        </div>
    );
};

export default SystemSetting;
