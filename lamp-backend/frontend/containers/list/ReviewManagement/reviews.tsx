'use client';

import { FC, useState, useEffect } from 'react';
import Button from '@/components/atoms/button';
import StarRatingDisplay from '@/components/atoms/rating';
import Pagination from '@/components/atoms/pagination';
import Select from '@/components/atoms/select';
import { getReviews } from '@/services/api';
import { useStoreContext } from '@/contexts/StoreProvider';

interface Review {
    id: number;
    platform: string;
    date: string;
    rating: number;
    type: string;
    content: string;
    aiAnalysis: string;
    replyStatus?: string;
    replyContent?: string;
}

const Reviews: FC = () => {
    const { selectedStore } = useStoreContext();
    const [platform, setPlatform] = useState('');
    const [rating, setRating] = useState('');
    const [replyStatus, setReplyStatus] = useState('unreplied');
    const [currentPage, setCurrentPage] = useState(1);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [totalReviews, setTotalReviews] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const reviewsPerPage = 3;

    // Fetch reviews from API
    const fetchReviews = async () => {
        try {
            setLoading(true);
            setError(null);
            
            const params: any = {
                page: currentPage,
                limit: reviewsPerPage
            };
            
            // Add store filter if store is selected
            if (selectedStore?._id) {
                params.storeId = selectedStore._id;
                console.log('Fetching reviews for store:', selectedStore._id, selectedStore.name);
            } else {
                console.log('No store selected, fetching all reviews');
            }
            
            // Add filters
            if (platform) params.platform = platform;
            if (rating) params.rating = rating;
            if (replyStatus) params.replyStatus = replyStatus;
            
            console.log('Fetching reviews with params:', params);
            const response = await getReviews(params);
            console.log('Reviews API response:', response);
            
            if (response) {
                setReviews(response.reviews);
                setTotalReviews(response.pagination.totalReviews);
                setTotalPages(response.pagination.totalPages);
                console.log('Set reviews:', response.reviews.length, 'Total:', response.pagination.totalReviews);
            } else {
                setError('Failed to fetch reviews');
                console.error('No response from getReviews API');
            }
        } catch (error) {
            console.error('Error fetching reviews:', error);
            setError('Error loading reviews');
        } finally {
            setLoading(false);
        }
    };

    // Fetch reviews when component mounts or filters change
    useEffect(() => {
        console.log('Reviews component - selectedStore changed:', selectedStore);
        fetchReviews();
    }, [currentPage, platform, rating, replyStatus, selectedStore]);

    // Reset to first page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [platform, rating, replyStatus, selectedStore]);

    const start = (currentPage - 1) * reviewsPerPage;
    const end = start + reviewsPerPage;

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-gray-500">Loading reviews...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-red-500">Error: {error}</p>
            </div>
        );
    }

    return (
        <div>
            <h3 className="text-[30px] font-bold text-[#06272D] font-noto leading-7">口コミ一覧</h3>
            <p className="font-noto text-[14px] font-normal text-[#A6B3B5] leading-[18px] mt-[11px]">Google・食べログの口コミをまとめて管理</p>
            
            {/* Show selected store info */}
            {selectedStore && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-700">
                        選択中の店舗: <strong>{selectedStore.name}</strong>
                    </p>
                </div>
            )}

            <div className='max-w-[1140px] px-[16px] whitespace-nowrap py-[12px] bg-white border-[1px] border-[#E0E0E0] rounded-[5px] mt-[36px] text-[14px] font-noto font-normal text-[#333333] md:flex gap-[60px]'>
                <div className='flex items-center gap-3'>
                    <p className='font-noto text-[12px] medium text-[#004d5f]'>プラットフォーム</p>
                    <Select
                        className="w-full h-[32px] max-w-[120px] rounded-[4px] font-medium font-noto text-[12px] text-[#004D5F]"
                        name='platform'
                        value={platform}
                        setValue={setPlatform}
                        options={[
                            { value: '', label: 'すべて' },
                            { value: 'Google', label: 'Google' },
                            { value: '食べログ', label: '食べログ' },
                            { value: 'LINE', label: 'LINE' },
                            { value: 'その他', label: 'その他' }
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
            </div>

            <div className='max-w-[1140px] pt-4 px-8 pb-8 bg-white rounded-lg shadow-sm backdrop-blur-lg mt-4'>
                {reviews.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500">
                            {selectedStore 
                                ? `No reviews found for ${selectedStore.name}` 
                                : 'No reviews found.'
                            }
                        </p>
                    </div>
                ) : (
                    reviews.map((review) => (
                        <div key={review.id} className='border-[1px] border-[#e0e0e0] rounded-[5px] w-full p-4 mb-4'>
                            <div className='md:flex items-center gap-4'>
                                <div className='flex gap-4 md:mb-0 mb-2 items-center'>
                                    <p className='text-[16px] font-bold font-noto text-[#444444]'>{review.platform}</p>
                                    <p className='text-[14px] font-bold font-noto text-[#A6B3B5]'>{review.date}</p>
                                </div>
                            </div>
                            <StarRatingDisplay rating={review.rating} className='mt-[17px]' />
                            <p className='font-normal font-noto text-[14px] text-[#333333] mt-4'>{review.content}</p>
                            <div className={`items-center w-full mt-4 py-[15px] px-[20px] rounded-[4px] ${review.type === 'AI分析' ? 'bg-[#f0f4fe]' : 'bg-[#fff2f2]'}`}>
                                <div className='px-4 pt-[4px] text-left'>
                                    <p className={`font-medium text-[14px] font-noto ${review.type === 'AI分析' ? 'text-[#406DF3]'  : 'text-[#F85B5B]'}`}>{review.type}</p>
                                    <p className='font-normal font-noto text-[14px] text-[#333333] mt-[2px]'>{review.aiAnalysis}</p>
                                </div>
                            </div>
                            <Button label='返信する' className='bg-[#00A6CB] min-w-[180px] text-center flex justify-center rounded-[100px] text-white  py-[6px] font-medium text-[14px] font-noto mt-[20px]' onClick={() => {}} />
                        </div>
                    ))
                )}

                {/* Pagination UI */}
                {totalReviews > 0 && (
                    <div className="flex justify-between items-center mt-4">
                        <p className="font-noto font-normal text-[14px] text-[#666666]">
                            全{totalReviews}件中 {start + 1}-{Math.min(end, totalReviews)}件を表示
                        </p>
                        <Pagination totalPages={totalPages} currentPage={currentPage} handlePage={setCurrentPage} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default Reviews;
