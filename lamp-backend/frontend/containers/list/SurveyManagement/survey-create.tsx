'use client';

import { FC, useState, ChangeEvent, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Input from '@/components/atoms/input';
import Button from '@/components/atoms/button';
import axiosApi from '@/services/axiosApi';
import { useStoreContext } from '@/contexts/StoreProvider';
import BotAlert from '@/components/BotAlert';

interface ICreateSurveyProps {}

// Interface for a question object
interface Question {
    questionText: string;
    answerType: string;
    isMustAnswer: boolean;
}

interface Survey {
    _id: string;
    title: string;
    startPeriod: string;
    endPeriod: string;
    questions: Question[];
    store: string;
}

const CreateSurvey: FC<ICreateSurveyProps> = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { selectedStore } = useStoreContext();
    const [isEditMode, setIsEditMode] = useState(false);
    const [surveyId, setSurveyId] = useState<string>('');
    const [startPeriod, setStartPeriod] = useState<string>('');
    const [endPeriod, setEndPeriod] = useState<string>('');
    const [surveyTitle, setSurveyTitle] = useState<string>('');
    const [questions, setQuestions] = useState<Question[]>([
        { questionText: '', answerType: '', isMustAnswer: false },
    ]);
    const [loading, setLoading] = useState(false);
    
    // BotAlert states
    const [showAlert, setShowAlert] = useState<boolean>(false);
    const [alertMessage, setAlertMessage] = useState<string>('');
    const [variant, setVariant] = useState<'success' | 'error'>('success');

    // Check if we're in edit mode and load survey data
    useEffect(() => {
        const editId = searchParams.get('edit');
        if (editId) {
            setIsEditMode(true);
            setSurveyId(editId);
            loadSurveyData(editId);
        }
    }, [searchParams]);

    const loadSurveyData = async (id: string) => {
        try {
            setLoading(true);
            const response = await axiosApi.get(`api/private/surveys/${id}`);
            const survey: Survey = response.data;
            
            // Format dates for input fields (YYYY-MM-DD format for HTML date inputs)
            const startDate = new Date(survey.startPeriod);
            const endDate = new Date(survey.endPeriod);
            
            setSurveyTitle(survey.title);
            setStartPeriod(startDate.toISOString().split('T')[0]);
            setEndPeriod(endDate.toISOString().split('T')[0]);
            setQuestions(survey.questions.length > 0 ? survey.questions : [{ questionText: '', answerType: '', isMustAnswer: false }]);
        } catch (error: any) {
            console.error('Error loading survey:', error);
            setAlertMessage('アンケートの読み込みに失敗しました');
            setVariant('error');
            setShowAlert(true);
        } finally {
            setLoading(false);
        }
    };

    const handleQuestionChange = (index: number, key: string, value: string | boolean) => {
        const updatedQuestions = [...questions];
        updatedQuestions[index] = {
            ...updatedQuestions[index],
            [key]: value,
        };
        setQuestions(updatedQuestions);
    };

    const addQuestion = () => {
        setQuestions((prevState) => [
            ...prevState,
            { questionText: '', answerType: '', isMustAnswer: false },
        ]);
    };

    const removeQuestion = (index: number) => {
        if (questions.length > 1) {
            setQuestions((prevState) => prevState.filter((_, i) => i !== index));
        }
    };

    const handleSave = async () => {
        // Validate required fields
        if (!surveyTitle.trim()) {
            setAlertMessage('アンケートタイトルを入力してください');
            setVariant('error');
            setShowAlert(true);
            return;
        }
        if (!startPeriod.trim()) {
            setAlertMessage('開始期間を入力してください');
            setVariant('error');
            setShowAlert(true);
            return;
        }
        if (!endPeriod.trim()) {
            setAlertMessage('終了期間を入力してください');
            setVariant('error');
            setShowAlert(true);
            return;
        }
        if (!selectedStore?._id) {
            setAlertMessage('店舗が選択されていません');
            setVariant('error');
            setShowAlert(true);
            return;
        }

        // Validate questions
        for (let i = 0; i < questions.length; i++) {
            const question = questions[i];
            if (!question.questionText.trim()) {
                setAlertMessage(`質問${i + 1}の質問文を入力してください`);
                setVariant('error');
                setShowAlert(true);
                return;
            }
            if (!question.answerType.trim()) {
                setAlertMessage(`質問${i + 1}の回答タイプを入力してください`);
                setVariant('error');
                setShowAlert(true);
                return;
            }
        }

        const surveyData = {
            store: selectedStore._id,
            title: surveyTitle,
            startPeriod,
            endPeriod,
            questions,
        };
        
        console.log('Selected store:', selectedStore);
        console.log('Survey data to be saved:', surveyData);
        console.log('Store ID being sent:', selectedStore._id);
        
        try {
            setLoading(true);
            let response;
            if (isEditMode) {
                // Update existing survey
                response = await axiosApi.put(`api/private/surveys/${surveyId}`, surveyData);
                console.log('Survey updated:', response.data);
                setAlertMessage('アンケートが正常に更新されました');
                setVariant('success');
                setShowAlert(true);
            } else {
                // Create new survey
                response = await axiosApi.post('api/private/surveys', surveyData);
                console.log('Survey saved:', response.data);
                setAlertMessage('アンケートが正常に保存されました');
                setVariant('success');
                setShowAlert(true);
            }
            
            // Navigate back to survey list after a short delay
            setTimeout(() => {
                router.push('/survey-list');
            }, 2000);
        } catch (error: any) {
            console.error('Error saving survey:', error);
            // Show more detailed error information
            if (error.response) {
                console.error('Response status:', error.response.status);
                console.error('Response data:', error.response.data);
                setAlertMessage(`アンケートの保存に失敗しました: ${error.response.data?.error || error.response.statusText}`);
                setVariant('error');
                setShowAlert(true);
            } else if (error.request) {
                console.error('Request error:', error.request);
                setAlertMessage('サーバーに接続できません。サーバーが起動しているか確認してください。');
                setVariant('error');
                setShowAlert(true);
            } else {
                console.error('Error message:', error.message);
                setAlertMessage(`エラーが発生しました: ${error.message}`);
                setVariant('error');
                setShowAlert(true);
            }
        } finally {
            setLoading(false);
        }
    };

    const handlePreview = () => {
        router.push('/survey-list');
    }

    const handleIsMustAnswerCheckboxChange = (index: number, value: boolean) => {
        handleQuestionChange(index, 'isMustAnswer', value);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <p className="text-[#666666]">読み込み中...</p>
            </div>
        );
    }

    return (
        <>
            <div className="">
                <h3 className="text-[30px] font-bold text-[#06272D] font-noto leading-7">
                    {isEditMode ? 'アンケート編集' : 'アンケート作成'}
                </h3>
                <p className="font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[11px]">
                    {isEditMode ? '既存アンケートの編集と設定' : '新規アンケートの作成と設定'}
                </p>

                <div className="max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[46px]">
                    <p className="font-bold font-noto text-[18px] text-[#004D5F]">基本設定</p>
                    <p className="font-noto font-medium text-[14px] text-[#444444] leading-[16px] mt-[15px]">アンケートタイトル <span className='text-red-500'>*</span></p>
                    <Input
                        className="max-w-[550px] border-[1px] mt-[7px]"
                        type="text"
                        name="email-input"
                        placeholder="例：接客満足度調査"
                        value={surveyTitle}
                        setValue={setSurveyTitle}
                    />
                    <p className="font-noto font-medium text-[14px] text-[#444444] leading-[16px] mt-[24px]">実施期間 <span className='text-red-500'>*</span></p>
                    <div className="flex items-center gap-4 mt-[7px]">
                        <input
                            className="max-w-[160px] border-[1px] border-[#CCC] hover:border-[#00A6CB] focus:border-[#00A6CB] duration-300 transition-all rounded-[7px] outline-none text-[#667085] text-xl py-[7px] px-[12px] font-sans"
                            type="date"
                            name="start-weekdays"
                            placeholder="2025/04/26"
                            value={startPeriod}
                            onChange={(e) => setStartPeriod(e.target.value)}
                        />
                        <p>-</p>
                        <input
                            className="max-w-[160px] border-[1px] border-[#CCC] hover:border-[#00A6CB] focus:border-[#00A6CB] duration-300 transition-all rounded-[7px] outline-none text-[#667085] text-xl py-[7px] px-[12px] font-sans"
                            type="date"
                            name="end-weekdays"
                            placeholder="2025/05/26"
                            value={endPeriod}
                            onChange={(e) => setEndPeriod(e.target.value)}
                        />
                    </div>
                </div>

                <div className="max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px]">
                    <p className="font-bold font-noto text-[18px] text-[#004D5F]">質問設定</p>

                    {questions.map((question, index) => (
                        <div key={index}>
                            <div className="flex justify-between items-center">
                                <p className='font-noto font-medium text-[14px] text-[#444444] mt-[15px]'>Q {index + 1}</p>
                                {questions.length > 1 && (
                                    <button
                                        onClick={() => removeQuestion(index)}
                                        className="text-red-500 text-sm mt-[15px]"
                                    >
                                        削除
                                    </button>
                                )}
                            </div>
                            <div
                                className="border-[1px] border-[#E0E0E0] rounded-[5px] w-full p-5 mt-[10px]"
                            >
                                <p className="font-noto font-medium text-[14px] text-[#444444] leading-[16px]">
                                    質問文 <span className='text-red-500'>*</span>
                                </p>
                                <Input
                                    className="w-full border-[1px] mt-[10px]"
                                    type="text"
                                    name={`question-text-${index}`}
                                    placeholder="スタッフの対応は満足いただけましたか？"
                                    value={question.questionText}
                                    setValue={(value) =>
                                        handleQuestionChange(index, 'questionText', value)
                                    }
                                />
                                <Button label='テンプレートを修正する' className='bg-[#00A6CB] min-w-[180px] text-center flex justify-center rounded-[100px] text-white  py-[6px] font-medium text-[14px] font-noto mt-[20px]' onClick={() => {}} />
                                <div className='border-t-[1px] border-t-[#CAD9DC] mt-[30px] pt-[20px]'>
                                    <p className="font-noto font-medium text-[14px] text-[#444444] leading-[16px]">
                                    回答タイプ <span className='text-red-500'>*</span>
                                    </p>
                                    <div className="sm:flex gap-4 items-center">
                                        <select
                                            className="max-w-[200px] border-[1px] border-[#E0E0E0] rounded-[5px] mt-[10px] px-3 py-2 font-noto text-[14px]"
                                            value={question.answerType}
                                            onChange={(e) => handleQuestionChange(index, 'answerType', e.target.value)}
                                        >
                                            <option value="">選択してください</option>
                                            <option value="1">5段階評価</option>
                                            <option value="2">選択式</option>
                                            <option value="3">自由記述</option>
                                        </select>
                                        <div className="flex gap-[12px] items-center sm:mt-0 mt-3">
                                            <Input
                                                type="checkbox"
                                                name={`isMustAnswer-${index}`}
                                                value={question.isMustAnswer}
                                                setValue={(value) => handleIsMustAnswerCheckboxChange(index, value)}
                                                tickWidth={15}
                                                className="w-[20px] h-[20px]"
                                            />
                                            <p className="font-noto font-normal text-[14px] text-[#333333]">
                                                必須回答
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    <Button
                        label="+ 質問を追加"
                        className="mt-4 bg-white text-[#666666] px-[58px] py-[12px] rounded-[5px] border-dotted border-[1px] border-[#E0E0E0]"
                        onClick={addQuestion}
                    />
                </div>
                <div className='flex gap-[20px] mt-[24px]'>
                    <Button label='戻る' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={handlePreview} />
                    <Button 
                        label={loading ? '処理中...' : (isEditMode ? '更新' : '保存')} 
                        className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' 
                        onClick={() => !loading && handleSave()} 
                    />
                </div>
                
                <BotAlert message={alertMessage} show={showAlert} setShow={setShowAlert} variant={variant} />
            </div>
        </>
    );
};

export default CreateSurvey;
