

const Review = () => {
  const handleFormSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const formInputData = Object.fromEntries(formData.entries());

    console.log(formInputData); 
  };

  return (
    <section className="section-contact">
      <div className="contact-wrapper">
        <h2 className="review-title">Your Review & Feedback</h2>

        <form onSubmit={handleFormSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Enter your name"
            required
            autoComplete="off"
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            autoComplete="off"
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Enter your message"
            required
            autoComplete="off"
          ></textarea>

          <button type="submit">Send</button>
        </form>
      </div>
    </section>
  );
};

export default Review;

