const Review = require('../model/review');
const Store = require('../model/store');
const Survey = require('../model/survey');

const autoSeedReviews = async () => {
    try {
        console.log('Checking if reviews need to be seeded...');
        
        // Check if reviews already exist
        const existingReviews = await Review.countDocuments();
        if (existingReviews > 0) {
            console.log(`Found ${existingReviews} existing reviews, skipping auto-seed`);
            return;
        }
        
        console.log('No reviews found, starting auto-seed...');
        
        // Get existing stores and surveys
        const stores = await Store.find().limit(1);
        const surveys = await Survey.find().limit(1);
        
        if (stores.length === 0) {
            console.log('No stores found. Please create stores first.');
            return;
        }
        
        if (surveys.length === 0) {
            console.log('No surveys found. Please create surveys first.');
            return;
        }
        
        const storeId = stores[0]._id;
        const surveyId = surveys[0]._id;
        
        console.log(`Using store: ${stores[0].name} (${storeId})`);
        console.log(`Using survey: ${surveys[0].title} (${surveyId})`);
        
        // Sample review data
        const sampleReviews = [
            {
                storeId: storeId,
                surveyId: surveyId,
                platform: 'Google',
                date: '2024/04/26 投稿',
                rating: 5,
                type: 'AI分析',
                content: 'とても丁寧な対応で満足しました。スタッフの方の説明も分かりやすく、安心して施術を受けることができました。',
                aiAnalysis: '好意的な口コミです。特に「丁寧な対応」「分かりやすい説明」が評価されています。',
                replyStatus: 'unreplied'
            },
            {
                storeId: storeId,
                surveyId: surveyId,
                platform: '食べログ',
                date: '2024/04/25 投稿',
                rating: 3,
                type: '早急な対応が必要です',
                content: '予約時間から20分ほど待たされました。事前に連絡があれば良かったです。',
                aiAnalysis: '待ち時間に関する改善要望です。具体的な改善策を含めた丁寧な返信を推奨します。',
                replyStatus: 'unreplied'
            },
            {
                storeId: storeId,
                surveyId: surveyId,
                platform: 'LINE',
                date: '2024/04/24 投稿',
                rating: 4,
                type: '満足',
                content: 'サービスは良かったですが、待ち時間が長かったです。',
                aiAnalysis: 'ポジティブな要素もありますが、待ち時間が課題です。',
                replyStatus: 'replied',
                replyContent: 'ご指摘ありがとうございます。今後は待ち時間の改善に努めます。'
            },
            {
                storeId: storeId,
                surveyId: surveyId,
                platform: '食べログ',
                date: '2024/04/23 投稿',
                rating: 2,
                type: '改善が必要です',
                content: '接客があまり良くなかった。',
                aiAnalysis: '改善点として接客の向上が求められています。',
                replyStatus: 'unreplied'
            },
            {
                storeId: storeId,
                surveyId: surveyId,
                platform: 'Google',
                date: '2024/04/22 投稿',
                rating: 5,
                type: 'AI分析',
                content: '素晴らしいサービスでした。また利用したいと思います。',
                aiAnalysis: '非常に好意的な口コミです。リピート意向も示されています。',
                replyStatus: 'replied',
                replyContent: 'ありがとうございます。またのご利用をお待ちしております。'
            }
        ];
        
        // Insert sample reviews
        const insertedReviews = await Review.insertMany(sampleReviews);
        console.log(`Auto-seed completed! Successfully inserted ${insertedReviews.length} reviews`);
        
    } catch (error) {
        console.error('Error during auto-seed:', error);
    }
};

module.exports = autoSeedReviews; 