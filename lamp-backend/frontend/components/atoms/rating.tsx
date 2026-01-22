'use client';

import React from 'react';
import { FaStar } from 'react-icons/fa';

type StarRatingDisplayProps = {
    rating: number; // Rating from 0 to 5
    className?: string;
};

const StarRatingDisplay: React.FC<StarRatingDisplayProps> = ({ rating, className = '' }) => {
    return (
        <div className={`flex gap-1 ${className}`}>
            {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                    key={star}
                    size={24}
                    className={`${rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                />
            ))}
        </div>
    );
};

export default StarRatingDisplay;
