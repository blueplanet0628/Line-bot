'use client';

import { FC, useState } from 'react';
import Button from '@/components/atoms/button';
import Pagination from '@/components/atoms/pagination';
import CustomModal from '@/components/atoms/custom-modal';

interface Reservation {
    customerName: string;
    reservationTime: string;
    status: string;
    lastUpdated: string;
}

const reservations: Reservation[] = [
    {
        customerName: '山田太郎',
        reservationTime: '14:00',
        status: '利用中',
        lastUpdated: '2024/04/26',
    },
    {
        customerName: '佐藤花子',
        reservationTime: '16:00',
        status: '未使用',
        lastUpdated: '2024/04/25',
    },
    {
        customerName: '佐藤花子',
        reservationTime: '16:00',
        status: '未使用',
        lastUpdated: '2024/04/25',
    },
    {
        customerName: '佐藤花子',
        reservationTime: '16:00',
        status: '未使用',
        lastUpdated: '2024/04/25',
    },
    {
        customerName: '佐藤花子',
        reservationTime: '16:00',
        status: '未使用',
        lastUpdated: '2024/04/25',
    },
];

const itemsPerPage = 3;

const MessageTemplatePage: FC = () => {
    const [currentPage, setCurrentPage] = useState(1);

    const indexOfFirstItem = (currentPage - 1) * itemsPerPage;
    const indexOfLastItem = indexOfFirstItem + itemsPerPage;
    const currentData = reservations.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(reservations.length / itemsPerPage);

    const [isModalOpen, setIsModalOpen] = useState(false);



    const handleCloseModal = () => {
      setIsModalOpen(false);
    };


    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handleOpenModal = (index: number) => {
        setIsModalOpen(true)
    };

    const handleConfirmAction = () => {
        alert("削除されました！");
        setIsModalOpen(false);
    };

    return (
        <div>
            <h3 className="text-[30px] font-bold text-[#06272D] font-noto leading-7">メッセージテンプレート</h3>
            <p className="font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[11px]">LINE配信用のメッセージテンプレートを管理します</p>
            <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px] overflow-auto'>
                <Button label='新規テンプレート作成' className='bg-[#00A6CB] min-w-[212px] text-center flex justify-center rounded-[100px] mb-[30px] text-white h-[32px] font-medium text-[14px] font-noto mt-[27px]' onClick={() => {}} />

                {currentData.map((reservation, index) => (
                    <div key={index} className='px-6 py-2 border-[1px] border-[#E0E0E0] rounded-[5px] mb-4'>
                        <div className='xs:flex justify-between'>
                            <p className='font-bold font-noto text-[16px] text-[#333333] whitespace-nowrap'>予約確認</p>
                            <div className='flex items-center gap-2 xs:mt-0 mt-2'>
                                <Button label={reservation.status} icon={reservation.status === '利用中' ? '/images/icons/status/ic__completed.svg' : ''} className={`px-[14px] min-w-[114px] h-[26px] py-[5px] flex justify-center ${reservation.status === '利用中' ? 'bg-[#4CAF501A] text-[#4CAF50]' : 'bg-[#9E9E9E1A] text-[#9E9E9E]'} font-noto font-normal text-[12px] rounded-[10px]`} onClick={() => {}}/>
                                <p className='font-normal font-noto text-[14px] text-[#666666]'>最終更新：{reservation.lastUpdated}</p>
                            </div>
                        </div>
                        <p className='font-normal font-noto text-[12px] text-[#444444] mt-[14px] bg-[#F7F7F7] rounded-[4px] w-full py-[12px] px-[20px]'>
                            {reservation.customerName}様、本日{reservation.reservationTime}にご予約いただいております。 来店をお待ちしております。
                        </p>
                        <div className='flex justify-between mt-[20px]'>
                            <Button iconSize='w-4 h-4' icon='/images/icons/button/ic__button_trash_white.svg' label='削除' className='h-[26px] border-[1px] border-[#ccdbdf] text-[12px] font-medium font-noto rounded-[100px] flex justify-center min-w-[90px] bg-[#F85B5B] text-white' onClick={() => {handleOpenModal(index)}} />
                            <Button iconSize='w-4 h-4' icon='/images/icons/button/ic__button_edit_white.svg' label='編集' className='h-[26px] border-[1px] border-[#ccdbdf] text-[12px] font-medium font-noto rounded-[100px] flex justify-center min-w-[90px] bg-[#00A6CB] text-white' onClick={() => {}} />
                        </div>
                    </div>
                ))}

                <div className="flex justify-between items-center w-full py-8 px-[24px] text-[12px] font-normal font-noto text-[#004D5F]">
                    <p className="text-[12px] font-normal font-noto text-[#004D5F]">
                        全 {reservations.length} 件中 {indexOfFirstItem + 1} -{' '}
                        {Math.min(indexOfLastItem, reservations.length)} 件を表示
                    </p>
                    <Pagination
                        totalPages={totalPages}
                        currentPage={currentPage}
                        handlePage={handlePageChange}
                    />
                </div>
            </div>
            <CustomModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onConfirm={handleConfirmAction}
                title="本当に削除しますか？"
                description="一度削除すると元に戻せないためご注意ください。"
                confirmLabel="削除する"
                cancelLabel="戻る"
            />
        </div>
    );
};

export default MessageTemplatePage;
