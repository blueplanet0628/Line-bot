'use client';

import { FC, useEffect, useState } from 'react';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import CheckboxTable from '@/components/atoms/checkbox-table';
import { useStoreContext } from '@/contexts/StoreProvider';
import { getStoreDaySettings, updateStore } from '@/services/api';
import BotAlert from '@/components/BotAlert';

interface IEditStoreInformationProps {}

const EditStoreInformation: FC<IEditStoreInformationProps> = (props: any) => {
    const [storeName, setStoreName] = useState('');
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [selectedRegularDays, setSelectedRegularDays] = useState<string[]>([]);
    const [selectedSpecialDays, setSelectedSpecialDays] = useState<string[]>([]);
    const [isHolidayPublic, setIsHolidayPublic] = useState<boolean>(false);
    const [selectedWeek, setSelectedWeek] = useState<string>('');
    const [selectedWeekPublicDays, setSelectedWeekPublicDays] = useState<{ [key: string]: boolean }[]>([]);
    const { selectedStore, setSelectedStore } = useStoreContext();
    const [selectedRestDays, setSelectedRestDays] = useState();
    const [holidayAsRestDay, setHolidayAsRestDay] = useState(false);
    const [loading, setLoading] = useState(false);
    
    // BotAlert states
    const [showAlert, setShowAlert] = useState<boolean>(false);
    const [alertMessage, setAlertMessage] = useState<string>('');
    const [variant, setVariant] = useState<'success' | 'error'>('success');

    const handleSave = async () => {
        try {
            setLoading(true);
            
            // Validate required fields
            if (!storeName.trim()) {
                setAlertMessage('店舗名を入力してください');
                setVariant('error');
                setShowAlert(true);
                return;
            }
            if (!phone.trim()) {
                setAlertMessage('電話番号を入力してください');
                setVariant('error');
                setShowAlert(true);
                return;
            }
            if (!address.trim()) {
                setAlertMessage('住所を入力してください');
                setVariant('error');
                setShowAlert(true);
                return;
            }
            
            // Convert frontend array format back to backend object format
            const convertArrayToDaysObject = (daysArray: string[], startTime: string, endTime: string) => {
                const dayMapping = {
                    '月曜日': 'monday',
                    '火曜日': 'tuesday',
                    '水曜日': 'wednesday',
                    '木曜日': 'thursday',
                    '金曜日': 'friday',
                    '土曜日': 'saturday',
                    '日曜日': 'sunday',
                    '祝日': 'holiday'
                };
                
                const daysObject: any = {};
                Object.keys(dayMapping).forEach(japaneseDay => {
                    const englishDay = dayMapping[japaneseDay as keyof typeof dayMapping];
                    if (daysArray.includes(japaneseDay)) {
                        daysObject[englishDay] = { open: startTime, close: endTime };
                    }
                });
                
                return daysObject;
            };
            
            const updateData = {
                name: storeName,
                phone: phone,
                address: address,
                workingDays: convertArrayToDaysObject(selectedRegularDays, startTime, endTime),
                specialDays: convertArrayToDaysObject(selectedSpecialDays, startTime, endTime),
                restDays: selectedRestDays,
                holidayAsRestDay: holidayAsRestDay
            };
            
            if (selectedStore?._id) {
                const result = await updateStore(selectedStore._id, updateData);
                if (result) {
                    console.log('Store updated successfully:', result);
                    setAlertMessage('店舗情報が正常に更新されました');
                    setVariant('success');
                    setShowAlert(true);
                    
                    // Update the selected store context with new data
                    if (setSelectedStore) {
                        setSelectedStore({
                            ...selectedStore,
                            name: storeName,
                            phone: phone,
                            address: address
                        });
                    }
                } else {
                    console.error('Failed to update store');
                    setAlertMessage('店舗情報の更新に失敗しました');
                    setVariant('error');
                    setShowAlert(true);
                }
            } else {
                setAlertMessage('店舗が選択されていません');
                setVariant('error');
                setShowAlert(true);
            }
        } catch (error) {
            console.error('Error saving store:', error);
            setAlertMessage('店舗情報の保存に失敗しました');
            setVariant('error');
            setShowAlert(true);
        } finally {
            setLoading(false);
        }
    };

    const handleDayToggle = (day: string, type: 'regular' | 'special') => {
        if (type === 'regular') {
            console.log('Regular Day Toggled:', type, day);
            setSelectedRegularDays((prev) =>
                prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
            );
            setSelectedSpecialDays((prev) => prev.filter((d) => d !== day));
        } else {
            console.log('Special Day Toggled:', type, day);
            setSelectedSpecialDays((prev) =>
                prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
            );
            setSelectedRegularDays((prev) => prev.filter((d) => d !== day));
        }
    };

    const days = ['月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日', '日曜日', '祝日'];

    const weeks = [1, 2, 3, 4];

    const headers = [
        { key: 'monday', displayName: '週目' },
        { key: 'tuesday', displayName: '火曜日' },
        { key: 'wednesday', displayName: '水曜日' },
        { key: 'thursday', displayName: '木曜日' },
        { key: 'friday', displayName: '金曜日' },
        { key: 'saturday', displayName: '土曜日' },
        { key: 'sunday', displayName: '日曜日' },
      ];

    const initialData  = [
        {
          monday: { label: '第1週目', value: true },
          tuesday: { label: '第1週目', value: true },
          wednesday: { label: '第1週目', value: true },
          thursday: { label: '第1週目', value: true },
          friday: { label: '第1週目', value: true },
          saturday: { label: '第1週目', value: true },
          sunday: { label: '第1週目', value: true }
        },
        {
          monday: { label: '第2週目', value: true },
          tuesday: { label: '第2週目', value: true },
          wednesday: { label: '第2週目', value: true },
          thursday: { label: '第2週目', value: true },
          friday: { label: '第2週目', value: true },
          saturday: { label: '第2週目', value: true },
          sunday: { label: '第2週目', value: true }
        },
        {
          monday: { label: '第3週目', value: true },
          tuesday: { label: '第3週目', value: true },
          wednesday: { label: '第3週目', value: true },
          thursday: { label: '第3週目', value: true },
          friday: { label: '第3週目', value: true },
          saturday: { label: '第3週目', value: true },
          sunday: { label: '第3週目', value: true }
        },
        {
          monday: { label: '第4週目', value: true },
          tuesday: { label: '第4週目', value: true },
          wednesday: { label: '第4週目', value: true },
          thursday: { label: '第4週目', value: true },
          friday: { label: '第4週目', value: true },
          saturday: { label: '第4週目', value: true },
          sunday: { label: '第4週目', value: true }
        },
      ];
      const [data, setData] = useState(initialData);



      const handleDataChange = (updatedData: any[]) => {
        setData(updatedData);
      };

      useEffect(() => {
        const fetchDaySettings = async () => {
            try {
                const response = await getStoreDaySettings(selectedStore?._id);
                
                // Convert backend object structure to arrays for frontend
                const convertDaysToArray = (daysObject: any) => {
                    if (!daysObject || typeof daysObject !== 'object') return [];
                    
                    const dayMapping = {
                        monday: '月曜日',
                        tuesday: '火曜日', 
                        wednesday: '水曜日',
                        thursday: '木曜日',
                        friday: '金曜日',
                        saturday: '土曜日',
                        sunday: '日曜日',
                        holiday: '祝日'
                    };
                    
                    const selectedDays: string[] = [];
                    Object.keys(dayMapping).forEach(key => {
                        if (daysObject[key] && daysObject[key].open && daysObject[key].close) {
                            selectedDays.push(dayMapping[key as keyof typeof dayMapping]);
                        }
                    });
                    
                    return selectedDays;
                };
                
                setSelectedRegularDays(convertDaysToArray(response.workingDays));
                setSelectedSpecialDays(convertDaysToArray(response.specialDays));
                setSelectedRestDays(response.restDays || {});
                setHolidayAsRestDay(response.holidayAsRestDay);
            } catch (error) {
                console.error("fetchDaySettings + ", error);
            }
        }
        fetchDaySettings();
      }, [selectedStore]);

      useEffect(() => {
        if (selectedStore) {
            setStoreName(selectedStore.name);
            setPhone(selectedStore.phone);
            setAddress(selectedStore.address);
        }
        if (selectedWeek) {
            const selectedWeekData = data.find((weekData) => {
                return weekData.monday.label === selectedWeek ||
                       weekData.tuesday.label === selectedWeek ||
                       weekData.wednesday.label === selectedWeek ||
                       weekData.thursday.label === selectedWeek ||
                       weekData.friday.label === selectedWeek ||
                       weekData.saturday.label === selectedWeek ||
                       weekData.sunday.label === selectedWeek;
            });

            if (selectedWeekData) {
                const weekValues = [
                    selectedWeekData.monday.value,
                    selectedWeekData.tuesday.value,
                    selectedWeekData.wednesday.value,
                    selectedWeekData.thursday.value,
                    selectedWeekData.friday.value,
                    selectedWeekData.saturday.value,
                    selectedWeekData.sunday.value,
                ];

                const weekArray = weekValues.map((value, index) => {
                    const daysOfWeek = ['月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日', '日曜日'];
                    return { [daysOfWeek[index]]: value };
                });
                setSelectedWeekPublicDays(weekArray)

                console.log(selectedWeekPublicDays);
            }
        }
    }, [selectedWeek, data, selectedStore]);



    return (
        <div>
            <h3 className='font-noto font-bold text-[30px] text-[#06272D]'>店舗情報登録</h3>
            <p className='font-noto text-[14px] font-normal text-[#A6B3B5] mt-[14px]'>
            店舗の基本情報を登録します
            </p>

            <div className='max-w-[1140px] pt-4 px-8 pb-8 bg-white rounded-[10px] shadow-box mt-[30px]'>
                <p className='font-bold font-noto text-[18px] text-[#004D5F]'>基本情報</p>
                <p className='font-noto font-medium mt-[15px] text-[#444444]'>店舗名 <span className='text-red-600'>*</span></p>
                <Input name="storeName" type="text" placeholder="MEOツール 渋谷店" value={storeName} setValue={setStoreName} />

                <p className='font-noto font-medium mt-[24px] text-[#444444]'>電話番号 <span className='text-red-600'>*</span></p>
                <Input name="phone" type="text" placeholder="例：03-1234-5678" value={phone} setValue={setPhone} />

                <p className='font-noto font-medium mt-[24px] text-[#444444]'>住所 <span className='text-red-600'>*</span></p>
                <Input name="address" type="text" placeholder="東京都渋谷区渋谷1-1-1" value={address} setValue={setAddress} />

                <div className='mt-[51px] pt-[40px] border-t-[1px] border-t-[#CAD9DC]'>
                    <p className='font-bold text-[18px] text-[#004D5F]'>営業時間</p>
                    {[{ title: '通常営業日', type: 'regular', selectedDays: selectedRegularDays },
                      { title: '特別営業日', type: 'special', selectedDays: selectedSpecialDays }]
                      .map(({ title, type, selectedDays }) => (
                        <div key={type} className='mt-[33px]'>
                            <div className='md:flex gap-[20px] items-center'>
                                <p className='font-medium text-[14px] text-[#444444]'>{title}</p>
                                {
                                    type == 'regular' ?
                                    <p className='font-noto font-nomal text-[12px] text-[#A6B3B5] md:mt-0 mt-2'>通常時の営業日時の設定を行えます（例：平日 月~金 10:00-19:00など）</p>
                                    :
                                    <p className='font-noto font-nomal text-[12px] text-[#A6B3B5] md:mt-0 mt-2'>特別時の営業日時の設定を行えます（例：土日祝 11:00-18:00など）</p>
                                }
                            </div>
                            <div className='w-full mt-[17px] border-[1px] border-[#CAD9DC] rounded-[4px] p-[20px]'>
                                <div className='flex flex-wrap gap-[28px]'>
                                    {days.map((day) => {
                                        const isSelectedInRegular = selectedRegularDays.includes(day);
                                        const isSelectedInSpecial = selectedSpecialDays.includes(day);
                                        const isDisabled = type === 'special' && isSelectedInRegular;
                                        
                                        return (
                                            <label key={day} className={`flex gap-[10px] items-center ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}>
                                                <Input 
                                                    type='checkbox' 
                                                    name='' 
                                                    tickWidth={10} 
                                                    className='w-[20px] h-[20px]' 
                                                    value={selectedDays.includes(day)} 
                                                    setValue={() => !isDisabled && handleDayToggle(day, type as 'regular' | 'special')} 
                                                />
                                                <p className='text-[14px] text-[#333333]'>{day}</p>
                                            </label>
                                        );
                                    })}
                                </div>
                                <div className='flex items-center gap-4 mt-[22px]'>
                                    <p className='text-[12px] text-[#444444] whitespace-nowrap'>時間</p>
                                    <Input name="startTime" type="text" placeholder="10:00" value={startTime} setValue={setStartTime} />
                                    <p>-</p>
                                    <Input name="endTime" type="text" placeholder="19:00" value={endTime} setValue={setEndTime} />
                                </div>
                                {
                                    type == 'special' && <p className='font-noto font-nomal text-[12px] text-[#A6B3B5] mt-[17px]'>※通常営業日で選択した曜日は、特別営業日で選択不可となります。</p>
                                }
                            </div>
                        </div>
                    ))}
                    <div className='mt-[33px]'>
                        <div className='md:flex gap-[20px] items-center'>
                            <p className='font-medium text-[14px] text-[#444444]'>休日設定</p>
                            <p className='font-noto font-nomal text-[12px] text-[#A6B3B5] md:mt-0 mt-2'>休日の設定を行えます（例：第2、第4土曜 11:00-18:00など）</p>
                        </div>
                        <div className='w-full mt-[17px] border-[1px] border-[#CAD9DC] rounded-[4px] p-[20px] overflow-auto'>
                            <CheckboxTable
                                className=''
                                headers={headers}
                                data={data}
                                onChange={handleDataChange}
                                headerClassName="bg-[#eaf0f1] rounded-[10px]"
                            />


                            <div className='flex items-center gap-[12px] mt-[50px]'>
                                <Input
                                    type="checkbox"
                                    name=''
                                    tickWidth={10}
                                    className="w-[20px] h-[20px]"
                                    value={isHolidayPublic}
                                    setValue={() => setIsHolidayPublic((prev) => !prev)}
                                />
                                <p className='text-[12px] font-noto font-normal text-[#444444]'>祝日は休日に設定する</p>

                            </div>
                        </div>
                    </div>
                </div>

                <div className='flex gap-[20px] mt-[24px]'>
                    <Button 
                        label='戻る' 
                        className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' 
                        onClick={() => window.history.back()} 
                    />
                    <Button 
                        label={loading ? '処理中...' : '保存'} 
                        className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' 
                        onClick={() => !loading && handleSave()} 
                    />
                </div>
                
                <BotAlert message={alertMessage} show={showAlert} setShow={setShowAlert} variant={variant} />
            </div>
        </div>
    );
};

export default EditStoreInformation;
