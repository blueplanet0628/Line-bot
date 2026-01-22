'use client';

import { FC, useState } from 'react';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import Select from '@/components/atoms/select';

interface IRankingMeasureSettingsProps { }

const RankingMeasureSettings: FC<IRankingMeasureSettingsProps> = (props: any) => {

    const [prefectures, setPrefectures] = useState('hokkaido');
    const [municipality, setMunicipality] = useState('shinjuku');
    const [area, setArea] = useState('kabukicho');

    const handleSave = () => { };
    const editKeyword = () => { };



    const prefectureOptions = [
        { value: 'hokkaido', label: '北海道' },
        { value: 'aomori', label: '青森県' },
        { value: 'tokyo', label: '東京都' },
        { value: 'osaka', label: '大阪府' },
        { value: 'fukuoka', label: '福岡県' },
    ];

    const municipalityOptions = [
        { value: 'shinjuku', label: '新宿区', prefecture: 'tokyo' },
        { value: 'shibuya', label: '渋谷区', prefecture: 'tokyo' },
        { value: 'chiyoda', label: '千代田区', prefecture: 'tokyo' },
        { value: 'naniwa', label: '浪速区', prefecture: 'osaka' },
        { value: 'chuo_osaka', label: '中央区', prefecture: 'osaka' },
        { value: 'yodogawa', label: '淀川区', prefecture: 'osaka' },
        { value: 'hakata', label: '博多区', prefecture: 'fukuoka' },
        { value: 'chuo_fukuoka', label: '中央区', prefecture: 'fukuoka' },
    ];

    const areaOptions = [
        { value: 'kabukicho', label: '歌舞伎町', municipality: 'shinjuku' },
        { value: 'okubo', label: '大久保', municipality: 'shinjuku' },
        { value: 'ebisu', label: '恵比寿', municipality: 'shibuya' },
        { value: 'daikanyama', label: '代官山', municipality: 'shibuya' },
        { value: 'namba', label: '難波', municipality: 'naniwa' },
        { value: 'ebisu-bridge', label: '戎橋', municipality: 'naniwa' },
        { value: 'nakasu', label: '中洲', municipality: 'hakata' },
    ];


    return (
        <>
            <div className=''>
                <h3 className="text-[30px] font-bold text-[#06272D] font-noto leading-7">順位計測設定</h3>
                <p className="font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[11px]">検索キーワードと地域の設定</p>
                <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[46px]'>
                    <p className='font-bold font-noto text-[18px] text-[#004D5F]'>キーワード設定</p>
                    <div className='w-full border-[1px] border-[#e0e0e0] rounded-[5px] sm:flex items-center justify-between whitespace-nowrap px-4 py-5 mt-4 text-center'>
                        <div className='flex md:gap-30 sm:gap-15 gap-10 sm:text-left text-center'>
                            <p className='font-medium font-noto text-[14px] text-[444444]'>整体 渋谷</p>
                            <p className='font-noto font-medium text-[14px] text-[#444444] mx-auto'>現在の順位: 3位</p>
                        </div>
                        <div className='flex items-center sm:gap-[44px] gap-[5px] sm:mx-0 sm:mt-0 mt-4'>
                            <div className='rounded-[100px] text-[#F6AB00] gap-1 flex font-noto font-normal text-[12px] bg-[#fef5e0] py-[5px] px-[22px] mx-auto'>
                                <img src="/images/icons/status/ic__pending.svg" alt="" />
                                <p>計測中</p>
                            </div>
                            <Button iconSize='w-4 h-4' icon='/images/icons/button/ic__button_edit.svg' label='編集' className='h-[26px] text-[#666666] border-[1px] border-[#ccdbdf] text-[12px] font-medium font-noto rounded-[100px] flex justify-center min-w-[90px] hover:bg-[#00A6CB] hover:text-white mx-auto' onClick={() => {editKeyword}} />
                        </div>
                    </div>
                    <div className='w-full border-[1px] border-[#e0e0e0] rounded-[5px] sm:flex items-center justify-between whitespace-nowrap px-4 py-5 mt-4 text-center'>
                        <div className='flex md:gap-30 sm:gap-15 gap-10 sm:text-left text-center'>
                            <p className='font-medium font-noto text-[14px] text-[444444]'>整体 渋谷</p>
                            <p className='font-noto font-medium text-[14px] text-[#444444] mx-auto'>現在の順位: 3位</p>
                        </div>
                        <div className='flex items-center sm:gap-[44px] gap-[5px] sm:mx-0 sm:mt-0 mt-4'>
                            <div className='rounded-[100px] text-[#F6AB00] gap-1 flex font-noto font-normal text-[12px] bg-[#fef5e0] py-[5px] px-[22px] mx-auto'>
                                <img src="/images/icons/status/ic__pending.svg" alt="" />
                                <p>計測中</p>
                            </div>
                            <Button iconSize='w-4 h-4' icon='/images/icons/button/ic__button_edit.svg' label='編集' className='h-[26px] text-[#666666] border-[1px] border-[#ccdbdf] text-[12px] font-medium font-noto rounded-[100px] flex justify-center min-w-[90px] hover:bg-[#00A6CB] hover:text-white mx-auto' onClick={() => {editKeyword}} />
                        </div>
                    </div>
                    <Button label='キーワードを追加' className='bg-[#00A6CB] min-w-[180px] text-center flex justify-center rounded-[100px] shadow-button text-white  py-[6px] font-medium text-[14px] font-noto mt-[20px]' onClick={() => {}} />


                </div>
                <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-4'>
                <p className='font-bold font-noto text-[18px] text-[#004D5F] pb-6'>地域設定</p>

                <div className='flex justify-between items-center max-w-[300px] mt-1 whitespace-nowrap gap-[20px]'>
                    <p className='font-noto font-normal text-[14px] text-[#666666]'>都道府県</p>
                    <Select
                        className="w-[110px] h-[40px] rounded-[4px] "
                        name="prefectures"
                        options={prefectureOptions}
                        value={prefectures}
                        setValue={setPrefectures}
                        optionClass='translate-x-[90%] translate-y-1'
                    />
                </div>

                <div className='flex justify-between items-center max-w-[300px] whitespace-nowrap gap-[20px] mt-[20px]'>
                    <p className='font-noto font-normal text-[14px] text-[#666666]'>市区町村</p>
                    <Select
                        className="w-[110px] h-[40px] rounded-[4px] "
                        name="municipality"
                        options={municipalityOptions}
                        value={municipality}
                        setValue={setMunicipality}
                        optionClass='translate-x-[90%] translate-y-1'
                    />
                </div>

                <div className='flex justify-between items-center max-w-[300px] mt-[20px] whitespace-nowrap gap-[35px]'>
                    <p className='font-noto font-normal text-[14px] text-[#666666]'>エリア</p>
                    <Select
                        className="w-[110px] h-[40px] rounded-[4px] "
                        name="area"
                        options={areaOptions}
                        value={area}
                        setValue={setArea}
                        optionClass='translate-x-[90%] translate-y-1'
                    />
                </div>
            </div>
            <div className='flex gap-[20px] mt-[24px]'>
                <Button label='戻る' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={() => { handleSave }} />
                <Button label='保存' className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' onClick={() => { handleSave }} />
            </div>
            </div>
        </>
    )
};

export default RankingMeasureSettings;
