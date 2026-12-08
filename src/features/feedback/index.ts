/**
 * Public API of the feedback feature. Other layers import ONLY from this
 * barrel — never from the feature's internals.
 */
export { submitFeedback, type SubmitFeedbackResult } from "./actions";
export { FeedbackForm } from "./components/feedback-form";
export { feedbackSchema, type FeedbackInput } from "./schema";
