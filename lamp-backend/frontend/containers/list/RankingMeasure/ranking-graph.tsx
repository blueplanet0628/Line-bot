'use client';

import { FC, useState } from 'react';
import Table from '@/components/atoms/table';
import Pagination from '@/components/atoms/pagination';
import Select from '@/components/atoms/select';
import AccountChart from '@/components/atoms/chart';

interface IRankingGraphProps { }

const RankingGraph: FC<IRankingGraphProps> = (props: any) => {
    interface TableData {
        date: string;
        ranking: string;
        compare: string;
        url: string;
    }
    const [platform, setPlatform] = useState('');
    const [rating, setRating] = useState('');
    const [replyStatus, setReplyStatus] = useState('unreplied');
    const [region, setRegion] = useState('unreplied');
    const [keyword, setKeyword] = useState('unreplied');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 3;

    const chartData = [
        { month: "2/1", accounts: 5 },
        { month: "2/15", accounts: 4 },
        { month: "3/1", accounts: 3 },
        { month: "3/15", accounts: 2 },
        { month: "4/1", accounts: 1 },
    ];


      const tableData: TableData[] = [
        { date: '2024/04/01', ranking: '2位', compare: '↑1', url: 'https://...' },
        { date: '2024/04/01', ranking: '2位', compare: '↑1', url: 'https://...' },
        { date: '2024/04/01', ranking: '2位', compare: '↑1', url: 'https://...' },
      ];

      const headerData = [
        { key: 'date', displayName: '日付' },
        { key: 'ranking', displayName: '順位' },
        { key: 'compare', displayName: '前回比' },
        { key: 'url', displayName: 'URL' },
      ];

    const [period, setPeriod] = useState('');

    const handlePageChange = (newPage: number) => {
        setCurrentPage(newPage);
    };

    const indexOfFirstItem = (currentPage - 1) * itemsPerPage;
    const indexOfLastItem = indexOfFirstItem + itemsPerPage;
    const currentData = tableData.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(tableData.length / itemsPerPage);

    return (
        <>
            <div className=''>
                <h3 className="text-[30px] font-bold text-[#06272D] font-noto leading-7">順位グラフ</h3>
                <div className='max-w-[1140px] px-[16px] whitespace-nowrap py-[12px] bg-white shadow-box rounded-[10px] mt-[36px] text-[14px] font-noto font-normal text-[#333333] md:flex gap-[60px]'>
                    <div className='flex items-center gap-3'>
                        <p className='font-noto text-[12px] medium text-[#004d5f]'>プラットフォーム</p>
                        <Select
                            className="w-full h-[32px] max-w-[120px] rounded-[4px] font-medium font-noto text-[12px] text-[#004D5F]"
                            name='platform'
                            value={platform}
                            setValue={setPlatform}
                            options={[
                                { value: '', label: 'すべて' },
                                { value: 'ios', label: 'iOS' },
                                { value: 'android', label: 'Android' },
                                { value: 'web', label: 'Web' }
                            ]}
                            optionClass='translate-x-[90%] translate-y-1'
                        />
                    </div>
                    <div className='flex items-center md:gap-3 gap-[84px] md:mt-0 mt-2'>
                        <p className='font-noto text-[12px] medium text-[#004d5f]'>評価</p>
                        <Select
                            className="w-full h-[32px] max-w-[120px] rounded-[4px] font-medium font-noto text-[12px] text-[#004D5F]"
                            name='rating'
                            value={rating}
                            setValue={setRating}
                            options={[
                                { value: '', label: 'すべて' },
                                { value: '1', label: '1 ★' },
                                { value: '2', label: '2 ★' },
                                { value: '3', label: '3 ★' },
                                { value: '4', label: '4 ★' },
                                { value: '5', label: '5 ★' }
                            ]}
                            optionClass='translate-x-[90%] translate-y-1'
                        />
                    </div>
                    <div className='flex items-center md:gap-3 gap-[60px] md:mt-0 mt-2'>
                        <p className='font-noto text-[12px] medium text-[#004d5f]'>返信状態</p>
                        <Select
                            className="w-full h-[32px] max-w-[120px] rounded-[4px] font-medium font-noto text-[12px] text-[#004D5F]"
                            name='reply-status'
                            value={replyStatus}
                            setValue={setReplyStatus}
                            options={[
                                { value: 'unreplied', label: '未返信' },
                                { value: 'replied', label: '返信済み' }
                            ]}
                            optionClass='translate-x-[90%] translate-y-1'
                        />
                    </div>
                    <div className='flex items-center md:gap-3 gap-[84px] md:mt-0 mt-2'>
                        <p className='font-noto text-[12px] medium text-[#004d5f]'>地域</p>
                        <Select
                            className="w-full h-[32px] max-w-[120px] rounded-[4px] font-medium font-noto text-[12px] text-[#004D5F]"
                            name='reply-status'
                            value={region}
                            setValue={setRegion}
                            options={[
                                { value: 'unreplied', label: '渋谷' },
                                { value: 'replied', label: '返信済み' }
                            ]}
                            optionClass='translate-x-[90%] translate-y-1'
                        />
                    </div>
                    <div className='flex items-center md:gap-3 gap-[48px] md:mt-0 mt-2'>
                        <p className='font-noto text-[12px] medium text-[#004d5f]'>キーワード</p>
                        <Select
                            className="w-full h-[32px] max-w-[120px] rounded-[4px] font-medium font-noto text-[12px] text-[#004D5F]"
                            name='reply-status'
                            value={keyword}
                            setValue={setKeyword}
                            options={[
                                { value: 'unreplied', label: 'すべて' },
                                { value: 'replied', label: '返信済み' }
                            ]}
                            optionClass='translate-x-[90%] translate-y-1'
                        />
                    </div>
                </div>
                <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px]'>
                    <p className='font-bold font-noto text-[18px] text-[#004D5F]'>順位推移</p>
                    <AccountChart data={chartData} />
                </div>


                <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px] overflow-auto'>
                    <p className='font-bold font-noto text-[18px] text-[#004D5F] mb-2'>ランキング詳細</p>
                    <Table
                        headerClassName='bg-[#F8F9FA]'
                        headers={headerData}
                        data={currentData.map((row) => ({
                            ...row,
                            compare: <span className='text-green-500'>{row.compare}</span>,
                            url: <a href={row.url} className='text-blue-500 underline' target='_blank' rel='noopener noreferrer'>{row.url}</a>
                        }))}

                    />
                </div>
                <div className='flex justify-between max-w-[1140px] items-center w-full py-4 px-[24px] text-[12px] font-normal font-noto text-[#004D5F]'>
                    <p className='text-[12px] font-normal font-noto text-[#004D5F]'>
                        全 {tableData.length}件中 {indexOfFirstItem + 1} - {Math.min(indexOfLastItem, tableData.length)} 件を表示
                    </p>
                    <Pagination totalPages={totalPages} currentPage={currentPage} handlePage={handlePageChange} />
                </div>

            </div>
        </>
    )
};

export default RankingGraph;
