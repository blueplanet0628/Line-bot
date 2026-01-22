'use client';

import { FC, useState, useEffect } from 'react';
import Input from '@/components/atoms/input';
import TextArea from '@/components/atoms/textarea';
import axiosApi from '@/services/axiosApi';

interface ISurveyUiProps { }

interface SurveyUISettings {
    headerColor: string;
    font: string;
    gap: number;
    buttonStyle: string;
}

const SurveyUi: FC<ISurveyUiProps> = (props: any) => {

    const [opinion, setOpinion] = useState('');
    const [headerColor, setHeaderColor] = useState('#E6E6E6');
    const [font, setFont] = useState('12px');
    const [questionInterval, setQuestionInterval] = useState('24');
    const [answerButtonStyle, setAnswerButtonStyle] = useState<string>('4px');
    const [selectedEmoji, setSelectedEmoji] = useState<string>('');
    const [selectedAnswer, setSelectedAnswer] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');

    // Load existing settings on component mount
    useEffect(() => {
        loadSurveyUISettings();
    }, []);

    const loadSurveyUISettings = async () => {
        try {
            const response = await axiosApi.get('/api/private/line/survey-ui-settings');
            
            if (response.data.success) {
                const settings = response.data.data;
                setHeaderColor(settings.headerColor || '#E6E6E6');
                setFont(settings.font || '12px');
                setQuestionInterval(settings.gap?.toString() || '24');
                setAnswerButtonStyle(settings.buttonStyle || '4px');
            }
        } catch (error) {
            console.error('Error loading survey UI settings:', error);
        }
    };

    const saveSurveyUISettings = async () => {
        setIsLoading(true);
        setSaveMessage('');
        
        try {
            const response = await axiosApi.post('/api/private/line/survey-ui-settings', {
                headerColor,
                font,
                gap: parseInt(questionInterval),
                buttonStyle: answerButtonStyle
            });
            
            if (response.data.success) {
                setSaveMessage('設定が保存されました');
                setTimeout(() => setSaveMessage(''), 3000);
            }
        } catch (error) {
            console.error('Error saving survey UI settings:', error);
            setSaveMessage('保存に失敗しました');
            setTimeout(() => setSaveMessage(''), 3000);
        } finally {
            setIsLoading(false);
        }
    };

    const handleEmojiSelect = (emoji: string) => {
        setSelectedEmoji(emoji);
    };

    const handleAnswerSelect = (answer: string) => {
        setSelectedAnswer(answer);
    };

    // Dynamic styles based on form inputs
    const headerStyle = {
        backgroundColor: headerColor,
        fontSize: font
    };

    const questionStyle = {
        fontSize: font,
        marginTop: `${questionInterval}px`
    };

    const buttonStyle = {
        borderRadius: `${answerButtonStyle}px`
    };

    return (
        <>
            <div className=''>
                <h3 className="text-[30px] font-bold text-[#06272D] font-noto leading-7">アンケートUI</h3>
                <p className="font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[11px]">LINE上でのアンケート表示をカスタマイズします</p>
                <div className='max-w-[1040px] xs:flex gap-[42px] mt-[66px]'>
                    <div className="bg-[url('/images/page/phone_ui.png')] w-[368px] min-w-[368px] h-[748px] relative flex items-center justify-center mx-auto">
                        <div className="absolute top-25">
                            <div className='flex gap-2'>
                                <img src="/images/page/ui_question_icon.png" className='w-[26px] h-[26px]' alt="" />
                                <div className='bg-white rounded-[16px] py-[11px] px-[15px] max-w-[175px] mt-1 relative'>
                                    <svg className='absolute top-0 left-[-3px]' width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M0 0C3.2 2.88 7.33333 3.2 9 3L5 9C1 8.04 0 2.6 0 0Z" fill="white"/>
                                    </svg>
                                    <p className='font-noto font-normal text-[10px] text-[#444444]'>アンケートにご協力ください
                                    ご意見をお聞かせください。</p>
                                </div>

                            </div>
                            <div className='flex gap-2 mt-2'>
                                <img src="/images/page/ui_question_icon.png" className='w-[26px] h-[26px]' alt="" />
                                <div className="border-[1px] border-[#E0E0E0] w-full bg-white rounded-[10px] max-w-[282px] mt-1">
                                    <p className="font-bold font-noto text-[#444444] py-[12px] px-[17px] rounded-t-[10px]" style={headerStyle}>ご来店アンケート</p>
                                    <div className='p-4'>
                                        <p className="font-normal font-noto text-[#444444]" style={questionStyle}>Q1. 本日の接客はいかがでしたか？</p>
                                        <div className="flex gap-2 mt-[10px]">
                                            {['😊', '🙂', '😐', '😞'].map((emoji, index) => (
                                            <div
                                                key={`emoji-${index}`}
                                                className={`p-[8px] font-normal font-noto text-[#333333] border-[1px] border-[#E0E0E0] bg-[#F5F5F5] cursor-pointer ${
                                                selectedEmoji === emoji ? 'bg-[#D3FFD4]' : ''
                                                }`}
                                                style={buttonStyle}
                                                onClick={() => handleEmojiSelect(emoji)}
                                            >
                                                {emoji}
                                            </div>
                                            ))}
                                        </div>
                                        <p className="font-normal font-noto text-[#444444]" style={questionStyle}>Q2. また来店したいと思いますか？</p>
                                        <div className="lg:flex flex-wrap gap-2 whitespace-nowrap mt-[10px]">
                                            {['はい', 'いいえ'].map((answer) => (
                                            <div
                                                key={answer}
                                                className={`border-[1px] border-[#E0E0E0] w-[116px] py-2 font-noto font-normal text-[14px] lg:mt-0 mt-2 text-center text-[#333333] cursor-pointer ${
                                                selectedAnswer === answer ? 'bg-[#D3FFD4]' : 'bg-[#F7F7F7]'
                                                }`}
                                                style={buttonStyle}
                                                onClick={() => handleAnswerSelect(answer)}
                                            >
                                                {answer}
                                            </div>
                                            ))}
                                        </div>
                                        <p className="font-normal font-noto text-[#444444]" style={questionStyle}>Q3. ご意見・ご要望をお聞かせください</p>
                                        <TextArea
                                            name=""
                                            placeholder=""
                                            value={opinion}
                                            setValue={setOpinion}
                                            rows={3}
                                            className="border-[1px] mt-2 w-full bg-[#F7F7F7]"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='bg-white shadow-box rounded-[10px] p-[20px] w-full xs:mt-0 mt-3'>
                        <p className=' font-noto font-bold text-[18px] text-[#004D5F]'>UI設定</p>
                        <p className='font-noto font-medium text-[14px] text-[#444444] leading-[16px] mt-[15px] mb-[7px]'>ヘッダーカラー</p>
                        <Input className="max-w-[200px] border-[1px]" type="text" name="header-color" placeholder="#06C755" value={headerColor} setValue={setHeaderColor} />
                        <p className='font-noto font-medium text-[14px] text-[#444444] leading-[16px] mt-[24px] mb-[7px]'>フォント</p>
                        <Input className="max-w-[200px] border-[1px]" type="text" name="font" placeholder="12px" value={font} setValue={setFont} />
                        <p className='font-noto font-medium text-[14px] text-[#444444] leading-[16px] mt-[24px] mb-[7px]'>質問間隔</p>
                        <Input className="max-w-[200px] border-[1px]" type="text" name="question-interval" placeholder="24px" value={questionInterval} setValue={setQuestionInterval} />
                        <p className='font-noto font-medium text-[14px] text-[#444444] leading-[16px] mt-[24px] mb-[7px]'>回答ボタンスタイル</p>
                        <Input className="max-w-[200px] border-[1px]" type="text" name="button-style" placeholder="角丸（4px）" value={answerButtonStyle} setValue={setAnswerButtonStyle} />
                        
                        <div className="mt-[24px]">
                            <button 
                                onClick={saveSurveyUISettings}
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

export default SurveyUi;
