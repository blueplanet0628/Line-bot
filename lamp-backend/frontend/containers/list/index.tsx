'use client';

import { FC, useState } from 'react';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import { useUserContext } from '@/contexts/UserProvider';
import AccountChart from '@/components/atoms/chart';
import Table from '@/components/atoms/table';
import Pagination from '@/components/atoms/pagination';

interface ICreateAccountProps { }

interface AdminTableData {
    activityDate: string;
    action: string;
    userName: string;
    status: string;
}

interface CustomerTableData {
    activityDate: string;
    action: string;
    detail: string;
    status: string;
}

const CreateAccount: FC<ICreateAccountProps> = (props: any) => {


    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 3;
    const adminTableData: AdminTableData[] = [
        { activityDate: '2024/04/26  15:28', action: '新規アカウント作成', userName: '株式会社サンプル',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'プラン変更申請', userName: '株式会社テスト',  status: '承認待ち' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', userName: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', userName: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', userName: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', userName: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', userName: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', userName: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', userName: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', userName: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', userName: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', userName: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', userName: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', userName: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', userName: '株式会社メディア',  status: '完了' },
      ];

      const customerTableData: CustomerTableData[] = [
        { activityDate: '2024/04/26  15:28', action: '新規アカウント作成', detail: '株式会社サンプル',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'プラン変更申請', detail: '株式会社テスト',  status: '承認待ち' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', detail: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', detail: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', detail: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', detail: '株式会社メディア',  status: '完了' },
        { activityDate: '2024/04/26  15:28', action: 'アカウント設定変更', detail: '株式会社メディア',  status: '完了' },
      ]

      const adminHeaderData = [
        { key: 'activityDate', displayName: '日時' },
        { key: 'action', displayName: 'アクション' },
        { key: 'userName', displayName: 'ユーザー' },
        { key: 'status', displayName: 'ステータス' },
      ];
      const customerHeaderData = [
        { key: 'activityDate', displayName: '日時' },
        { key: 'action', displayName: 'アクション' },
        { key: 'detail', displayName: '詳細' },
        { key: 'status', displayName: 'ステータス' },
      ];
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentAdminData = adminTableData.slice(indexOfFirstItem, indexOfLastItem);
    const currentCustomerData = customerTableData.slice(indexOfFirstItem, indexOfLastItem);

    const chartData = [
        { month: "11月", accounts: 1000 },
        { month: "12月", accounts: 1500 },
        { month: "1月", accounts: 2000 },
        { month: "2月", accounts: 2500 },
        { month: "3月", accounts: 3000 },
        { month: "4月", accounts: 3500 },
      ];

    const adminReportData = {
        ratingDistribution: {
            good: 81.9,
            neutral: 30,
            bad: 10
        },
        totalAccounts: {
            count: 2456,
            growthRate: 12.3,
            target: 3000,
            achievementRate: 81.9
        },
        newAccountsThisMonth: {
            count: 127,
            growthRate: 8.5,
            target: 150,
            achievementRate: 84.7
        },
        activeRate: {
            rate: 85.4,
            changeRate: -2.1,
            target: 90,
            achievementRate: 94.8
        }
    };
    const customerReportData = {
        googleReview: {
            value: 4.5,
            changeRate: 4.5,
        },
        reveiwsThisMonth: {
            value: 42,
            changeRate: 8,
        },
        surveyCount: {
            value: 156,
            changeRate: 12,
        }
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
      };


    const { userInfo } = useUserContext();

    return (
        <>
            {
                userInfo?.role === 'admin' ?
                <div className=''>
                    <h3 className='text-[30px] font-bold text-[#06272D] font-noto'>ダッシュボード</h3>
                    <p className='font-noto text-[14px] font-normal text-[#A6B3B5] mt-[11px]'>最終更新：2024年4月26日 15:30</p>
                    <div className='max-w-[1140px] grid md:grid-cols-3 grid-cols-1 gap-[30px] mt-11'>
                        <div className='col-1 w-full bg-white rounded-[10px] px-5 py-4'>
                            <p className='font-bold font-noto text-[14px] text-[#06272D]'>総アカウント数</p>
                            <p className='font-medium font-noto text-[36px] text-[#06272D]'>{adminReportData.totalAccounts.count}</p>
                            <p className='font-normal text-[12px] font-noto text-[#444444]'>
                                <span className='font-medium text-[16px] text-[#2CB67D]'>↑ {adminReportData.totalAccounts.growthRate}% </span>
                                前月比
                            </p>
                            <div className='mt-2'>
                                <div className='w-full h-[3px] bg-yellow-200 rounded-full'>
                                    <div className='h-[3px] bg-[#F6AB00] rounded-full' style={{ width: `${adminReportData.totalAccounts.achievementRate}%` }}></div>
                                </div>
                            </div>
                            <p className='font-medium font-noto text-[12px] text-[#444444] mt-3'>
                                目標：{adminReportData.totalAccounts.target}　達成率：{adminReportData.totalAccounts.achievementRate}%
                            </p>
                        </div>

                        <div className='col-1 w-full bg-white rounded-[10px] px-5 py-4'>
                            <p className='font-bold font-noto text-[14px] text-[#06272D]'>今月の新規アカウント</p>
                            <p className='font-medium font-noto text-[36px] text-[#06272D]'>{adminReportData.newAccountsThisMonth.count}</p>
                            <p className='font-normal text-[12px] font-noto text-[#444444]'>
                                <span className='font-medium text-[16px] text-[#2CB67D]'>↑ {adminReportData.newAccountsThisMonth.growthRate}% </span>
                                前月比
                            </p>
                            <div className='mt-2'>
                                <div className='w-full h-[3px] bg-yellow-200 rounded-full'>
                                    <div className='h-[3px] bg-[#F6AB00] rounded-full' style={{ width: `${adminReportData.newAccountsThisMonth.achievementRate}%` }}></div>
                                </div>
                            </div>
                            <p className='font-medium font-noto text-[12px] text-[#444444] mt-3'>
                                目標：{adminReportData.newAccountsThisMonth.target}　達成率：{adminReportData.newAccountsThisMonth.achievementRate}%
                            </p>
                        </div>

                        <div className='col-1 w-full bg-white rounded-[10px] px-5 py-4'>
                            <p className='font-bold font-noto text-[14px] text-[#06272D]'>アクティブ率</p>
                            <p className='font-medium font-noto text-[36px] text-[#06272D]'>{adminReportData.activeRate.rate}%</p>
                            <p className='font-normal text-[12px] font-noto text-[#444444]'>
                                <span className='font-medium text-[16px] text-[#F85B5B]'>↓ {adminReportData.activeRate.changeRate}% </span>
                                前月比
                            </p>
                            <div className='mt-2'>
                                <div className='w-full h-[3px] bg-yellow-200 rounded-full'>
                                    <div className='h-[3px] bg-[#F6AB00] rounded-full' style={{ width: `${adminReportData.activeRate.achievementRate}%` }}></div>
                                </div>
                            </div>
                            <p className='font-medium font-noto text-[12px] text-[#444444] mt-3'>
                                目標：{adminReportData.activeRate.target}%　達成率：{adminReportData.activeRate.achievementRate}%
                            </p>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-md max-w-[1140px] mt-8 pt-4">
                        <h2 className="text-[18px]] font-bold text-[#004D5F] font-noto ml-7">アカウント数推移</h2>
                        <p className="text-l text-[#444444] font-normal font-noto mb-4 ml-7">過去6ヶ月間の推移</p>
                        <AccountChart data={chartData} />
                    </div>
                    <div className='bg-white rounded-xl shadow-md max-w-[1140px] mt-8 pt-4 px-5 pb-4 overflow-x-auto'>
                        <p className='font-bold font-noto text-[14px] text-[#06272D] mb-4'>最近の活動</p>
                    <Table
                        headers={adminHeaderData}
                        data={currentAdminData.map((row) => ({
                        ...row,
                        status: (
                            <Button
                            label={row.status}
                            icon={row.status ==='完了'? "/images/icons/status/ic__completed.svg" : "/images/icons/status/ic__pending.svg"}
                            onClick={() => {}}
                            className={`text-[12px] font-normal font-noto px-[20px] py-[5px] rounded-[20px] ${
                                row.status === '完了'
                                ? 'text-[#2CB67D] bg-[#e5f6ef]'
                                : row.status === '承認待ち'
                                ? 'text-[#F6AB00] bg-[#fef5e0]'
                                : 'text-[#F44336]'
                            }`}
                            />
                        ),
                        }))}
                        className="max-h-[300px]"
                        headerClassName="bg-[#eaf0f1] px-10 rounded-[100px] text-[#06272D]"
                    />
                    <div className='flex justify-between items-center w-full py-8 px-[24px] text-[12px] font-normal font-noto text-[#666666]'>
                        <p className='text-[12px] font-normal font-noto text-[#666666]'>
                            全 {adminTableData.length} 件中 {(currentPage - 1) * itemsPerPage + 1}-
                            {Math.min(currentPage * itemsPerPage, adminTableData.length)} 件を表示
                        </p>
                        <Pagination
                            totalPages={Math.ceil(adminTableData.length / itemsPerPage)}
                            currentPage={currentPage}
                            handlePage={handlePageChange}
                        />
                    </div>
                    </div>
                </div>
                :
                <div className=''>
                    <h3 className='text-[30px] font-bold text-[#06272D] font-noto'>ダッシュボード</h3>
                    <p className='font-noto text-[14px] font-normal text-[#A6B3B5] mt-[11px]'>最終更新：2024年4月26日 15:30</p>
                    <div className='max-w-[1140px] grid md:grid-cols-3 grid-cols-1 gap-[30px] mt-11'>
                        <div className='col-1 w-full bg-white rounded-[10px] px-5 py-4'>
                            <p className='font-bold font-noto text-[14px] text-[#06272D]'>Google評価スコア</p>
                            <p className='font-medium font-noto text-[36px] text-[#06272D]'>{customerReportData.googleReview.value}</p>
                            <p className='font-normal text-[12px] font-noto text-[#444444]'>
                                <span className='font-medium text-[16px] text-[#2CB67D]'>↑ {customerReportData.googleReview.changeRate} </span>
                                前月比
                            </p>
                        </div>

                        <div className='col-1 w-full bg-white rounded-[10px] px-5 py-4'>
                            <p className='font-bold font-noto text-[14px] text-[#06272D]'>月刊口コミ数</p>
                            <p className='font-medium font-noto text-[36px] text-[#06272D]'>{customerReportData.reveiwsThisMonth.value}</p>
                            <p className='font-normal text-[12px] font-noto text-[#444444]'>
                                <span className='font-medium text-[16px] text-[#2CB67D]'>↑ {customerReportData.googleReview.changeRate} </span>
                                前月比
                            </p>
                        </div>

                        <div className='col-1 w-full bg-white rounded-[10px] px-5 py-4'>
                            <p className='font-bold font-noto text-[14px] text-[#06272D]'>アンケート回数</p>
                            <p className='font-medium font-noto text-[36px] text-[#06272D]'>{customerReportData.surveyCount.value}</p>
                            <p className='font-normal text-[12px] font-noto text-[#444444]'>
                                <span className='font-medium text-[16px] text-[#F85B5B]'>↓ {customerReportData.surveyCount.changeRate}% </span>
                                前月比
                            </p>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-md max-w-[1140px] mt-8 pt-4">
                        <h2 className="text-[18px]] font-bold text-[#004D5F] font-noto ml-7">月間評価推移</h2>
                        <p className="text-l text-[#444444] font-normal font-noto mb-4 ml-7">過去6ヶ月間の推移</p>
                        <AccountChart data={chartData} />
                    </div>
                    <div className='bg-white rounded-xl shadow-md max-w-[1140px] mt-8 pt-4 px-5 pb-4 overflow-x-auto'>
                        <p className='font-bold font-noto text-[14px] text-[#06272D] mb-4'>最近の活動</p>
                    <Table
                        headers={customerHeaderData}
                        data={currentCustomerData.map((row) => ({
                        ...row,
                        status: (
                            <Button
                            label={row.status}
                            icon={row.status ==='完了'? "/images/icons/status/ic__completed.svg" : "/images/icons/status/ic__pending.svg"}
                            onClick={() => {}}
                            className={`text-[12px] font-normal font-noto px-[20px] py-[5px] rounded-[20px] ${
                                row.status === '完了'
                                ? 'text-[#2CB67D] bg-[#e5f6ef]'
                                : row.status === '承認待ち'
                                ? 'text-[#F6AB00] bg-[#fef5e0]'
                                : 'text-[#F44336]'
                            }`}
                            />
                        ),
                        }))}
                        className="max-h-[300px]"
                        headerClassName="bg-[#eaf0f1] px-10 rounded-[4px]"
                    />
                        <div className='flex justify-between items-center w-full py-8 px-[24px] text-[12px] font-normal font-noto text-[#666666] whitespace-nowrap'>
                            <p className='text-[12px] font-normal font-noto text-[#666666]'>
                                全 {customerTableData.length} 件中 {(currentPage - 1) * itemsPerPage + 1}-
                                {Math.min(currentPage * itemsPerPage, customerTableData.length)} 件を表示
                            </p>
                            <Pagination
                                totalPages={Math.ceil(customerTableData.length / itemsPerPage)}
                                currentPage={currentPage}
                                handlePage={handlePageChange}
                            />
                        </div>
                    </div>
                </div>
            }
        </>
    )
};

export default CreateAccount;
