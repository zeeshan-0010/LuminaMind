
import React from 'react';
import { MOCK_PEER_POSTS } from '../constants';
import { PeerPost } from '../types';
import { MessageSquare, UserCircle } from 'lucide-react';

const PostCard: React.FC<{ post: PeerPost }> = ({ post }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md transition-shadow hover:shadow-lg">
            <div className="flex items-center mb-4">
                <UserCircle className="w-10 h-10 text-gray-400 mr-3" />
                <div>
                    <p className="font-semibold text-brand-dark">{post.author}</p>
                    <p className="text-xs text-gray-500">{post.timestamp}</p>
                </div>
            </div>
            <h3 className="text-lg font-bold text-brand-primary mb-2">{post.title}</h3>
            <p className="text-gray-700 text-sm mb-4">{post.content}</p>
            <div className="flex justify-between items-center text-sm text-gray-500 border-t pt-3">
                <div className="flex items-center">
                    <MessageSquare size={16} className="mr-2" />
                    <span>{post.replies} Replies</span>
                </div>
                 <button className="font-semibold text-brand-primary hover:underline">Read More & Reply</button>
            </div>
        </div>
    );
};


const PeerSupport: React.FC = () => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-3xl font-bold text-brand-dark">Peer Support Forum</h1>
            <p className="text-gray-600 mt-1">A safe, moderated space for sharing experiences and encouragement.</p>
        </div>
        <button className="bg-brand-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-secondary/90 transition-colors">
            Create a New Post
        </button>
      </div>
      <div className="space-y-6">
        {MOCK_PEER_POSTS.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default PeerSupport;
