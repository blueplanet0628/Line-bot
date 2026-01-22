'use client';

import { FC, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/atoms/button';
import Table from '@/components/atoms/table';
import Pagination from '@/components/atoms/pagination';
import { getSubAccounts } from '@/services/api';
import { useUserContext } from '@/contexts/UserProvider';
import { User } from '@/types';

interface ISubAccountListProps {}

const SubAccountList: FC<ISubAccountListProps> = (props: any) => {
    interface TableData {
        id: string;
        name: string;
        email: string;
        role: string;
        status: string;
    }
    const router = useRouter();
    const [ users, setUsers ] = useState<User[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 3;

    // const tableData: TableData[] = [
    //     { name: '山田太郎', email: 'taro@example.com', role: '店長', status: '実施中' },
    //     { name: '佐藤次郎', email: 'jiro@example.com', role: 'スタッフ', status: '承認待ち' },
    //     { name: '鈴木花子', email: 'hanako@example.com', role: '店長', status: '無効' },
    //     { name: '田中一郎', email: 'ichiro@example.com', role: 'スタッフ', status: '無効' },
    // ];

    const tableData: TableData[] = users.map((account, index) => ({
        id: account?._id,
        name: account?.userName || account?.name,
        email: account?.email,
        role: account?.roleName || account?.role,
        status: account?.status || '実施中'
    }))

    const headerData = [
        { key: 'name', displayName: '名前' },
        { key: 'email', displayName: 'メールアドレス' },
        { key: 'role', displayName: '役職' },
        { key: 'status', displayName: 'ステータス' },
        { key: 'edit', displayName: '操作' },
    ];

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const createSubAccount = () => {
        router.push('/create-subaccount');
    };

    const editSubAccount = (accountId: string) => {
        router.push(`/create-subaccount?edit=${accountId}`);
    };

    const indexOfFirstItem = (currentPage - 1) * itemsPerPage;
    const indexOfLastItem = indexOfFirstItem + itemsPerPage;
    const currentData = tableData.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(tableData.length / itemsPerPage);
    const { userInfo } = useUserContext();
    
    const fetchAccountList = async (query: any) => {
        try {
            const queryParams = new URLSearchParams(query).toString();
            const response = await getSubAccounts(userInfo?.id);
            console.log("Raw response from getSubAccounts:", response);
            console.log("userInfo?.id:", userInfo?.id);
            setUsers(response); // Remove the filter to see all users
        } catch (error) {
            console.error("Error fetching users:", error);
        }
      };

    useEffect(() => {
        fetchAccountList({});
    }, [])
    return (
        <>
            <div className="">
                <h3 className="text-[30px] font-bold text-[#06272D] font-noto leading-7">サブアカウント一覧</h3>
                <Button label='新規アカウント作成' className='bg-[#00A6CB] min-w-[212px] text-center flex justify-center rounded-[100px] text-white h-[32px] font-medium text-[14px] font-noto mt-[27px]' onClick={createSubAccount} />
                <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px] overflow-auto'>
                    <Table
                        headers={headerData}
                        data={currentData.map((item) => ({
                            ...item,
                            status: (
                                <Button
                                    icon={item.status == '実施中' ? '/images/icons/status/ic__completed.svg' : item.status == '承認待ち' ? '/images/icons/status/ic__pending.svg' : '/images/icons/status/ic__stop_red.svg'}
                                    label={item.status}
                                    className={`py-[5px] rounded-[100px] min-w-[114px] flex justify-center h-[26px] ${
                                        item.status === '実施中'
                                        ? 'bg-[#4CAF501A] text-[#4CAF50]'
                                        : item.status === '承認待ち' ?
                                        'bg-[#fef5e0] text-[#F6AB00]'
                                        : 'bg-[#fee5e5] text-[#F85B5B]'
                                    }`}
                                    onClick={() => {}}
                                />
                            ),
                            edit: (
                                <Button 
                                    iconSize='w-4 h-4' 
                                    icon='/images/icons/button/ic__button_edit.svg' 
                                    label='編集' 
                                    className='h-[26px] text-[#666666] border-[1px] border-[#ccdbdf] text-[12px] font-medium font-noto rounded-[100px] flex justify-center min-w-[90px] hover:bg-[#00A6CB] hover:text-white' 
                                    onClick={() => editSubAccount(item.id)} 
                                />
                            ),
                        }))}
                        headerClassName='bg-[#eaf0f1]'
                        bodyClassName='border-t-[1px] border-t-[#CAD9DC]'
                        className='bg-white'
                    />
                </div>
                    <div className="flex justify-between items-center w-full py-8 px-[24px] text-[12px] font-normal font-noto text-[#666666] max-w-[1140px]">
                        <p className="text-[12px] font-normal font-noto text-[#004D5F]">
                            全 {tableData.length} 件中 {indexOfFirstItem + 1} -{' '}
                            {Math.min(indexOfLastItem, tableData.length)} 件を表示
                        </p>
                        <Pagination
                            totalPages={totalPages}
                            currentPage={currentPage}
                            handlePage={handlePageChange}
                        />
                    </div>

            </div>
        </>
    );
};

export default SubAccountList;
