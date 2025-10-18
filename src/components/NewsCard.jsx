import { FaRegEye, FaStar } from "react-icons/fa";
import { BsShare, BsBookmark } from "react-icons/bs";

export default function NewsCard({ news }) {
  const {
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
  } = news;

  const formattedDate = new Date(news.author.published_date).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="card bg-base-100 shadow-md border rounded-2xl hover:shadow-lg transition-all mx-5 px-3">
      {/* Header */}
      <div className="flex justify-between items-center p-4">
        <div className="flex items-center gap-3">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h2 className="font-semibold text-sm">{author?.name}</h2>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <div className="flex gap-3 text-gray-500">
          <BsBookmark className="cursor-pointer hover:text-primary" />
          <BsShare className="cursor-pointer hover:text-primary" />
        </div>
      </div>

      {/* Title */}
      <div className="px-4">
        <h1 className="font-bold text-lg leading-snug mb-2">{title}</h1>
      </div>

      {/* Thumbnail */}
      <figure>
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-48 object-cover"
        />
      </figure>

      {/* Details */}
      <div className="p-4 text-sm text-gray-600">
        <p>
          {details.slice(0, 180)}...
          <span className="text-primary font-semibold cursor-pointer hover:underline">
            Read More
          </span>
        </p>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center px-4 pb-4 pt-1 border-t text-sm text-gray-600">
        <div className="flex items-center gap-1 text-yellow-500">
          {[...Array(rating.number)].map((_, i) => (
            <FaStar key={i} />
          ))}
          <span className="text-gray-700 ml-1">{rating.number}.0</span>
        </div>
        <div className="flex items-center gap-1">
          <FaRegEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
}
