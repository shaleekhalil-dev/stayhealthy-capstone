import React, { useState } from "react";

function GiveReviews() {
  const [showForm, setShowForm] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    review: "",
    rating: 0,
  });

  const handleButtonClick = () => {
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRatingChange = (ratingValue) => {
    setFormData({ ...formData, rating: ratingValue });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.review && formData.rating > 0) {
      setShowWarning(false);
      setSubmittedMessage(`${formData.name} (${formData.rating}/5): ${formData.review}`);
      setIsSubmitted(true);
      setShowForm(false);
    } else {
      setShowWarning(true);
    }
  };

  return (
    <div className="review-container">
      <h2>Give Your Review</h2>
      <button
        type="button"
        onClick={handleButtonClick}
        disabled={isSubmitted}
      >
        {isSubmitted ? "Review Submitted" : "Click Here to Give Review"}
      </button>

      {showForm && !isSubmitted && (
        <form onSubmit={handleSubmit}>
          {showWarning && (
            <p className="warning" style={{ color: "red" }}>
              Please fill out all fields and select a rating.
            </p>
          )}
          <div>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="review">Review:</label>
            <textarea
              id="review"
              name="review"
              value={formData.review}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Rating:</label>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                onClick={() => handleRatingChange(star)}
                style={{ color: star <= formData.rating ? "gold" : "gray" }}
              >
                â˜…
              </button>
            ))}
          </div>
          <button type="submit" disabled={isSubmitted}>
            Submit
          </button>
        </form>
      )}

      {submittedMessage && (
        <div className="submitted-review">
          <h3>Submitted Review:</h3>
          <p>{submittedMessage}</p>
        </div>
      )}
    </div>
  );
}

export default GiveReviews;
