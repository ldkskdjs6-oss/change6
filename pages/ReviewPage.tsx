
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { useAppContext } from '../context';

const ReviewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addReview, getOrderById } = useAppContext();
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState('');

  const order = id ? getOrderById(id) : undefined;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (id && order) {
        // Current user is xnys2823 (publisher).
        // Target user is order.accepter (e.g., user_003).
        
        const target = order.accepter || 'unknown';

        addReview({
            id: Date.now(),
            user: 'xnys2823', // The reviewer (me)
            targetUsername: target, // The reviewee (the runner)
            rating,
            content,
            time: '刚刚'
        }, id);
        
        // Requirement: The review syncs to the accepter's homepage, not this user's.
        alert('评价已提交！');
        navigate('/my-orders');
    }
  };

  if (!order) return <div>订单不存在</div>;

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white px-4 py-3 flex items-center shadow-sm sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-1 text-gray-600 hover:bg-gray-100 rounded-full">
          <ArrowLeft size={24} />
        </button>
        <h1 className="ml-3 text-lg font-bold text-gray-900">发表评价</h1>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
            <p className="text-sm text-gray-500 mb-1">评价接单员</p>
            <p className="text-lg font-bold text-gray-900 mb-4">{order.accepter || '接单员'}</p>
            
            <div className="flex justify-center gap-3 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="focus:outline-none transition-transform hover:scale-110"
                    >
                        <Star 
                            size={32} 
                            className={star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-100"} 
                        />
                    </button>
                ))}
            </div>
            <p className="text-yellow-500 font-bold text-lg">
                {rating === 5 ? '非常好' : rating === 4 ? '满意' : rating === 3 ? '一般' : rating === 2 ? '差' : '非常差'}
            </p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="展开说说对配送员的评价吧..."
                className="w-full h-32 resize-none border-none outline-none text-sm text-gray-700 placeholder-gray-400 bg-transparent"
                required
            />
        </div>

        <button 
            type="submit" 
            className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-black transition-colors mt-8"
        >
            提交评价
        </button>
      </form>
    </div>
  );
};

export default ReviewPage;
