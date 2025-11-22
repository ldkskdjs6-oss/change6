
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User as UserIcon, Phone, MapPin, Star } from 'lucide-react';
import { useAppContext } from '../context';

const UserProfile: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const { getUserByUsername, reviews } = useAppContext();

  const user = username ? getUserByUsername(username) : undefined;
  
  // Filter reviews that target this specific user
  const userReviews = reviews.filter(r => r.targetUsername === username);

  if (!user) {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
                <p className="text-gray-500 mb-4">未找到该用户</p>
                <button onClick={() => navigate(-1)} className="text-blue-600 font-bold">返回</button>
            </div>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white px-4 py-3 flex items-center shadow-sm sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-1 text-gray-600 hover:bg-gray-100 rounded-full">
          <ArrowLeft size={24} />
        </button>
        <h1 className="ml-3 text-lg font-bold text-gray-900">用户主页</h1>
      </div>

      <div className="px-4 py-6 space-y-4">
        {/* User Info Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center relative overflow-hidden">
            <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border-4 border-white shadow-md mb-3">
                     <img src={user.avatarUrl} alt={user.username} className="w-full h-full object-cover" />
                </div>
                <h2 className="font-bold text-xl text-gray-900">{user.username}</h2>
                <div className="mt-2 space-y-1">
                     <p className="text-sm text-gray-600 font-mono">学号: {user.studentId || '20238131004'}</p>
                     <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                        <Phone size={12} />
                        <span>{user.phone}</span>
                     </div>
                </div>
            </div>
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-blue-100 to-white z-0"></div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
                <p className="text-gray-500 text-xs mb-1">已接单</p>
                <p className="font-bold text-xl text-gray-900">{user.ordersTaken}</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm text-center">
                <p className="text-gray-500 text-xs mb-1">已发布</p>
                <p className="font-bold text-xl text-gray-900">{user.ordersPosted}</p>
            </div>
        </div>

        {/* Reviews List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 text-sm">用户评价 ({userReviews.length})</h3>
                <button 
                    onClick={() => navigate(`/reviews-list?target=${user.username}`)}
                    className="text-xs text-gray-400 hover:text-gray-600"
                >
                    查看全部
                </button>
            </div>
            <div className="space-y-4">
                {userReviews.length === 0 ? (
                    <p className="text-center text-gray-400 text-xs py-4">暂无评价</p>
                ) : (
                    userReviews.slice(0, 3).map(review => (
                        <div key={review.id} className="border-b border-gray-50 last:border-0 pb-3 last:pb-0">
                            <div className="flex justify-between items-start mb-1">
                                <span className="text-xs font-bold text-gray-800">{review.user}</span>
                                <span className="text-[10px] text-gray-400">{review.time}</span>
                            </div>
                            <div className="flex items-center mb-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={10} className={`${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} />
                                ))}
                            </div>
                            <p className="text-xs text-gray-600">{review.content}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
