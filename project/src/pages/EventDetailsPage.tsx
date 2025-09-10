import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEvents } from '../contexts/EventContext';
import { useAuth } from '../contexts/AuthContext';
import { 
  Calendar, MapPin, Users, Clock, User, Star, 
  Share2, Download, CreditCard, CheckCircle, AlertCircle 
} from 'lucide-react';

const EventDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { 
    getEventById, 
    registerForEvent, 
    cancelRegistration, 
    getRegistrationsForStudent,
    getFeedbackForEvent,
    submitFeedback
  } = useEvents();

  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  if (!id) return <div>Event not found</div>;

  const event = getEventById(id);
  if (!event) return <div>Event not found</div>;

  const userRegistrations = user ? getRegistrationsForStudent(user.id) : [];
  const isRegistered = userRegistrations.some(reg => reg.eventId === id && reg.status !== 'cancelled');
  const registration = userRegistrations.find(reg => reg.eventId === id && reg.status !== 'cancelled');
  const eventFeedbacks = getFeedbackForEvent(id);
  const hasSubmittedFeedback = eventFeedbacks.some(f => f.studentId === user?.id);

  const handleRegistration = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (isRegistered) {
      cancelRegistration(id, user!.id);
    } else {
      const success = registerForEvent(id, user!.id);
      if (!success) {
        alert('Registration failed. Event might be full.');
      }
    }
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    submitFeedback({
      eventId: id,
      studentId: user.id,
      rating,
      comments,
      submittedOn: new Date().toISOString()
    });

    setShowFeedbackForm(false);
    setComments('');
    setRating(5);
  };

  const handleShare = (platform: string) => {
    const eventUrl = window.location.href;
    const text = `Check out this event: ${event.title}`;
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(eventUrl)}`);
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(eventUrl)}`);
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(eventUrl)}`);
        break;
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + eventUrl)}`);
        break;
    }
  };

  const averageRating = eventFeedbacks.length > 0 
    ? eventFeedbacks.reduce((sum, f) => sum + f.rating, 0) / eventFeedbacks.length 
    : 0;

  const canRegister = event.status === 'upcoming' && event.registeredCount < event.maxParticipants;
  const canAttend = registration?.attended && event.status === 'completed';
  const canDownloadCertificate = canAttend && registration?.certificatePaid;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Event Header */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <img
            src={event.imageUrl}
            alt={event.title}
            className="w-full h-64 object-cover"
          />
          <div className="p-8">
            <div className="flex flex-wrap gap-2 mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                event.category === 'technical' ? 'bg-blue-100 text-blue-800' :
                event.category === 'cultural' ? 'bg-purple-100 text-purple-800' :
                event.category === 'sports' ? 'bg-green-100 text-green-800' :
                event.category === 'academic' ? 'bg-indigo-100 text-indigo-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                event.status === 'upcoming' ? 'bg-green-100 text-green-800' :
                event.status === 'ongoing' ? 'bg-yellow-100 text-yellow-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
              </span>
              {event.tags.map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700">
                  #{tag}
                </span>
              ))}
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{event.title}</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <Calendar className="h-5 w-5 mr-3" />
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="h-5 w-5 mr-3" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-5 w-5 mr-3" />
                  <span>{event.venue}</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <User className="h-5 w-5 mr-3" />
                  <span>{event.organizerName} - {event.department}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Users className="h-5 w-5 mr-3" />
                  <span>{event.registeredCount}/{event.maxParticipants} registered</span>
                </div>
                {eventFeedbacks.length > 0 && (
                  <div className="flex items-center text-gray-600">
                    <Star className="h-5 w-5 mr-3" />
                    <span>{averageRating.toFixed(1)}/5 ({eventFeedbacks.length} reviews)</span>
                  </div>
                )}
              </div>
            </div>

            <p className="text-gray-700 mb-6">{event.description}</p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              {user?.role === 'participant' && (
                <>
                  {canRegister && (
                    <button
                      onClick={handleRegistration}
                      className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                        isRegistered
                          ? 'bg-red-600 text-white hover:bg-red-700'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      {isRegistered ? 'Cancel Registration' : 'Register Now'}
                    </button>
                  )}
                  
                  {isRegistered && event.certificateFee && (
                    <button
                      onClick={() => setShowPaymentModal(true)}
                      className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold flex items-center"
                    >
                      <CreditCard className="h-5 w-5 mr-2" />
                      Pay Certificate Fee (₹{event.certificateFee})
                    </button>
                  )}
                  
                  {canDownloadCertificate && (
                    <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold flex items-center">
                      <Download className="h-5 w-5 mr-2" />
                      Download Certificate
                    </button>
                  )}
                </>
              )}

              {!isAuthenticated && canRegister && (
                <button
                  onClick={() => navigate('/login')}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  Login to Register
                </button>
              )}

              {/* Share Button */}
              <div className="relative">
                <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold flex items-center">
                  <Share2 className="h-5 w-5 mr-2" />
                  Share Event
                </button>
                <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg p-2 hidden group-hover:block">
                  <button onClick={() => handleShare('facebook')} className="block w-full text-left px-4 py-2 hover:bg-gray-100">Facebook</button>
                  <button onClick={() => handleShare('twitter')} className="block w-full text-left px-4 py-2 hover:bg-gray-100">Twitter</button>
                  <button onClick={() => handleShare('linkedin')} className="block w-full text-left px-4 py-2 hover:bg-gray-100">LinkedIn</button>
                  <button onClick={() => handleShare('whatsapp')} className="block w-full text-left px-4 py-2 hover:bg-gray-100">WhatsApp</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Registration Status */}
        {isRegistered && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900">Registration Status</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-green-600 font-semibold">Status</div>
                <div className="text-green-800">{registration?.status.charAt(0).toUpperCase() + registration?.status.slice(1)}</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-blue-600 font-semibold">Registered On</div>
                <div className="text-blue-800">
                  {registration && new Date(registration.registeredOn).toLocaleDateString()}
                </div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-purple-600 font-semibold">Certificate</div>
                <div className="text-purple-800">
                  {registration?.certificatePaid ? 'Paid' : 'Not Paid'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Feedback Section */}
        {canAttend && !hasSubmittedFeedback && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Share Your Feedback</h2>
            {!showFeedbackForm ? (
              <button
                onClick={() => setShowFeedbackForm(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Submit Feedback
              </button>
            ) : (
              <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`h-8 w-8 ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      >
                        <Star fill="currentColor" />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Comments (Optional)</label>
                  <textarea
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Share your experience..."
                  />
                </div>
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Submit Feedback
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowFeedbackForm(false)}
                    className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Existing Feedback */}
        {eventFeedbacks.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Event Feedback</h2>
            <div className="space-y-6">
              {eventFeedbacks.map((feedback) => (
                <div key={feedback.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${star <= feedback.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                          fill="currentColor"
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(feedback.submittedOn).toLocaleDateString()}
                    </span>
                  </div>
                  {feedback.comments && (
                    <p className="text-gray-700">{feedback.comments}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Payment Modal */}
        {showPaymentModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-8 max-w-md mx-4">
              <h3 className="text-xl font-semibold mb-4">Certificate Fee Payment</h3>
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span>Certificate Fee:</span>
                  <span className="font-semibold">₹{event.certificateFee}</span>
                </div>
                <div className="text-sm text-gray-600">
                  This is a demo payment interface. In a real application, this would integrate with a payment gateway.
                </div>
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={() => {
                    // Mock payment success
                    setShowPaymentModal(false);
                    alert('Payment successful! You can now download your certificate after the event.');
                  }}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  Pay Now (Demo)
                </button>
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventDetailsPage;