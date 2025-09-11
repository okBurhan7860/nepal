import React from 'react';
import { Link } from 'react-router-dom';
import { useEvents } from '../contexts/EventContext';
import { Calendar, Users, Award, Sparkles, ArrowRight, Clock, MapPin, Star, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const HomePage: React.FC = () => {
  const { events } = useEvents();
  const upcomingEvents = events.filter(event => event.status === 'upcoming' && event.approved).slice(0, 3);
  const featuredEvent = upcomingEvents[0];

  const stats = [
    { icon: Calendar, value: events.length, label: 'Total Events', color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { icon: Users, value: '1,247', label: 'Active Students', color: 'text-emerald-600', bgColor: 'bg-emerald-50' },
    { icon: Award, value: '892', label: 'Certificates Issued', color: 'text-amber-600', bgColor: 'bg-amber-50' },
    { icon: Sparkles, value: '15', label: 'Departments', color: 'text-purple-600', bgColor: 'bg-purple-50' }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'technical': return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      case 'cultural': return 'bg-purple-100 text-purple-800 hover:bg-purple-200';
      case 'sports': return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'academic': return 'bg-indigo-100 text-indigo-800 hover:bg-indigo-200';
      default: return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="pt-8 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
              <Star className="h-4 w-4 mr-2" />
              Welcome to EventSphere
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Your Gateway to <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Campus Events
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover, register, and participate in amazing college events. Connect with your campus community 
              and never miss an opportunity to grow and engage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all">
                <Link to="/events">
                  <Calendar className="mr-2 h-5 w-5" />
                  Explore Events
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 border-2">
                <Link to="/register">
                  <Users className="mr-2 h-5 w-5" />
                  Join Community
                </Link>
              </Button>
            </div>
          </div>

          {/* Featured Event */}
          {featuredEvent && (
            <div className="mb-16">
              <div className="text-center mb-8">
                <Badge variant="secondary" className="mb-4">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Featured Event
                </Badge>
                <h2 className="text-3xl font-bold text-gray-900">Don't Miss Out</h2>
              </div>
              <Card className="max-w-4xl mx-auto overflow-hidden shadow-2xl border-0 bg-gradient-to-r from-white to-blue-50">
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
                      <Badge className={getCategoryColor(featuredEvent.category)}>
                        {featuredEvent.category.charAt(0).toUpperCase() + featuredEvent.category.slice(1)}
                      </Badge>
                      <Badge variant="outline" className="text-green-700 border-green-200">
                        {featuredEvent.registeredCount}/{featuredEvent.maxParticipants} spots
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl mb-4">{featuredEvent.title}</CardTitle>
                    <CardDescription className="text-base mb-6 leading-relaxed">
                      {featuredEvent.description.substring(0, 150)}...
                    </CardDescription>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="h-5 w-5 mr-3 text-blue-600" />
                        <span className="font-medium">{new Date(featuredEvent.date).toLocaleDateString()} at {featuredEvent.time}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <MapPin className="h-5 w-5 mr-3 text-blue-600" />
                        <span className="font-medium">{featuredEvent.venue}</span>
                      </div>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                      <Link to={`/events/${featuredEvent.id}`}>
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md">
                <CardContent className="p-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${stat.bgColor} mb-4`}>
                    <stat.icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</h3>
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Upcoming Events Preview */}
          <div className="mb-16">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Upcoming Events</h2>
                <p className="text-gray-600">Discover what's happening on campus</p>
              </div>
              <Button asChild variant="outline">
                <Link to="/events">
                  View All Events
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-md">
                  <div className="relative">
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className={getCategoryColor(event.category)}>
                        {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-white/90 text-gray-700">
                        <Clock className="h-3 w-3 mr-1" />
                        {event.time}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <CardTitle className="text-lg mb-3 line-clamp-2">{event.title}</CardTitle>
                    <CardDescription className="mb-4 line-clamp-2">
                      {event.description.substring(0, 100)}...
                    </CardDescription>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="h-4 w-4 mr-1" />
                        <span className="font-medium">{event.registeredCount}/{event.maxParticipants}</span>
                      </div>
                      <Button asChild variant="ghost" size="sm">
                        <Link to={`/events/${event.id}`}>
                          View Details
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 shadow-2xl">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
                <p className="text-blue-100 text-lg">
                  Join thousands of students who are already part of our vibrant community
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <Button asChild variant="secondary" className="h-auto p-4 flex-col space-y-2">
                  <Link to="/events">
                    <Calendar className="h-6 w-6" />
                    <span className="font-semibold">All Events</span>
                  </Link>
                </Button>
                <Button asChild variant="secondary" className="h-auto p-4 flex-col space-y-2">
                  <Link to="/gallery">
                    <Sparkles className="h-6 w-6" />
                    <span className="font-semibold">Gallery</span>
                  </Link>
                </Button>
                <Button asChild variant="secondary" className="h-auto p-4 flex-col space-y-2">
                  <Link to="/about">
                    <Users className="h-6 w-6" />
                    <span className="font-semibold">About Us</span>
                  </Link>
                </Button>
                <Button asChild variant="secondary" className="h-auto p-4 flex-col space-y-2">
                  <Link to="/contact">
                    <Award className="h-6 w-6" />
                    <span className="font-semibold">Contact</span>
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default HomePage;