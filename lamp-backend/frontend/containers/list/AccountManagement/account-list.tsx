'use client';

import { FC, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import Table from '@/components/atoms/table';
import Pagination from '@/components/atoms/pagination';
import { useUserContext } from '@/contexts/UserProvider';
import Select from '@/components/atoms/select';
import { getPlanData, deleteUserByAdmin } from '@/services/api';
import axiosApi from '@/services/axiosApi';
import BotAlert from '@/components/BotAlert';

interface IAccountListProps {}

interface TableData {
  companyName: string;
  userName: string;
  plan: string;
  stores: string;
  status: string;
}


interface Plan {
  _id: string
  level: string;
  name: string;
  price: string;
  features: string[];
}


const AccountList: FC<IAccountListProps> = () => {
  const router = useRouter();
  const [selectedPlanOption, setSelectedPlanOption] = useState("")
  const [selectedStatusOption, setSelectedStatusOption] = useState("")
  const [searchName, setSearchName] = useState("")
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [userPlans, setUserPlans] = useState<Plan[]>([])
  const [users, setUsers] = useState<any[]>([])
  const { userInfo } = useUserContext();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [alert, setAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [variant, setVariant] = useState('');

  const fetchUsers = async (query: any) => {
    try {
      const queryParams = new URLSearchParams(query).toString();
      const response = await axiosApi.get(`api/private/user/getUsersByAdmin?${queryParams}`);
      setUsers(response.data.filter((user: any) => user?.role == 'customer'))
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    const fetchPlans = async () => {
      try {
          const response = await getPlanData();
          setUserPlans(response)
      } catch (error) {
          console.error('Failed to fetch plans:', error)
      }
    }
    fetchPlans();
    fetchUsers({});
  }, []);
  const headerData = [
    { key: 'companyName', displayName: '企業名' },
    { key: 'userName', displayName: '担当者名' },
    { key: 'plan', displayName: 'プラン' },
    { key: 'stores', displayName: '店舗数' },
    { key: 'status', displayName: '状態' },
    { key: 'action', displayName: '操作' }
  ];
  const checkValid = (keyName: string) => {
    console.log(`Check valid for ${keyName}`);
  };

  const handleInitSearch = () => {
    setSelectedPlanOption('')
    setSelectedStatusOption('')
    setSearchName('')
    fetchUsers({});
  };
  const updateQuery = (plan: string, status: string, name:string) => {
    const query: any = {};
    if (plan) {
      query.planId = plan;
    }
    if (status) {
      query.status = status;
    }
    if (name) {
      query.name = name;
    }
    fetchUsers(query);
  };
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };
  const handlePlanOption = (value: string) => {
    setSelectedPlanOption(value)
    updateQuery(value, selectedStatusOption, searchName);
  }
  const handleStatusOption = (value: string) => {
    setSelectedStatusOption(value)
    updateQuery(selectedPlanOption, value, searchName);
  }
  const handleSearchName = (value: string) => {
    setSearchName(value)
    updateQuery(selectedPlanOption, selectedStatusOption, value);
  }

  const tableData: TableData[] = users?.map((user, index) => ({
    _id: user?._id,
    companyName: user?.companyName,
    userName: user?.userName,
    plan: user?.planId?.name,
    stores: user?.storeCount?.toString(),
    status: user?.status
  }));

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentData = tableData.slice(indexOfFirstItem, indexOfLastItem);

  const handleCreateAccount = () => {
    router.push('/create-account');
  };

  const handleEditAccount = (user: any) => {
    console.log("row info",user)
    router.push(`/edit-account/${user._id}`);
  };

  const handleDeleteClick = (user: any) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      if (selectedUser) {
        const response = await deleteUserByAdmin(selectedUser._id);
        if (response) {
          console.log("response", response)
          setAlertMessage('正常に削除されました');
          setVariant('success');
          setAlert(true);
          // Refresh the user list
          fetchUsers({});
        }
      }
    } catch (error) {
      console.error('Failed to delete user:', error);
      setAlertMessage('削除に失敗しました');
      setVariant('error');
      setAlert(true);
    }
    setShowDeleteModal(false);
  };

  const handleDeleteCancel = () => {
    setShowDeleteModal(false);
    setSelectedUser(null);
  };

  return (
    <>
    {
      userInfo.role === 'customer' ?
      <div>

      </div> :
      <div>
        <h3 className='text-[30px] font-bold text-[#06272D] font-noto leading-7'>アカウント一覧</h3>
        <div className='max-w-[1140px] p-[20px] bg-[#0085A2] rounded-[10px] shadow-box mt-[44px] xs:flex justify-between items-center'>
          <div className='xs:flex md:gap-[30px] gap-[10px] items-center'>
            <Input
              className="md:min-w-[400px] min-w-[250px] h-[30px] rounded-[400px]"
              type="text"
              name="email-input"
              placeholder="企業名・担当者名で検索…"
              value={searchName}
              setValue={(val) => handleSearchName(val)}
            />
            <div className='flex items-center gap-4 xs:mt-0 mt-2'>
              <p className='font-medium font-noto text-[12px] text-white whitespace-nowrap'>プラン</p>
              <Select
                  name="plan"
                  className=' min-w-[160px] h-[30px] text-[12px] font-noto bg-[#cce7ec] rounded-[20px]'
                  options={[
                    { value: '', label: '全て' },
                    ...userPlans?.map(plan => ({
                      value: plan._id,
                      label: plan.name
                    }))
                  ]}
                  value={selectedPlanOption}
                  setValue={handlePlanOption}
              />
            </div>
            <div className='flex items-center xs:gap-4 gap-[26px] xs:mt-0 mt-2'>
              <p className='font-medium font-noto text-[12px] text-white whitespace-nowrap'>状態</p>
              <Select
                  name="status"
                  className='max-w-[110px] h-[30px] text-[12px] font-noto bg-[#cce7ec] rounded-[20px]'
                  options={[
                      { value: '', label: '全て' },
                      { value: '有効', label: '有効' },
                      { value: '審査中', label: '審査中' },
                      { value: '支払い遅延', label: '支払い遅延' },
                      { value: '停止', label: '停止'}
                  ]}
                  value={selectedStatusOption}
                  setValue={handleStatusOption}
              />
            </div>
          </div>
          <Button
            label='新規作成'
            icon="/images/icons/ic__new_edit.svg"
            className='bg-[#F6AB00] text-white px-[24px] xs:mt-0 mt-2 h-[30px] py-[8px] rounded-[5px] font-bold text-[14px] whitespace-nowrap font-noto'
            onClick={handleCreateAccount}
          />
        </div>
        <div className='max-w-[1159px] bg-white rounded-[10px] shadow-box mt-4 pt-4 px-4 min-h-[480px] overflow-x-auto'>
          <Table
            headers={headerData}
            data={currentData.map((row) => ({
              ...row,
              status: (
                <Button
                  label={row.status}
                  icon={row.status === '有効'?'/images/icons/status/ic__completed.svg' : row.status === '審査中' ? '/images/icons/status/ic__pending.svg' : row.status === '支払い遅延' ? '/images/icons/status/ic__delay_payment.svg' : '/images/icons/status/ic__stop.svg'}
                  onClick={() => checkValid('lll')}
                  className={`text-[12px] font-normal fotn-noto py-[5px] min-w-[114px] rounded-[20px] text-center flex justify-center ${
                    row.status === '有効'
                      ? 'text-[#4CAF50] bg-[#e5f6ef]'
                      : row.status === '審査中'
                      ? 'text-[#F6AB00] bg-[#fef5e0]'
                      : row.status === '支払い遅延'
                      ? 'text-[#F85B5B] bg-[#feebeb]'
                      : 'text-[停止] bg-[#f1f3f3]'
                  }`}
                />
              ),
              action: (
                <div className="flex gap-2">
                  <Button
                    label="編集"
                    icon="/images/icons/button/ic__button_edit.svg"
                    onClick={() => handleEditAccount(row)}
                    className="text-[#004D5F] min-w-[90px] border-[1px] border-[#004D5F] text-[12px] font-medium fotn-noto flex justify-center py-[5px] rounded-[20px] border-opacity-20"
                  />
                  <Button
                    label="削除"
                    // icon="/images/icons/button/ic__button_delete.svg"
                    onClick={() => handleDeleteClick(row)}
                    className="text-[#F85B5B] min-w-[90px] border-[1px] border-[#F85B5B] text-[12px] font-medium fotn-noto flex justify-center py-[5px] rounded-[20px] border-opacity-20"
                  />
                </div>
              ),
            }))}
            className="max-h-[300px]"
            headerClassName="bg-[#CAD9DC] px-10"
          />
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg max-w-md w-full">
              <h3 className="text-lg font-bold mb-4">確認</h3>
              <p className="mb-6">このアカウントを削除してもよろしいですか？</p>
              <div className="flex justify-end gap-4">
                <Button
                  label="キャンセル"
                  onClick={handleDeleteCancel}
                  className="bg-[#F7F7F7] text-[#004D5F] px-4 py-2 rounded-[100px] font-normal text-[14px] font-noto border-[1px] border-[#CAD9DC]"
                />
                <Button
                  label="削除"
                  onClick={handleDeleteConfirm}
                  className="bg-[#F85B5B] text-white px-4 py-2 rounded-[100px] font-medium text-[14px] font-noto"
                />
              </div>
            </div>
          </div>
        )}

        <BotAlert message={alertMessage} show={alert} setShow={setAlert} variant={variant} />

        <div className='flex justify-between items-center w-full py-8 px-[24px] text-[12px] font-normal fotn-noto text-[#004D5F] max-w-[1140px]'>
          <p className='text-[12px] font-medium fotn-noto text-[#004D5F]'>
            全 {tableData.length} 件中 {(currentPage - 1) * itemsPerPage + 1}-
            {Math.min(currentPage * itemsPerPage, tableData.length)} 件を表示
          </p>

            <Pagination
                totalPages={Math.ceil(tableData.length / itemsPerPage)}
                currentPage={currentPage}
                handlePage={handlePageChange}
            />
        </div>
        <div className='mt-10 max-w-[896px] bg-[#FFF3E0] font-noto font-medium text-[12px] py-4 px-6 text-[#F6AB00]'>
          注意: アカウントを削除する場合は、事前に利用者への通知が必要です。
        </div>
      </div>
    }
    </>
  );
};

export default AccountList;
