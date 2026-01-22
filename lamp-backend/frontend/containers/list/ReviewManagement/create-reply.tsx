'use client';

import { FC, useState } from 'react';
import Button from '@/components/atoms/button';
import StarRatingDisplay from '@/components/atoms/rating';
import TextArea from '@/components/atoms/textarea';
import Select from '@/components/atoms/select';
import Input from '@/components/atoms/input';

interface ICreateReplyProps {}

const CreateReply: FC<ICreateReplyProps> = (props: any) => {
    const [replyContent, setReplyContent] = useState('');
    const [replyTemplate, setReplyTemplate] = useState('')
    const [comment, setComment] = useState('')



    const review = {
        id: 1,
        platform: 'Google Reviews',
        date: '2024-02-06',
        rating: 4.5,
        content: '予約時間から20分ほど待たされました。事前に連絡があれば良かったです。',
        type: '早急な対応が必要です',
        aiAnalysis: '待ち時間に関する改善要望です。具体的な改善策を含めた丁寧な返信を推奨します。'
    };

    return (
        <>
            <h3 className="text-[30px] font-bold text-[#06272D] font-noto leading-7">返信作成</h3>
            <p className="font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[11px]">店舗の業態に合わせた最適化設定を行います</p>
            <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px]'>
                <div className='border-[1px] border-[#e0e0e0] rounded-[5px] w-full p-4'>
                    <div className='md:flex items-center gap-4'>
                        <div className='flex gap-4 md:mb-0 mb-2 items-center'>
                            <p className='text-[16px] font-bold font-noto text-[#444444]'>{review.platform}</p>
                            <p className='text-[14px] font-bold font-noto text-[#A6B3B5]'>{review.date}</p>
                        </div>
                    </div>
                    <StarRatingDisplay rating={review.rating} className='mt-[17px]' />
                    <p className='font-normal font-noto text-[14px] text-[#333333] mt-4'>{review.content}</p>
                    <div className={`items-center w-full mt-4 py-[15px] rounded-[4px] px-[20px] ${review.type === 'AI分析' ? 'bg-[#f0f4fe]' : 'bg-[#fff2f2]'}`}>
                        <div className='px-4 pt-[4px] text-left'>
                            <p className={`font-medium text-[14px] font-noto ${review.type === 'AI分析' ? 'text-[#406DF3]'  : 'text-[#F85B5B]'}`}>{review.type}</p>
                            <p className='font-normal font-noto text-[14px] text-[#333333] mt-[2px]'>{review.aiAnalysis}</p>
                        </div>
                    </div>
                    <Button label='返信する' className='bg-[#00A6CB] min-w-[180px] text-center flex justify-center rounded-[100px] shadow-button text-white  py-[6px] font-medium text-[14px] font-noto mt-[20px]' onClick={() => {}} />
                </div>
            </div>
            <div className='max-w-[1140px] p-[20px] bg-white rounded-[10px] shadow-box mt-[30px]'>
                <p className='font-noto font-bold text-[18px] text-[#004D5F]'>返信内容</p>
                <div className='flex items-center gap-[19px] mt-[15px]'>
                    <p className='font-noto text-[14px] medium text-[#444444] whitespace-nowrap'>返信テンプレート</p>
                    <Select
                        className="w-full h-[40px] max-w-[206px] rounded-[4px] font-normal font-noto text-[12px] text-[#444444]"
                        name='rating'
                        value={replyTemplate}
                        setValue={setReplyTemplate}
                        options={[
                            { value: '1', label: '改善要望への返信' },
                        ]}
                        optionClass='translate-x-[90%] translate-y-1'
                    />
                </div>
                <p className='font-noto font-medium text-[14px] text-[#666666] mt-[20px]'>口コミ返信内容</p>
                <div className='mt-[10px] w-full border-[1px] border-[#CAD9DC] rounded-[4px] p-[20px]'>
                    <p className="font-noto font-medium text-[14px] text-[#444444] leading-[16px]">改善要望への返信</p>
                    <TextArea
                        name="replyContent"
                        placeholder=""
                        value={replyContent}
                        setValue={setReplyContent}
                        rows={4}
                        className="border-[1px] mt-2 w-full"
                    />
                    <div className='xs:flex gap-[20px] mt-[20px]'>
                        <Button label='コメントを修正する' className='bg-[#00A6CB] min-w-[212px] h-[32px] shadow-button text-center flex justify-center rounded-[100px] text-white  py-[6px] font-medium text-[14px] font-noto' onClick={() => {}} />
                        <Button label='プレビュー' className='bg-[#F7F7F7] min-w-[128px] h-[32px] shadow-button text-center flex justify-center rounded-[100px] text-[#004D5F]  py-[6px] font-medium text-[14px] font-noto border-[1px] border-[#CAD9DC] xs:mt-0 mt-2' onClick={() => {}} />
                    </div>
                    <div className='w-full bg-[#FEF5E0] rounded-[4px] p-[20px] mt-[30px]'>
                        <div className='flex items-center gap-[1px]'>
                            <img src="/images/page/ic__ai_power.svg" alt="" />
                            <p className='font-noto font-medium text-[14px] text-[#444444]'>AIによる返信内容の自動提案</p>
                        </div>
                        <p className='font-noto text-[10px] font-normal text-[#A6B3B5] ml-4'>コメントの概要を入力すると、AIが最適な返信文を自動で提案します。</p>
                        <Input className="w-full border-[2px] border-[#CAD9DC] h-[40px] mt-[7px]" type="text" name="email-input" placeholder='例: "待ち時間に関するお詫びと改善策の提案", "スタッフの対応に関するお詫びと改善策の提案"' value={comment} setValue={setComment} />
                        <Button label='返信内容を自動生成する' className='bg-[#00A6CB] min-w-[212px] h-[32px] shadow-button text-center flex justify-center rounded-[100px] text-white  py-[6px] font-medium text-[14px] font-noto mt-[20px]' onClick={() => {}} />

                    </div>
                </div>
                <div className='flex xs:gap-[20px] gap-[2px] mt-[20px]'>
                    <Button label='下書きを保存' className='bg-[#F7F7F7] text-[#004D5F] px-[30px] py-[6px] rounded-[100px] font-normal text-[14px] font-noto whitespace-nowrap border-[1px] shadow-button border-[#CAD9DC]' onClick={() => {  }} />
                    <Button label='GoogleBPに投稿' className='bg-[#F6AB00] text-white px-[30px] py-[6px] rounded-[100px] font-medium text-[14px] shadow-button font-noto border-[1px] border-[#e0e0e0] whitespace-nowrap' onClick={() => {  }} />
                </div>
            </div>
        </>
    );
};

export default CreateReply;
