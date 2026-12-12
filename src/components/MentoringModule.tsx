import React, { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Send,
  Users,
  XCircle,
} from 'lucide-react';
import {
  MentorProfile,
  MentorRequestItem,
  StudentProfile,
} from '../types/educonnect';

interface MentoringModuleProps {
  mentors: MentorProfile[];
  requests: MentorRequestItem[];
  profile: StudentProfile | null;
  isSignedIn: boolean;
  onSubmitRequest: (payload: {
    studentName: string;
    studentQualification: string;
    mentorId: string;
    mentorName: string;
    topic: string;
    message: string;
    preferredSlot: string;
  }) => Promise<void>;
  onCancelRequest: (requestId: string) => Promise<void>;
  onSignIn: () => void;
}

export const MentoringModule: React.FC<MentoringModuleProps> = ({
  mentors,
  requests,
  profile,
  isSignedIn,
  onSubmitRequest,
  onCancelRequest,
  onSignIn,
}) => {
  const [selectedMentorId, setSelectedMentorId] = useState(mentors[0]?.id || '');
  const [studentName, setStudentName] = useState(profile?.displayName || '');
  const [studentQualification, setStudentQualification] = useState<string>(
    profile?.qualification || '12th'
  );
  const [topic, setTopic] = useState('');
  const [preferredSlot, setPreferredSlot] = useState(
    mentors[0]?.availability || 'Mon · 5:00 PM'
  );
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const syncedUidRef = useRef<string | null>(profile?.uid ?? null);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    if (!profile) return;
    if (syncedUidRef.current !== profile.uid) {
      syncedUidRef.current = profile.uid;
      setStudentName(profile.displayName || '');
      setStudentQualification(profile.qualification || '12th');
    }
  }, [profile]);

  const selectedMentor =
    mentors.find((m) => m.id === selectedMentorId) || mentors[0];

  const handleSelectMentor = (mentor: MentorProfile) => {
    setSelectedMentorId(mentor.id);
    setPreferredSlot(mentor.availability);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMentor || !topic.trim() || !message.trim()) {
      setFeedback('Please enter both a mentoring topic and a short message.');
      return;
    }
    setSubmitting(true);
    setFeedback(null);
    try {
      await onSubmitRequest({
        studentName: studentName.trim() || profile?.displayName || 'Student',
        studentQualification,
        mentorId: selectedMentor.id,
        mentorName: selectedMentor.name,
        topic: topic.trim(),
        message: message.trim(),
        preferredSlot: preferredSlot.trim() || selectedMentor.availability,
      });
      setTopic('');
      setMessage('');
      setFeedback(
        isSignedIn
          ? `Mentor request sent to ${selectedMentor.name} and saved to Cloud Firestore.`
          : `Request saved locally in preview mode. Sign in with Google to save mentoring requests permanently.`
      );
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : 'Unable to send mentor request right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = async (requestId: string) => {
    setCancellingId(requestId);
    setFeedback(null);
    try {
      await onCancelRequest(requestId);
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : 'Unable to cancel mentor request right now.'
      );
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusLabel = (status: MentorRequestItem['status']) => {
    switch (status) {
      case 'Pending':
        return { text: 'Pending Review', icon: Clock, color: 'text-amber-700' };
      case 'Scheduled':
        return { text: 'Scheduled', icon: Calendar, color: 'text-blue-700' };
      case 'Completed':
        return { text: 'Completed', icon: CheckCircle2, color: 'text-emerald-700' };
      case 'Cancelled':
        return { text: 'Cancelled', icon: XCircle, color: 'text-slate-500' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <h1 className="text-2xl font-bold text-slate-900">
              Student Mentoring
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Connect with experienced educators and industry advisors for guidance on choosing streams after 10th, preparing for 12th/Diploma transitions, or planning projects and higher studies.
            </p>
            {!isSignedIn && (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={onSignIn}
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Sign in with Google to sync mentor requests
                </button>
              </div>
            )}
          </div>
          <div className="lg:col-span-5 bg-blue-50 min-h-[180px]">
            {!imgError ? (
              <img
                src="/src/assets/images/educonnect_mentoring_session_1796746465096.jpg"
                alt="Academic mentor guiding a student on career pathways"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover lg:h-full"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-6">
                <Users className="w-10 h-10 text-blue-600" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mentor Profiles */}
      <section>
        <h2 className="text-lg font-bold text-slate-900 mb-3">
          Academic & Career Mentors
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mentors.map((mentor) => {
            const isSelected = mentor.id === selectedMentorId;
            return (
              <article
                key={mentor.id}
                className={`bg-white border rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/20'
                    : 'border-slate-200 hover:border-blue-300'
                }`}
              >
                <div>
                  <p className="text-xs font-medium text-blue-700">
                    {mentor.institution} · {mentor.languages.join(', ')}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-slate-900">
                    {mentor.name}
                  </h3>
                  <p className="text-xs text-slate-600">{mentor.role}</p>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {mentor.bio}
                  </p>
                  <div className="mt-3 pt-3 border-t border-slate-100 text-xs space-y-1">
                    <p className="text-slate-700">
                      <span className="font-semibold">Expertise:</span>{' '}
                      {mentor.expertise.join(' · ')}
                    </p>
                    <p className="text-slate-500">
                      <span className="font-semibold text-slate-700">
                        Availability:
                      </span>{' '}
                      {mentor.availability}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectMentor(mentor)}
                  className={`w-full px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                    isSelected
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                  }`}
                >
                  {isSelected ? 'Selected for Request' : 'Request Mentoring'}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Request Form & Request Status */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
        >
          <h2 className="text-lg font-bold text-slate-900">
            Submit a Mentor Request
          </h2>
          <p className="text-xs text-slate-500">
            Sending request to:{' '}
            <span className="font-semibold text-blue-700">
              {selectedMentor?.name}
            </span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="mentor-student-name"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Your Name
              </label>
              <input
                id="mentor-student-name"
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label
                htmlFor="mentor-student-level"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Current Stage
              </label>
              <select
                id="mentor-student-level"
                value={studentQualification}
                onChange={(e) => setStudentQualification(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="10th">10th Standard Completed</option>
                <option value="12th">12th Standard Completed</option>
                <option value="diploma">Diploma Student</option>
                <option value="college">College Student</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="mentor-topic"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Topic / Doubt
              </label>
              <input
                id="mentor-topic"
                type="text"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Diploma vs 12th PCM guidance"
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label
                htmlFor="mentor-slot"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Preferred Time Slot
              </label>
              <input
                id="mentor-slot"
                type="text"
                required
                value={preferredSlot}
                onChange={(e) => setPreferredSlot(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="mentor-message"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Describe your question
            </label>
            <textarea
              id="mentor-message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your favourite subjects, goals, or specific questions..."
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {feedback && (
            <p className="text-xs font-medium text-blue-700 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2">
              {feedback}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60 transition-colors"
          >
            <Send className="w-4 h-4" />
            {submitting ? 'Sending Request...' : 'Send Mentor Request'}
          </button>
        </form>

        {/* Request Status Tracker */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Your Request Status
            </h2>
            <span className="text-xs text-slate-500 font-mono-tabular">
              {requests.length} total
            </span>
          </div>

          {requests.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-slate-200 rounded-lg bg-slate-50/50 px-4">
              <p className="text-sm font-medium text-slate-700">
                No mentor requests submitted yet
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Select a mentor and submit the form to track your session status here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {requests.map((req) => {
                const statusMeta = getStatusLabel(req.status);
                const StatusIcon = statusMeta.icon;
                const canCancel =
                  req.status === 'Pending' || req.status === 'Scheduled';

                return (
                  <div key={req.requestId} className="py-4 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900">
                          {req.topic}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Mentor: {req.mentorName} · {req.preferredSlot}
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${statusMeta.color}`}
                      >
                        <StatusIcon className="w-3.5 h-3.5" />
                        {statusMeta.text}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {req.message}
                    </p>

                    {canCancel && (
                      <div className="pt-1">
                        <button
                          type="button"
                          disabled={cancellingId === req.requestId}
                          onClick={() => handleCancel(req.requestId)}
                          className="text-xs font-medium text-slate-500 hover:text-red-600 disabled:opacity-50 transition-colors"
                        >
                          {cancellingId === req.requestId ? 'Cancelling...' : 'Cancel request'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
