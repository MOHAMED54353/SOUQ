import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { Star } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/api";
import { addReview, deleteReview, getCurrentUserId, getReviews, updateReview } from "../api/reviewService";

const Reviews = ({ productId }) => {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const queryKey = ["reviews", productId];
    const { data: reviews = [], isPending, isError } = useQuery({ queryKey, queryFn: () => getReviews(productId) });

    const [rating, setRating] = useState(5);
    const [text, setText] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    const userId = user ? getCurrentUserId() : null;
    const hasReviewed = reviews.some((item) => item.user?._id === userId);

    const resetForm = () => {
        setText("");
        setRating(5);
        setEditingId(null);
    };

    const run = async (request, message) => {
        setIsSaving(true);
        try {
            await request();
            await queryClient.invalidateQueries({ queryKey });
            queryClient.invalidateQueries({ queryKey: ["product", productId] });
            resetForm();
            toast.success(message);
        } catch (error) {
            toast.error(getErrorMessage(error));
        } finally {
            setIsSaving(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return toast.info("Write your review first");

        const values = { review: text.trim(), rating };
        if (editingId) return run(() => updateReview(editingId, values), "Review updated");
        run(() => addReview(productId, values), "Review added");
    };

    const startEdit = (item) => {
        setEditingId(item._id);
        setText(item.review);
        setRating(item.rating);
    };

    return (
        <section className="section" aria-labelledby="reviews-title">
            <h2 id="reviews-title" className="mb-4">Reviews</h2>

            {!user && (
                <p>
                    <Link to="/login" state={{ from: `/products/${productId}` }}>Login</Link> to write a review.
                </p>
            )}

            {user && (!hasReviewed || editingId) && (
                <form className="review-form" onSubmit={handleSubmit}>
                    <div className="d-flex gap-1 mb-3" aria-label="Your rating">
                        {[1, 2, 3, 4, 5].map((value) => (
                            <button
                                type="button"
                                key={value}
                                className="review-form__star"
                                onClick={() => setRating(value)}
                                aria-label={`${value} stars`}
                                aria-pressed={rating === value}
                            >
                                <Star size={24} fill={value <= rating ? "currentColor" : "none"} />
                            </button>
                        ))}
                    </div>
                    <textarea
                        className="form-control mb-3"
                        rows="3"
                        placeholder="Share your opinion about this product"
                        aria-label="Your review"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary" disabled={isSaving}>
                        {editingId ? "Save Review" : "Add Review"}
                    </button>
                    {editingId && (
                        <button type="button" className="btn btn-link" onClick={resetForm}>Cancel</button>
                    )}
                </form>
            )}

            {isPending && <span className="spinner-border" role="status" aria-label="Loading reviews" />}
            {isError && <p className="form-error">Couldn't load reviews.</p>}
            {!isPending && !isError && reviews.length === 0 && (
                <p className="text-body-secondary">No reviews yet.</p>
            )}

            <ul className="list-unstyled mb-0">
                {reviews.map((item) => (
                    <li className="review" key={item._id}>
                        <div className="d-flex justify-content-between gap-3">
                            <strong>{item.user?.name}</strong>
                            <span className="rating">
                                <Star size={14} fill="currentColor" />
                                {item.rating}
                            </span>
                        </div>
                        <p className="mb-1">{item.review}</p>

                        {userId && item.user?._id === userId && (
                            <div className="d-flex gap-3">
                                <button type="button" className="btn btn-link btn-sm p-0" onClick={() => startEdit(item)}>
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-link btn-sm p-0 text-danger"
                                    disabled={isSaving}
                                    onClick={() =>
                                        window.confirm("Delete your review?") &&
                                        run(() => deleteReview(item._id), "Review deleted")
                                    }
                                >
                                    Delete
                                </button>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Reviews;