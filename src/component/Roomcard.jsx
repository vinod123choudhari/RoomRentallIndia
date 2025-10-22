import React, { useState } from "react";
import {
  RiHeartLine,
  RiHeartFill,
  RiChat3Line,
  RiShareForwardLine,
  RiStarFill,
  RiCloseLine,
} from "react-icons/ri";

export default function RoomCard({ room }) {
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState([
    { id: 1, user: "Amit", text: "Great place, totally worth the price!" },
    { id: 2, user: "Riya", text: "Nice room, but location is a bit far." },
  ]);
  const [newComment, setNewComment] = useState("");
  const [isCommentOpen, setIsCommentOpen] = useState(false);

  // Add new comment
  const handleAddComment = () => {
    if (newComment.trim() === "") return;
    setComments([...comments, { id: Date.now(), user: "You", text: newComment }]);
    setNewComment("");
  };

  // Share function
  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: room.title,
          text: `Check out this ${room.title} in ${room.location}!`,
          url: window.location.href,
        })
        .catch((err) => console.log("Share failed:", err));
    } else {
      alert("Sharing not supported on this browser.");
    }
  };

  return (
    <div className="bg-white border rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image */}
      <img
        src={room.image || "https://via.placeholder.com/300"}
        alt={room.title}
        className="w-full object-cover"
        style={{ maxHeight: "300px" }}
      />

      {/* Room Info */}
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold">{room.title}</h3>
        <p className="text-gray-600">{room.location}</p>
        <p className="text-xl font-bold text-blue-600">₹{room.price}</p>

        {/* Review Stars */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <RiStarFill
              key={star}
              size={18}
              className={star <= 4 ? "text-yellow-400" : "text-gray-300"}
            />
          ))}
          <span className="text-sm text-gray-500">(120 reviews)</span>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center pt-3 border-t mt-3">
          {/* Like */}
          <button onClick={() => setLiked(!liked)} className="flex items-center gap-1">
            {liked ? (
              <RiHeartFill size={20} className="text-red-500" />
            ) : (
              <RiHeartLine size={20} className="text-gray-500" />
            )}
            <span className="text-sm">Like</span>
          </button>

          {/* Comment */}
          <button onClick={() => setIsCommentOpen(true)} className="flex items-center gap-1">
            <RiChat3Line size={20} className="text-gray-500" />
            <span className="text-sm">Comment</span>
          </button>

          {/* Share */}
          <button onClick={handleShare} className="flex items-center gap-1">
            <RiShareForwardLine size={20} className="text-gray-500" />
            <span className="text-sm">Share</span>
          </button>
        </div>
      </div>

      {/* Comment Modal */}
      {isCommentOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-4 relative">
            {/* Header */}
            <div className="flex justify-between items-center border-b pb-2 mb-3">
              <h3 className="text-lg font-semibold">Comments</h3>
              <button onClick={() => setIsCommentOpen(false)}>
                <RiCloseLine size={24} className="text-gray-500" />
              </button>
            </div>

            {/* Comment List */}
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {comments.map((c) => (
                <div key={c.id} className="border-b pb-2 text-sm flex flex-col">
                  <span className="font-medium text-gray-800">{c.user}</span>
                  <span className="text-gray-600">{c.text}</span>
                </div>
              ))}
            </div>

            {/* Add Comment */}
            <div className="flex gap-2 mt-3">
              <input
                type="text"
                placeholder="Write a comment..."
                className="flex-1 border rounded-lg px-3 py-2 text-sm"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <button
                onClick={handleAddComment}
                className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
