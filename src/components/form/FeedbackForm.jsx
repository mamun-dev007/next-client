"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FeedbackForm({ onSubmitSuccess }) {
  const [isLoading, setIsLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: "", text: "" });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const router = useRouter();

  const onSubmit = async (data) => {
    setIsLoading(true);
    setSubmitMessage({ type: "", text: "" });

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
          date: new Date().toISOString(),
        }),
      });

      if (response.ok) {
        setSubmitMessage({
          type: "success",
          text: "Feedback submitted successfully!",
        });
        reset();
        onSubmitSuccess?.();
        router.push("/feedbacks");
      } else {
        setSubmitMessage({ type: "error", text: "Failed to submit feedback" });
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
      setSubmitMessage({ type: "error", text: "Something went wrong!" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-center text-4xl mt-4 ">Add Feedback</h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="feedback-form text-center border w-6/12 mx-auto pt-10 mt-10"
      >
        {/* Name Field */}
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <br />
          <input
            className="border text-black bg-none "
            type="text"
            id="name"
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 2,
                message: "Name must be at least 2 characters",
              },
            })}
          />
          {errors.name && (
            <span className="text-red-500 text-sm flex flex-col">
              {errors.name.message}
            </span>
          )}
        </div>

        {/* Email Field */}
        {/* <div className="form-group pt-4">
          <label htmlFor="email">Email</label><br/>
          <input
            className="border"
            type="email"
            id="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            })}
          />
          {errors.email && (
            <span className="text-red-500 text-sm flex flex-col">{errors.email.message}</span>
          )}
        </div> */}

        {/* Message Field */}
        <div className="form-group pt-4">
          <label htmlFor="message">Message</label>
          <br />
          <textarea
            className="border "
            id="message"
            rows="4"
            {...register("message", {
              required: "Message is required",
              minLength: {
                value: 10,
                message: "Message must be at least 10 characters",
              },
              maxLength: {
                value: 500,
                message: "Message must be less than 500 characters",
              },
            })}
          ></textarea>
          {errors.message && (
            <span className="text-red-500 text-sm flex flex-col">
              {errors.message.message}
            </span>
          )}
        </div>

        {/* Submit Button */}
        <button
          className="btn btn-accent py-1 my-4"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Submitting..." : "Submit Feedback"}
        </button>

        {/* Success/Error Message */}
        {submitMessage.text && (
          <div
            className={`mt-4 p-3 rounded ${
              submitMessage.type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {submitMessage.text}
          </div>
        )}
      </form>
    </div>
  );
}
