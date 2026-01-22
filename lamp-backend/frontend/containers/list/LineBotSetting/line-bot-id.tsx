'use client';

import { FC, useState, useEffect } from 'react';
import Input from '@/components/atoms/input';
import TextArea from '@/components/atoms/textarea';
import Select from '@/components/atoms/select';
import axiosApi from '@/services/axiosApi';
import { useStoreContext } from '@/contexts/StoreProvider';

interface ILineBotIdProps { }

interface LineBotIdSettings {
    lineBotId: string;
    storeId: string;
}

interface Survey {
    _id: string;
    title: string;
    startPeriod: string;
    endPeriod: string;
    questions: Array<{
        questionText: string;
        answerType: string;
        isMustAnswer: boolean;
    }>;
    store: {
        _id: string;
        name: string;
    };
}

const LineBotId: FC<ILineBotIdProps> = (props: any) => {
    const { selectedStore } = useStoreContext();
    const [lineBotId, setLineBotId] = useState('@123123');
    const [channelToken, setChannelToken] = useState('');
    const [webhookUrl, setWebhookUrl] = useState('');
    const [storeId, setStoreId] = useState('');
    const [selectedSurvey, setSelectedSurvey] = useState('');
    const [surveys, setSurveys] = useState<Survey[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');

    // Load existing settings on component mount
    useEffect(() => {
        // Don't load settings on mount anymore - wait for survey selection
    }, []);

    // Update storeId when selectedStore changes
    useEffect(() => {
        if (selectedStore?._id) {
            setStoreId(selectedStore._id);
            // Fetch surveys for the selected store
            fetchSurveysByStore(selectedStore._id);
        }
    }, [selectedStore]);

    // Load settings when selectedSurvey changes
    useEffect(() => {
        if (selectedSurvey) {
            lineBotIdSetting(selectedSurvey);
        } else {
            // Clear form when no survey is selected
            setLineBotId('@123456');
            setChannelToken('');
            setWebhookUrl('');
        }
    }, [selectedSurvey]);

    const fetchSurveysByStore = async (storeId: string) => {
        try {
            console.log('Fetching surveys for store:', storeId);
            const response = await axiosApi.get(`/api/private/surveys/store/${storeId}`);
            setSurveys(response.data);
        } catch (error) {
            console.error('Error fetching surveys for store:', error);
            setSurveys([]);
        }
    };

    const getBotInfo = async() => {
        try {
          const response = await axiosApi.post('/api/private/line/bot-info', {
            channelToken
          });
      
          return response.data.success ? response.data.data : null;
        } catch (error) {
          console.error('Error fetching bot info:', error);
          return null;
        }
      }

    const lineBotIdSetting = async (surveyId?: string) => {
        try {
            if (!surveyId) {
                console.log('No surveyId provided, skipping settings load');
                return;
            }
            
            const response = await axiosApi.get(`/api/private/line/line-bot-id?surveyId=${surveyId}`);
            
            if (response.data.success) {
                const settings = response.data.data;
                setLineBotId(settings.lineBotId || '@123456');
                setChannelToken(settings.channelToken || '');
                setWebhookUrl(settings.webhookUrl || '');
                setSelectedSurvey(settings.selectedSurvey || surveyId);
            }
        } catch (error) {
            console.error('Error loading Line Bot Id settings:', error);
            // Set default values if no settings found
            setLineBotId('@123456');
            setChannelToken('');
            setWebhookUrl('');
        }
    };

    const lineBotIdSave = async () => {
        if (!selectedSurvey) {
            setSaveMessage('アンケートを選択してください');
            setTimeout(() => setSaveMessage(''), 3000);
            return;
        }

        setIsLoading(true);
        setSaveMessage('');
        console.log('Saving Line Bot Id:', lineBotId, 'for storeId:', selectedStore?._id || storeId, 'surveyId:', selectedSurvey);
        
        try {
            // Fetch bot info from LINE API if channelToken is provided
            let botInfo = null;
            if (channelToken) {
                botInfo = await getBotInfo();
                console.log('Bot info from LINE API:', botInfo);
            }

            const response = await axiosApi.post('/api/private/line/line-bot-id', {
                lineBotId,
                channelToken,
                webhookUrl,
                storeId: selectedStore?._id || storeId,
                accessUserId: botInfo?.userId, // Include the bot info in the save request
                selectedSurvey // Include the selected survey
            });
            console.log('Response from saving Line Bot Id:', response.data);
            if (response.data.success) {
                setSaveMessage('設定が保存されました');
                setTimeout(() => setSaveMessage(''), 3000);
            }
        } catch (error) {
            console.error('Error saving Line Bot Id settings:', error);
            setSaveMessage('保存に失敗しました');
            setTimeout(() => setSaveMessage(''), 3000);
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <>
            <div className=''>
                <h3 className="text-[30px] font-bold text-[#06272D] font-noto leading-7">Line Bot ID 設定</h3>
                <p className="font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[11px]">LINEでLine Bot Idを設定</p>
                <div className='max-w-[1040px] xs:flex gap-[42px] mt-[66px]'>
                    <div className='bg-white shadow-box rounded-[10px] p-[20px] w-full xs:mt-0 mt-3'>
                        <p className='font-noto font-bold text-[18px] text-[#004D5F] mb-[12px]'>アンケート</p>
                        {surveys.length > 0 ? (
                            <Select
                                name="survey-select"
                                className="max-w-[200px] h-[40px] border-[1px] mb-[24px]"
                                options={[
                                    { value: '', label: 'Select a survey' },
                                    ...surveys.map(survey => ({
                                        value: survey._id,
                                        label: survey.title
                                    }))
                                ]}
                                value={selectedSurvey}
                                setValue={setSelectedSurvey}
                            />
                        ) : (
                            <div className="max-w-[300px] p-3 border border-gray-300 rounded-[4px] bg-gray-50 mb-[24px]">
                                <p className="text-sm text-gray-500 font-noto">No surveys available for this store</p>
                            </div>
                        )}
                        <p className=' font-noto font-bold text-[18px] text-[#004D5F]'>Line Bot ID</p>
                        <Input className="max-w-[200px] border-[1px] mb-[24px] mt-[12px]" type="text" name="line-bot" placeholder="@123456" value={lineBotId} setValue={setLineBotId} />
                        <p className='font-noto font-bold text-[18px] text-[#004D5F]'>Channel Access Token</p>
                        <Input className="max-w-[1000px] border-[1px] mt-[12px]" type="text" name="line-bot" placeholder="@123456" value={channelToken} setValue={setChannelToken} />
                        <p className='font-noto font-bold text-[18px] text-[#004D5F]'>Webhook URL</p>
                        <Input className="max-w-[1000px] border-[1px] mt-[12px]" type="text" name="webhook-url" placeholder="https://example.com/webhook" value={webhookUrl} setValue={setWebhookUrl} />
                        
                        <div className="mt-[24px]">
                            <button 
                                onClick={lineBotIdSave}
                                disabled={isLoading}
                                className="bg-[#06C755] text-white px-6 py-2 rounded-[4px] font-noto font-medium hover:bg-[#05B54A] disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? '保存中...' : '保存'}
                            </button>
                            {saveMessage && (
                                <p className={`mt-2 text-sm font-noto ${saveMessage.includes('失敗') ? 'text-red-500' : 'text-green-500'}`}>
                                    {saveMessage}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
};

export default LineBotId;
