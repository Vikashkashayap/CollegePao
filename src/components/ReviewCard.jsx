import React from 'react';
import RatingStars from './RatingStars';
import { ThumbsUp, Flag } from 'lucide-react';

const ReviewCard = ({ review }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="text-blue-600 font-semibold">
              {review.userName?.charAt(0).toUpperCase() || 'A'}
            </span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">{review.userName || 'Anonymous'}</h4>
            <p className="text-xs text-gray-500">{review.date || '2 days ago'}</p>
          </div>
        </div>
        <button className="text-gray-400 hover:text-red-500">
          <Flag className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-2">
        <RatingStars rating={review.rating} size="sm" />
      </div>

      <p className="text-gray-700 mb-3">{review.comment}</p>

      <div className="flex items-center space-x-4 text-sm text-gray-500">
        <button className="flex items-center space-x-1 hover:text-blue-600">
          <ThumbsUp className="h-4 w-4" />
          <span>{review.likes || 0}</span>
        </button>
        <span>Helpful</span>
      </div>
    </div>
  );
};

export default ReviewCard;

