import React, { useState } from 'react';
import { useMechanic } from '../../context/MechanicContext';
import Card from '../../components/Card';
import { ReviewSummary, RatingStars } from '../../components/shared/RatingSystem';
import Button from '../../components/Button';
import { FaReply, FaUserCircle, FaCalendarAlt } from 'react-icons/fa';

const Reviews = () => {
  const { reviews, replyToReview } = useMechanic();
  const [activeReplyId, setActiveReplyId] = useState(null);
  const [replyText, setReplyText] = useState('');

  const handleReplySubmit = (revId) => {
    if (!replyText.trim()) return;
    replyToReview(revId, replyText);
    setReplyText('');
    setActiveReplyId(null);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">Customer Reviews</h1>
        <p className="text-secondary-500 text-sm">Read feedbacks submitted by customers and manage support followups.</p>
      </div>

      {/* Review summary cards */}
      <ReviewSummary reviews={reviews} />

      {/* Feedbacks List */}
      <div className="space-y-4 text-left">
        <h3 className="font-display font-black text-secondary-800 text-lg">Reviews Feedback Logs</h3>
        
        {(!reviews || reviews.length === 0) ? (
          <p className="text-xs text-secondary-400 font-semibold py-4 text-center">No reviews submitted yet.</p>
        ) : (
          <div className="space-y-4">
            {(reviews || []).map((rev) => {
              const initials = (rev?.name || '').split(' ').map(n => n[0]).join('');
              const isReplying = activeReplyId === rev.id;

              return (
                <div
                  key={rev.id}
                  className="p-6 bg-white border border-secondary-200/60 rounded-3xl shadow-xs space-y-4"
                >
                  {/* Review info bar */}
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex gap-3">
                      <div className="h-9 w-9 rounded-xl bg-secondary-100 text-secondary-600 font-display font-black text-xs flex items-center justify-center border border-secondary-200">
                        {initials}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-secondary-855 font-display leading-tight">{rev.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <RatingStars rating={rev.rating} size={11} />
                          <span className="text-[10px] text-secondary-400 font-semibold">{rev.date}</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold text-secondary-500 bg-secondary-50 border border-secondary-200 px-2 py-0.5 rounded-lg">
                      {rev.serviceType}
                    </span>
                  </div>

                  {/* Comment */}
                  <p className="text-xs text-secondary-650 leading-relaxed font-semibold">{rev.comment}</p>

                  {/* Reply segment */}
                  {rev.reply ? (
                    <div className="p-4 bg-secondary-50 border-l-4 border-orange-500 rounded-xl space-y-1">
                      <p className="text-[9px] font-bold text-orange-600 uppercase tracking-widest font-display">Your Response</p>
                      <p className="text-xs text-secondary-600 font-medium leading-relaxed">{rev.reply}</p>
                    </div>
                  ) : (
                    <div className="pt-1">
                      {isReplying ? (
                        <div className="space-y-2">
                          <textarea
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Draft a public responder message to customer..."
                            rows={2}
                            className="w-full rounded-xl py-2 px-3 bg-secondary-50 border border-secondary-200 text-xs text-secondary-800 focus:outline-none focus-ring"
                          />
                          <div className="flex gap-2 justify-end">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-xs py-1.5 bg-white"
                              onClick={() => {
                                setActiveReplyId(null);
                                setReplyText('');
                              }}
                            >
                              Cancel
                            </Button>
                            <Button
                              variant="primary"
                              size="sm"
                              className="text-xs py-1.5"
                              onClick={() => handleReplySubmit(rev.id)}
                            >
                              Publish Reply
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            setActiveReplyId(rev.id);
                            setReplyText('');
                          }}
                          className="flex items-center gap-1.5 text-[10px] font-bold text-orange-500 hover:text-orange-600 cursor-pointer"
                        >
                          <FaReply size={9} /> Reply Publicly (UI only)
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reviews;
