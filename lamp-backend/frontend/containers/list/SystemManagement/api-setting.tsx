'use client';

import { FC, useState, ChangeEvent, KeyboardEvent } from 'react';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import Table from '@/components/atoms/table';

interface IApiSettingProps { }

interface TableData {
    keyName: string;
    linkToken: string;
    createdDate: string;
    lastUsedDate: string;
    action: string;
}

const ApiSetting: FC<IApiSettingProps> = () => {
    const [rate, setRate] = useState('');
    const [ipWhitelist, setIpWhitelist] = useState<string[]>([]);

    const tableData: TableData[] = [
        { keyName: '開発環境用キー', linkToken: 'hndwid921731031', createdDate: '2024/04/15', lastUsedDate: '2024/04/25', action: '有効' },
    ];

    const headerData = [
        { key: 'keyName', displayName: 'APIキー名' },
        { key: 'linkToken', displayName: '連携用トーク（発行済みAPIキー）' },
        { key: 'createdDate', displayName: '作成日' },
        { key: 'lastUsedDate', displayName: '最終使用日' },
        { key: 'action', displayName: '状態' }
    ];

    const checkValid = (keyName: string) => {
        console.log(`Check valid for ${keyName}`);
    };

    const sendNotificaton = () => {
    };

    const handleIpChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
        const ipArray = e.target.value.split('\n').map(ip => ip.trim()).filter(ip => ip !== '');
        setIpWhitelist(ipArray);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const newIp = e.currentTarget.value.trim();
            if (newIp && !ipWhitelist.includes(newIp)) {
                setIpWhitelist(prev => [...prev, newIp]);
            }
        }
    };

    return (
        <div className=''>
            <h3 className='text-[30px] font-bold text-[#06272D] font-noto leading-7'>API設定</h3>
            <p className='font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[11px]'>APIキーの管理と権限設定を行います</p>
            <div className='max-w-[1140px] pt-4 px-8 pb-8 bg-white rounded-[10px] shadow-box mt-[30px]'>
                <p className='font-noto font-bold text-[18px] text-[#004D5F]'>APIキー一覧</p>
                <div className="mt-6 overflow-y-hidden h-[360px]">
                    <Table
                        headers={headerData}
                        data={tableData.map((row) => ({
                            ...row,
                            action: (
                                <Button
                                    icon={row.action == "有効" ? '/images/icons/status/ic__completed.svg' : ''}
                                    label={row.action}
                                    onClick={() => checkValid(row.keyName)}
                                    className="bg-[#4CAF501A] text-[#4CAF50] text-[12px] font-normal font-noto px-[20px] py-[5px] rounded-[20px]"
                                />
                            )
                        }))}
                        headerClassName="bg-[#eaf0f1]"
                    />
                </div>
            </div>
            <div className='max-w-[1140px] pt-4 px-8 pb-[37px] bg-white rounded-[10px] shadow-box mt-[16px]'>
                <p className='font-noto font-bold text-[18px] text-[#004D5F]'>API制限設定</p>
                <p className='font-noto font-medium text-[14px] text-[#444444] leading-[16px] mt-[15px]'>レート制限（リクエスト/分）</p>
                <Input className="max-w-[160px] border-[1px] mt-[7px]" type="text" name="url-input" placeholder="" value={rate} setValue={setRate} />
                <p className='font-noto font-medium text-[14px] text-[#444444] leading-[16px] mt-[24px]'>IPホワイトリスト</p>

                <textarea
                    className="sm:min-w-[400px] sm:w-0 w-full border-[1px] mt-[7px] h-[80px] rounded-[5px]"
                    name="ip-whitelist"
                    placeholder=""
                    value={ipWhitelist.join('\n')}
                    onChange={handleIpChange}
                    onKeyDown={handleKeyDown}
                />
            </div>
            <div className='flex gap-[20px] mt-[24px] md:justify-start justify-center'>
                <Button label='戻る' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={() => { }} />
                <Button label='保存' className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' onClick={() => { }} />
            </div>
        </div>
    );
};

export default ApiSetting;
