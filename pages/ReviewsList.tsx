
import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { useAppContext } from '../context';

const ReviewsList: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { reviews } = useAppContext();

  // Get the 'target' query parameter (e.g. ?target=user_003)
  const targetUser = searchParams.get('target');

  // Filter reviews if target exists
  const displayReviews = targetUser 
    ? reviews.filter(r => r.targetUsername === targetUser) 
    : reviews;

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white px-4 py-3 flex items-center shadow-sm sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-1 text-gray-600 hover:bg-gray-100 rounded-full">
          <ArrowLeft size={24} />
        </button>
        <h1 className="ml-3 text-lg font-bold text-gray-900">
            {targetUser ? `${targetUser} 的评价` : '全部评价'}
        </h1>
      </div>

      <div className="p-4 space-y-3">
        {displayReviews.length === 0 ? (
             <p className="text-center text-gray-400 text-sm py-10">暂无评价</p>
        ) : (
            displayReviews.map(review => (
                <div key={review.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                                {review.user.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-sm font-bold text-gray-800">{review.user}</span>
                        </div>
                        <span className="text-xs text-gray-400">{review.time}</span>
                    </div>
                    <div className="flex items-center mb-2 pl-10">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} className={`${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} />
                        ))}
                    </div>
                    <p className="text-sm text-gray-600 pl-10">{review.content}</p>
                </div>
            ))
        )}
      </div>
    </div>
  );
};

export default ReviewsList;
