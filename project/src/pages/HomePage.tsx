import React from 'react';
import { Link } from 'react-router-dom';
import { useEvents } from '../contexts/EventContext';
import { Calendar, Users, Award, Sparkles, ArrowRight, Clock, MapPin } from 'lucide-react';

const HomePage: React.FC = () => {
  const { events } = useEvents();
  const upcomingEvents = events.filter(event => event.status === 'upcoming' && event.approved).slice(0, 3);
  const featuredEvent = upcomingEvents[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Hero Section */}
      <section className="pt-8 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Welcome to <span className="text-blue-600">EventSphere</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Your centralized platform for discovering, registering, and participating in college events. 
              Never miss an opportunity to engage with your campus community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/events"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Explore Events
              </Link>
              <Link
                to="/register"
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors font-semibold text-lg"
              >
                Join Community
              </Link>
            </div>
          </div>

          {/* Featured Event */}
          {featuredEvent && (
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Featured Event</h2>
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-4xl mx-auto">
                <div className="md:flex">
                  <div className="md:w-1/2">
                    <img
                      src={featuredEvent.imageUrl}
                      alt={featuredEvent.title}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-1/2 p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        featuredEvent.category === 'technical' ? 'bg-blue-100 text-blue-800' :
                        featuredEvent.category === 'cultural' ? 'bg-purple-100 text-purple-800' :
                        featuredEvent.category === 'sports' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {featuredEvent.category.charAt(0).toUpperCase() + featuredEvent.category.slice(1)}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{featuredEvent.title}</h3>
                    <p className="text-gray-600 mb-6">{featuredEvent.description.substring(0, 150)}...</p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="h-5 w-5 mr-2" />
                        <span>{new Date(featuredEvent.date).toLocaleDateString()} at {featuredEvent.time}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <MapPin className="h-5 w-5 mr-2" />
                        <span>{featuredEvent.venue}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Users className="h-5 w-5 mr-2" />
                        <span>{featuredEvent.registeredCount}/{featuredEvent.maxParticipants} registered</span>
                      </div>
                    </div>
                    <Link
                      to={`/events/${featuredEvent.id}`}
                      className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Calendar className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">{events.length}</h3>
              <p className="text-gray-600">Total Events</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Users className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">1,247</h3>
              <p className="text-gray-600">Active Students</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Award className="h-12 w-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">892</h3>
              <p className="text-gray-600">Certificates Issued</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Sparkles className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">15</h3>
              <p className="text-gray-600">Departments</p>
            </div>
          </div>

          {/* Upcoming Events Preview */}
          <div className="mb-16">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Upcoming Events</h2>
              <Link
                to="/events"
                className="text-blue-600 hover:text-blue-700 font-semibold flex items-center"
              >
                View All Events
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        event.category === 'technical' ? 'bg-blue-100 text-blue-800' :
                        event.category === 'cultural' ? 'bg-purple-100 text-purple-800' :
                        event.category === 'sports' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Clock className="h-4 w-4 mr-1" />
                        {event.time}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-gray-600 mb-4">{event.description.substring(0, 100)}...</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-gray-600 text-sm">
                        <Users className="h-4 w-4 mr-1" />
                        {event.registeredCount}/{event.maxParticipants}
                      </div>
                      <Link
                        to={`/events/${event.id}`}
                        className="text-blue-600 hover:text-blue-700 font-semibold"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Quick Links</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Link
                to="/events"
                className="text-center p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <span className="font-semibold">All Events</span>
              </Link>
              <Link
                to="/gallery"
                className="text-center p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Sparkles className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <span className="font-semibold">Gallery</span>
              </Link>
              <Link
                to="/about"
                className="text-center p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Users className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                <span className="font-semibold">About Us</span>
              </Link>
              <Link
                to="/sitemap"
                className="text-center p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Award className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                <span className="font-semibold">Sitemap</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;