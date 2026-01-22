'use client';

import { FC, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/atoms/button';
import Table from '@/components/atoms/table';
import Pagination from '@/components/atoms/pagination';
import axiosApi from '@/services/axiosApi';
import { useStoreContext } from '@/contexts/StoreProvider';

interface ISurveyListProps {}

interface Survey {
  _id: string;
  title: string;
  startPeriod: string;
  endPeriod: string;
  createdAt: string;
  questions: Array<{
    questionText: string;
    answerType: string;
    isMustAnswer: boolean;
  }>;
  store: {
    _id: string;
    name: string;
  };
  responseCount?: number;
}

interface TableData {
  id: string;
  title: string;
  createdDate: string;
  answerNumbers: string;
  status: string;
  edit: string;
}

const SurveyList: FC<ISurveyListProps> = () => {
  const router = useRouter();
  const { selectedStore } = useStoreContext();
  const [currentPage, setCurrentPage] = useState(1);
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const itemsPerPage = 3;

  // Fetch surveys from API
  useEffect(() => {
    const fetchSurveys = async () => {
      try {
        setLoading(true);
        const response = await axiosApi.get('api/private/surveys');
        
        // Filter surveys based on selected store
        let filteredSurveys = response.data;
        if (selectedStore && selectedStore._id) {
          filteredSurveys = response.data.filter((survey: Survey) => 
            survey.store && survey.store._id === selectedStore._id
          );
        }
        
        // Fetch response counts for all surveys in one API call
        const surveyIds = filteredSurveys.map((survey: Survey) => survey._id);
        let responseCounts: Record<string, number> = {};
        console.log('Fetching response counts for surveys:', surveyIds);
        if (surveyIds.length > 0) {
          try {
            const countResponse = await axiosApi.post('api/private/survey-responses/counts', {
              surveyIds: surveyIds
            });
            responseCounts = countResponse.data;
            console.log('Response counts:', responseCounts);
          } catch (error) {
            console.error('Error fetching response counts:', error);
          }
        }
        
        // Add response counts to surveys
        const surveysWithCounts = filteredSurveys.map((survey: Survey) => ({
          ...survey,
          responseCount: responseCounts[survey._id] || 0
        }));
        
        setSurveys(surveysWithCounts);
        setError(null);
      } catch (error: any) {
        console.error('Error fetching surveys:', error);
        setError('アンケートの取得に失敗しました');
        if (error.response) {
          console.error('Response status:', error.response.status);
          console.error('Response data:', error.response.data);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSurveys();
  }, [selectedStore]);

  // Convert surveys to table data
  const tableData: TableData[] = surveys.map((survey) => {
    const startDate = new Date(survey.startPeriod);
    const endDate = new Date(survey.endPeriod);
    const now = new Date();
    
    // Determine status based on dates
    let status = '停止中';
    if (now >= startDate && now <= endDate) {
      status = '実施中';
    } else if (now < startDate) {
      status = '開始前';
    } else if (now > endDate) {
      status = '終了';
    }

    return {
      id: survey._id,
      title: survey.title,
      createdDate: new Date(survey.createdAt).toLocaleDateString('ja-JP'),
      answerNumbers: survey.responseCount?.toString() || '0',
      status: status,
      edit: '編集',
    };
  });

  const headerData = [
    { key: 'title', displayName: 'タイトル' },
    { key: 'createdDate', displayName: '作成日' },
    { key: 'answerNumbers', displayName: '回答数' },
    { key: 'status', displayName: 'ステータス' },
    { key: 'edit', displayName: '操作' },
  ];

  const editSurvey = (surveyId: string) => {
    router.push(`/survey-create?edit=${surveyId}`);
  };

  const createSurvey = () => {
    router.push('/survey-create');
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentData = tableData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(tableData.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <p className="text-[#666666]">読み込み中...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className='text-[30px] font-bold text-[#06272D] font-noto leading-7'>アンケート管理</h3>
      <p className='font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[11px]'>作成済みアンケートの管理と実施状況の確認</p>
      <Button label='新規アンケート作成' className='bg-[#00A6CB] min-w-[180px] text-center flex justify-center rounded-[100px] text-white  py-[6px] font-medium text-[14px] font-noto mt-[20px]' onClick={createSurvey} />

      <div className='max-w-[1140px]'>
        <div className='max-w-[1140px] bg-white rounded-[10px] shadow-box mt-[30px] p-[20px] min-h-[590px] overflow-y-auto'>
          {tableData.length === 0 ? (
            <div className="flex justify-center items-center min-h-[400px]">
              <p className="text-[#666666]">アンケートがありません。新規アンケートを作成してください。</p>
            </div>
          ) : (
            <Table
              headers={headerData}
              data={currentData.map((row) => ({
                ...row,
                status: (
                  <Button
                    label={row.status}
                    icon={row.status == '実施中' ? '/images/icons/status/ic__completed.svg' : '/images/icons/status/ic__stop.svg'}
                    onClick={() => editSurvey(row.id)}
                    className={`text-[12px] font-normal font-noto px-[20px] py-[5px] rounded-[20px] ${
                      row.status === '実施中'
                        ? 'text-[#4CAF50] bg-[#4CAF501A]'
                        : row.status === '開始前'
                        ? 'text-[#FF9800] bg-[#FF98001A]'
                        : row.status === '終了'
                        ? 'text-[#F44336] bg-[#F443361A]'
                        : 'text-[#444444] bg-[#f1f3f3]'
                    }`}
                  />
                ),

                edit: (
                  <Button
                    label={row.edit}
                    onClick={() => editSurvey(row.id)}
                    className="bg-[#F5F5F5] text-[#666666] text-[12px] font-normal font-noto px-[20px] py-[5px] rounded-[20px]"
                  />
                ),
              }))}
              className="max-h-[300px]"
              headerClassName='text-[#004D5F] font-noto font-medium text-[12px] bg-[#eaf0f1]'
            />
          )}
        </div>
        {tableData.length > 0 && (
          <div className='flex justify-between items-center w-full py-8 px-[24px] text-[12px] font-normal font-noto text-[#666666]'>
            <p className='text-[12px] font-normal font-noto text-[#666666]'>
              全 {tableData.length}件中 {indexOfFirstItem + 1} - {Math.min(indexOfLastItem, tableData.length)} 件を表示
            </p>
            <Pagination totalPages={totalPages} currentPage={currentPage} handlePage={handlePageChange} />
          </div>
        )}
      </div>
    </div>
  );
};

export default SurveyList;
