'use client';

import { FC, useEffect, useState } from 'react';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import Table from '@/components/atoms/table';
import Pagination from '@/components/atoms/pagination';
import { useUserContext } from '@/contexts/UserProvider';
import Select from '@/components/atoms/select';
import { getPlanData } from '@/services/api';
import { IPlan } from '@/types/plan';

interface IAccountDetailProps {}

interface TableData {
  storeName: string;
  status: string;
  action: string;
}

const AccountDetail: FC<IAccountDetailProps> = () => {
  const [storeName, setstoreName] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<string>('basic');
  const [userPlans, setUserPlans] = useState<IPlan[]>([]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const { userInfo } = useUserContext();

  const tableData: TableData[] = [
    { storeName: '株式会社サンプル', status: '有効', action: '有効'},
    { storeName: '株式会社テスト', status: '停止', action: '停止'},
    { storeName: '株式会社メディア', status: '有効', action: '有効'},

  ];

  const headerData = [
    { key: 'storeName', displayName: '店舗名' },
    { key: 'status', displayName: '状態' },
    { key: 'action', displayName: '操作' },
    { key: 'delete', displayName: '' },
  ];

  const checkValid = (keyName: string) => {
    console.log(`Check valid for ${keyName}`);
  };

  const handleSearch = () => {};

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentData = tableData.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // const userPlans = [
  //   {
  //       id: 'basic',
  //       name: 'ベーシックプラン',
  //       price: '¥9,800',
  //       features: ['・単一店舗対応', '・Googleプロフィール管理', '・LINEアンケート機能', '・AI口コミ生成&返信機能'],
  //     },
  //     {
  //       id: 'standard',
  //       name: 'スタンダードプラン',
  //       price: '¥19,800',
  //       features: ['・最大3店舗対応', '・Googleプロフィール管理' , '・LINEアンケート機能', '・AI口コミ生成&返信機能', '・検索順位モニタリング'],
  //     },
  //     {
  //       id: 'premium',
  //       name: 'プレミアムプラン',
  //       price: '¥39,800',
  //       features: ['・店舗数無制限', '・Googleプロフィール管理' , '・LINEアンケート機能', '・AI口コミ生成&返信機能', '・検索順位モニタリング', '・業態別テンプレートカスタマイズ機能'],
  //     },
  // ]
  useEffect(() => {
    const fetchPlans = async () => {
      try {
          const response = await getPlanData();
          setUserPlans(response);
      } catch (error) {
          console.error('Failed to fetch plans:', error)
      }
    }
    fetchPlans();
  }, [])

  const handlePlanSelect = (plan: string) => {
    setSelectedPlan(plan);
};

  return (
    <>
    {
      userInfo.role === 'customer' ?
      <div>
        {/* <h3 className='text-[24px] font-bold text-[#333333] fotn-noto leading-7'>アカウント一覧</h3>
        <div className='max-w-[896px] p-[24px] bg-white rounded-[10px] shadow-box mt-[44px] md:flex justify-between items-center'>
          <div className='flex gap-[16px]'>
            <Input
              className="max-w-[282px] h-[32px] border-[1px] rounded-[3px] border-[#e0e0e0]"
              type="text"
              name="email-input"
              placeholder="企業名・担当者名で検索..."
              value={storeName}
              setValue={setstoreName}
            />
            <Input
              className="max-w-[120px] h-[32px] border-[1px] rounded-[3px] border-[#e0e0e0]"
              type="text"
              name="email-input"
              placeholder="プラン: 全て"
              value={plan}
              setValue={setPlan}
            />
            <Input
              className="max-w-[120px] h-[32px] border-[1px] rounded-[3px] border-[#e0e0e0]"
              type="text"
              name="email-input"
              placeholder="状態: 全て"
              value={status}
              setValue={setStatus}
            />
          </div>
          <div className=''>
            <Button
              label='新規作成'
              className='bg-[#4A90E2] text-white max-w-[160px] px-[30px] py-[8px] rounded-[5px] font-normal text-[14px] whitespace-nowrap fotn-noto md:mt-0 mt-4'
              onClick={handleSearch}
            />
          </div>
        </div>
        <div className='max-w-[896px] bg-white rounded-[10px] shadow-box mt-4 min-h-[480px] overflow-x-auto'>
          <Table
            headers={headerData}
            data={currentData.map((row) => ({
              ...row,
              status: (
                <Button
                  label={row.status}
                  onClick={() => checkValid('lll')}
                  className={`text-[12px] font-normal fotn-noto px-[20px] py-[5px] rounded-[20px] ${
                    row.status === '有効'
                      ? 'text-[#4CAF50]'
                      : row.status === '審査中'
                      ? 'text-[#FFA000]'
                      : 'text-[#F44336]'
                  }`}
                />
              ),
              action: (
                <Button
                  label="編集"
                  onClick={() => checkValid('lll')}
                  className="bg-[#F5F5F5] text-[#666666] text-[12px] font-normal fotn-noto px-[20px] py-[5px] rounded-[20px]"
                />
              ),
            }))}
            className="max-h-[300px]"
            headerClassName="bg-[#F5F5F5] px-10"
            oddRowClassName="bg-[#F5F5F5]"
          />
        </div>
        <div className='flex justify-between items-center w-full py-8 px-[24px] text-[12px] font-normal fotn-noto text-[#666666]'>
          <p className='text-[12px] font-normal fotn-noto text-[#666666]'>
            全 {tableData.length} 件中 {(currentPage - 1) * itemsPerPage + 1}-
            {Math.min(currentPage * itemsPerPage, tableData.length)} 件を表示
          </p>

            <Pagination
                totalPages={Math.ceil(tableData.length / itemsPerPage)}
                currentPage={currentPage}
                handlePage={handlePageChange}
            />
        </div>
        <div className='mt-10 max-w-[896px] bg-[#FFF3E0] py-4 px-6 text-[#FF9800]'>
          注意: アカウントを削除する場合は、事前に利用者への通知が必要です。
        </div> */}
      </div> :
      <div>
        <h3 className='text-[30px] font-bold text-[#06272D] font-noto leading-7'>アカウント詳細設定</h3>
        <p className='font-noto text-[14px] font-normal text-[#A6B3B5] mt-[11px]'>アカウントの詳細設定を行います</p>

        <div className='max-w-[1140px] p-[20px] bg-white shadow-box rounded-lg mt-[44px] pt-[32px]'>
          <p className='font-noto font-bold text-[12px] text-[#004D5F]'>アカウント基本情報</p>
          <div className=''>
            <div className='flex xs:min-w-[674px] max-w-[674px] mt-[20px] items-center w-full justify-between'>
              <p className='text-[#444444] font-noto font-medium text-[14px] min-w-[104px]'>アカウントID</p>
              <Input
                className="xs:min-w-[550px] w-full h-[40px] rounded-[4px]"
                type="text"
                name="email-input"
                placeholder="12345"
                value={storeName}
                setValue={setstoreName}
              />
            </div>
            <div className='flex xs:min-w-[674px] max-w-[674px] mt-[20px] items-center w-full justify-between'>
              <p className='text-[#444444] font-noto font-medium text-[14px] min-w-[104px]'>アカウント名</p>
              <Input
                className="xs:min-w-[550px] w-full h-[40px] rounded-[4px]"
                type="text"
                name="email-input"
                placeholder="テストアカウント"
                value={storeName}
                setValue={setstoreName}
              />
            </div>
            <div className='flex xs:min-w-[674px] max-w-[674px] mt-[20px] items-center w-full justify-between'>
              <p className='text-[#444444] font-noto font-medium text-[14px] min-w-[104px]'>メールアドレス</p>
              <Input
                className="xs:min-w-[550px] w-full h-[40px] rounded-[4px]"
                type="text"
                name="email-input"
                placeholder="test@example.com"
                value={storeName}
                setValue={setstoreName}
              />
            </div>
          </div>
        </div>
        <div className='max-w-[1140px] p-[20px] bg-white shadow-box rounded-lg mt-[44px] pt-[32px]'>
          <p className='font-noto font-bold text-[12px] text-[#004D5F]'>プラン設定</p>
          <div className='flex xs:min-w-[674px] max-w-[674px] mt-[20px] items-center w-full justify-between'>
            <p className='text-[#444444] font-noto font-medium text-[14px] min-w-[104px]'>現在のプラン</p>
            <Input
              className="xs:min-w-[550px] w-full h-[40px] rounded-[4px]"
              type="text"
              name="email-input"
              placeholder="スタンダードプラン"
              value={storeName}
              setValue={setstoreName}
            />
          </div>
          <div className='grid md:grid-cols-3 grid-cols-1 w-full gap-[16px] mt-[30px] max-w-[1100px]'>
              {userPlans.map((plan) => (
                  <div
                      key={plan._id}
                      className={`col-span-1 h-[354px] max-w-[350px] w-full border-[1px] rounded-[10px] xl:px-[20px] xs:px-[8px] px-[20px] pt-[20px] md:mx-0 mx-auto cursor-pointer ${selectedPlan === plan._id ? 'bg-[#E7F8FC] text-white border-[#00A6CB] border-[4px]' : 'bg-white'}`}
                      onClick={() => handlePlanSelect(plan._id)}
                  >
                      <p className='font-normal font-noto xl:text-[18px] lg:text-[14px] text-[12px] text-[#06272D]'>{plan.name}</p>
                      <p className='font-normal font-noto xl:text-[50px] lg:text-[30px] text-[28px] text-[#06272D]'>{plan.price}<span className='text-[16px] font-medium text-[#444444]'>/月</span></p>
                      <div className='h-[200px] border-[1px] border-[#CAD9DC] mt-[16px] pt-[6px] rounded-[5px] py-[10px] xl:px-[10px] xs:px-[5px] px-[20px]'>
                          <p className='font-noto font-medium text-[12px] text-[#004D5F] border-b-[1px] border-[#CAD9DC] pb-2'>プラン内容</p>
                          {plan.features.map((feature, index) => (
                              <p key={index} className='font-noto font-normal text-[12px] text-[#666666] xl:mt-[8px] mt-[6px]'>{feature}</p>
                          ))}
                      </div>
                  </div>
              ))}
          </div>



        </div>
        <div className='max-w-[1140px] bg-white rounded-[10px] shadow-box mt-4 py-[30px] px-[20px] min-h-[480px] overflow-x-auto'>
          <p className='font-bold font-noto text-[18px] text-[#004D5F] mt-10'>店舗情報管理</p>
          <div className='flex xs:min-w-[674px] max-w-[674px] mt-[20px] items-center w-full justify-between'>
            <p className='text-[#444444] font-noto font-medium text-[14px] min-w-[104px]'>現在のプラン</p>
            <Input
              className="xs:min-w-[550px] w-full h-[40px] rounded-[4px]"
              type="text"
              name="email-input"
              placeholder="スタンダードプラン"
              value={storeName}
              setValue={setstoreName}
            />
          </div>
          <div className='w-full overflow-x-auto mt-[30px]'>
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
                  <Select
                      name="action-select"
                      value={row.action}
                      setValue={(value) => console.log(`Action changed to: ${value}`)}
                      options={[
                          { value: '有効', label: '有効' },
                          { value: '停止', label: '停止' }
                      ]}
                      className="w-[120px] text-[12px]"
                      optionClass='translate-x-[90%] translate-y-[10px]'
                  />
                ),
                delete: (
                  <Button
                    label="削除"
                    icon="/images/icons/button/ic__button_trash.svg"
                    onClick={() => checkValid('lll')}
                    className="text-white min-w-[90px] bg-[#F85B5B] text-[12px] font-medium fotn-noto flex justify-center py-[5px] rounded-[20px] border-opacity-20"
                  />
                ),
              }))}
              className="max-h-[300px]"
              headerClassName="bg-[#eaf0f1] text-[#004D5F] px-10 rounded-[40px]"
            />
          </div>
          <div className='flex justify-between items-center w-full py-8 px-[24px] text-[12px] font-normal fotn-noto text-[#004D5F]'>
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
          <div className='w-full bg-[#feebeb] rounded-[5px] p-2'>
            <p className='font-normal text-[12px] font-noto text-[#F85B5B]'>OOOを削除しました</p>
          </div>
        </div>
        <div className='flex gap-[20px] mt-[24px]'>
          <Button label='戻る' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={() => { }} />
          <Button label='保存' className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' onClick={() => { }} />
        </div>
        <div className='mt-10 max-w-[896px] bg-[#FFF3E0] font-noto font-medium text-[12px] py-4 px-6 text-[#F6AB00]'>
          注意: アカウントを削除する場合は、事前に利用者への通知が必要です。
        </div>
      </div>
    }
    </>

  );
};

export default AccountDetail;
