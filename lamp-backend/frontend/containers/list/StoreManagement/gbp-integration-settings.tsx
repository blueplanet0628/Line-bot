'use client';

import { FC, useState, ChangeEvent } from 'react';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import ToggleSwitch from '@/components/ToggleSwitch';
import Select from '@/components/atoms/select';

interface IGbpIntegrationSettingsProps { }

const GbpIntegrationSettings: FC<IGbpIntegrationSettingsProps> = (props: any) => {

  const [syncFrequency, setSyncFrequency] = useState<string>('1-hour');
  const [isAutomatic, setIsAutomatic] = useState<boolean>(false);
  const [isPost, setIsPost] = useState<boolean>(false);
  const [isReviews, setIsReviews] = useState<boolean>(false);
  const [isPhotos, setIsPhotos] = useState<boolean>(false);
  const [isBusinessHours, setIsBusinessHours] = useState<boolean>(false);
  const [isBasicInformation, setIsBasicInformation] = useState<boolean>(false);

  const handleSave = () => { };
  return (
    <>
      <div className=''>
        <h3 className='font-noto font-bold text-[30px] text-[#06272D]'>GBP連携設定</h3>
        <p className='font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[14px]'>Googleビジネスプロフィールとの連携を設定します</p>
        <div className='max-w-[1140px] px-8 py-8 bg-white rounded-[10px] shadow-box mt-[30px]'>
          <div className='w-full md:flex justify-between items-center'>
            <div className='flex md:gap-[36px] gap-[20px] items-center'>
              <Button label="連携中" icon='/images/icons/status/ic__completed.svg' className='text-[#2CB67D] whitespace-nowrap bg-[#e5f6ef] text-[12px] font-noto font-medium rounded-[100px] py-[5px] min-w-[114px] flex justify-center' onClick={() => {}} />
              <p className='font-medium text-[14px] font-noto text-[#444444]'>MEOツール 渋谷店</p>
            </div>
            <p className='font-medium text-[14px] font-noto text-[#A6B3B5] md:mt-0 mt-4'>最終同期: 2024/04/26 15:30</p>
          </div>
        </div>
        <div className='max-w-[1140px] pt-4 px-8 pb-8 bg-white rounded-[10px] shadow-box mt-4'>
          <p className='font-noto font-bold text-[18px] text-[#004D5F]'>同期設定</p>
          <p className="font-noto font-medium text-[14px] text-[#444444] leading-[16px] mt-4 mb-[7px]">
          自動同期
          </p>
          <div className="flex items-center">
            <ToggleSwitch
              checked={isAutomatic}
              onChange={setIsAutomatic}
            />
          </div>
          <p className='font-noto font-medium text-[14px] text-[#444444] leading-[16px] mt-[18px]'>同期頻度</p>
          <Select
            name="sync-frequency"
            className="max-w-[110px] h-[40px] mt-[7px]"
            options={[
              { value: "1-hour", label: "1時間ごと" },
              { value: "6-hours", label: "6時間ごと" },
              { value: "12-hours", label: "12時間ごと" },
              { value: "24-hours", label: "24時間ごと" },
            ]}
            value={syncFrequency}
            setValue={setSyncFrequency}
            />
          <Button label='今すぐ同期' className='bg-[#00A6CB] min-w-[180px] text-center flex justify-center rounded-[100px] text-white py-[6px] font-medium text-[14px] font-noto mt-[20px]' onClick={() => {}} />
        </div>
        <div className='max-w-[1140px] pt-4 px-8 pb-8 bg-white rounded-[10px] shadow-box mt-4'>
          <p className='font-noto font-bold text-[18px] text-[#004D5F]'>同期項目設定</p>
          <p className="font-noto font-medium text-[14px] text-[#444444] leading-[16px] mt-[15px] mb-[20px]">
          システム通知
          </p>
          <div className=''>
            <div className='flex gap-[20px] items-center'>
              <Input type='checkbox' name='' value={isBasicInformation} tickWidth={15} setValue={setIsBasicInformation} className='w-[20px] h-[20px]' />
              <p className='font-noto font-normal text-[14px] text-[#333333]'>基本情報（店舗名、電話番号、住所）</p>
            </div>
            <div className='flex gap-[20px] items-center mt-[12px]'>
              <Input type='checkbox' name='' value={isBusinessHours} tickWidth={15} setValue={setIsBusinessHours} className='w-[20px] h-[20px]' />
              <p className='font-noto font-normal text-[14px] text-[#333333]'>営業時間</p>

            </div>
            <div className='flex gap-[20px] items-center mt-[12px]'>
              <Input type='checkbox' name='' value={isPhotos} tickWidth={15} setValue={setIsPhotos} className='w-[20px] h-[20px]' />
              <p className='font-noto font-normal text-[14px] text-[#333333]'>写真</p>
            </div>
            <div className='flex gap-[20px] items-center mt-[12px]'>
              <Input type='checkbox' name='' value={isReviews} tickWidth={15} setValue={setIsReviews} className='w-[20px] h-[20px]' />
              <p className='font-noto font-normal text-[14px] text-[#333333]'>口コミとレスポンス</p>
            </div>
            <div className='flex gap-[20px] items-center mt-[12px]'>
              <Input type='checkbox' name='' value={isPost} tickWidth={15} setValue={setIsPost} className='w-[20px] h-[20px]' />
              <p className='font-noto font-normal text-[14px] text-[#333333]'>投稿（イベント、お知らせ）</p>
            </div>
          </div>

        </div>
        <div className='flex gap-[20px] mt-[24px] md:justify-start justify-center'>
          <Button label='戻る' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={() => { handleSave }} />
          <Button label='保存' className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' onClick={() => { handleSave }} />
        </div>
      </div>
    </>
  )
};

export default GbpIntegrationSettings;
