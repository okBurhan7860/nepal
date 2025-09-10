import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Event {
  id: string;
  title: string;
  description: string;
  category: 'technical' | 'cultural' | 'sports' | 'academic' | 'workshop';
  date: string;
  time: string;
  venue: string;
  organizerId: string;
  organizerName: string;
  department: string;
  maxParticipants: number;
  registeredCount: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  approved: boolean;
  imageUrl: string;
  registrationDeadline: string;
  certificateFee?: number;
  tags: string[];
}

export interface Registration {
  id: string;
  eventId: string;
  studentId: string;
  registeredOn: string;
  status: 'confirmed' | 'waitlist' | 'cancelled';
  attended?: boolean;
  certificatePaid?: boolean;
}

export interface Feedback {
  id: string;
  eventId: string;
  studentId: string;
  rating: number;
  comments: string;
  submittedOn: string;
}

interface EventContextType {
  events: Event[];
  registrations: Registration[];
  feedbacks: Feedback[];
  addEvent: (event: Omit<Event, 'id'>) => void;
  updateEvent: (id: string, event: Partial<Event>) => void;
  deleteEvent: (id: string) => void;
  registerForEvent: (eventId: string, studentId: string) => boolean;
  cancelRegistration: (eventId: string, studentId: string) => void;
  submitFeedback: (feedback: Omit<Feedback, 'id'>) => void;
  markAttendance: (eventId: string, studentId: string, attended: boolean) => void;
  getEventById: (id: string) => Event | undefined;
  getRegistrationsForEvent: (eventId: string) => Registration[];
  getRegistrationsForStudent: (studentId: string) => Registration[];
  getFeedbackForEvent: (eventId: string) => Feedback[];
}

const EventContext = createContext<EventContextType | undefined>(undefined);

// Mock data
const mockEvents: Event[] = [
  {
    id: '1',
    title: 'TechFest 2024 - AI & Machine Learning Symposium',
    description: 'Join us for an exciting exploration of artificial intelligence and machine learning technologies. This symposium features keynote speakers from top tech companies, hands-on workshops, and networking opportunities.',
    category: 'technical',
    date: '2024-03-15',
    time: '09:00',
    venue: 'Main Auditorium',
    organizerId: '2',
    organizerName: 'Dr. Sarah Johnson',
    department: 'Computer Science',
    maxParticipants: 200,
    registeredCount: 156,
    status: 'upcoming',
    approved: true,
    imageUrl: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg',
    registrationDeadline: '2024-03-10',
    certificateFee: 100,
    tags: ['AI', 'Machine Learning', 'Technology', 'Workshop']
  },
  {
    id: '2',
    title: 'Cultural Night - Spring Festival 2024',
    description: 'Experience the vibrant cultures of our diverse student body. Enjoy traditional performances, music, dance, and authentic cuisine from around the world.',
    category: 'cultural',
    date: '2024-03-20',
    time: '18:00',
    venue: 'Campus Grounds',
    organizerId: '2',
    organizerName: 'Prof. Michael Chen',
    department: 'Arts & Culture',
    maxParticipants: 500,
    registeredCount: 342,
    status: 'upcoming',
    approved: true,
    imageUrl: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
    registrationDeadline: '2024-03-18',
    certificateFee: 50,
    tags: ['Culture', 'Performance', 'Festival', 'Community']
  },
  {
    id: '3',
    title: 'Startup Pitch Competition',
    description: 'Present your innovative business ideas to a panel of investors and industry experts. Win funding and mentorship opportunities for your startup.',
    category: 'academic',
    date: '2024-03-25',
    time: '10:00',
    venue: 'Innovation Hub',
    organizerId: '2',
    organizerName: 'Dr. Lisa Park',
    department: 'Business Administration',
    maxParticipants: 50,
    registeredCount: 23,
    status: 'upcoming',
    approved: true,
    imageUrl: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg',
    registrationDeadline: '2024-03-22',
    certificateFee: 75,
    tags: ['Startup', 'Business', 'Competition', 'Innovation']
  },
  {
    id: '4',
    title: 'Annual Sports Meet 2024',
    description: 'Participate in various sports competitions including track and field, basketball, soccer, and swimming. Show your athletic prowess and team spirit!',
    category: 'sports',
    date: '2024-02-15',
    time: '08:00',
    venue: 'Sports Complex',
    organizerId: '2',
    organizerName: 'Coach Robert Wilson',
    department: 'Physical Education',
    maxParticipants: 300,
    registeredCount: 278,
    status: 'completed',
    approved: true,
    imageUrl: 'https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg',
    registrationDeadline: '2024-02-10',
    certificateFee: 25,
    tags: ['Sports', 'Competition', 'Fitness', 'Teamwork']
  }
];

const mockRegistrations: Registration[] = [
  {
    id: '1',
    eventId: '1',
    studentId: '3',
    registeredOn: '2024-02-20T10:00:00Z',
    status: 'confirmed',
    attended: false,
    certificatePaid: false
  }
];

const mockFeedbacks: Feedback[] = [
  {
    id: '1',
    eventId: '4',
    studentId: '3',
    rating: 5,
    comments: 'Excellent organization and great competitive spirit!',
    submittedOn: '2024-02-16T15:30:00Z'
  }
];

export const EventProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [registrations, setRegistrations] = useState<Registration[]>(mockRegistrations);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(mockFeedbacks);

  const addEvent = (event: Omit<Event, 'id'>) => {
    const newEvent: Event = {
      ...event,
      id: Date.now().toString(),
      registeredCount: 0,
      approved: false
    };
    setEvents(prev => [...prev, newEvent]);
  };

  const updateEvent = (id: string, updatedEvent: Partial<Event>) => {
    setEvents(prev => prev.map(event => 
      event.id === id ? { ...event, ...updatedEvent } : event
    ));
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(event => event.id !== id));
  };

  const registerForEvent = (eventId: string, studentId: string): boolean => {
    const event = events.find(e => e.id === eventId);
    if (!event || event.registeredCount >= event.maxParticipants) {
      return false;
    }

    const existingRegistration = registrations.find(
      r => r.eventId === eventId && r.studentId === studentId
    );
    
    if (existingRegistration) {
      return false;
    }

    const newRegistration: Registration = {
      id: Date.now().toString(),
      eventId,
      studentId,
      registeredOn: new Date().toISOString(),
      status: 'confirmed',
      attended: false,
      certificatePaid: false
    };

    setRegistrations(prev => [...prev, newRegistration]);
    setEvents(prev => prev.map(event => 
      event.id === eventId 
        ? { ...event, registeredCount: event.registeredCount + 1 }
        : event
    ));

    return true;
  };

  const cancelRegistration = (eventId: string, studentId: string) => {
    setRegistrations(prev => prev.filter(
      r => !(r.eventId === eventId && r.studentId === studentId)
    ));
    setEvents(prev => prev.map(event => 
      event.id === eventId 
        ? { ...event, registeredCount: Math.max(0, event.registeredCount - 1) }
        : event
    ));
  };

  const submitFeedback = (feedback: Omit<Feedback, 'id'>) => {
    const newFeedback: Feedback = {
      ...feedback,
      id: Date.now().toString()
    };
    setFeedbacks(prev => [...prev, newFeedback]);
  };

  const markAttendance = (eventId: string, studentId: string, attended: boolean) => {
    setRegistrations(prev => prev.map(reg => 
      reg.eventId === eventId && reg.studentId === studentId
        ? { ...reg, attended }
        : reg
    ));
  };

  const getEventById = (id: string) => events.find(event => event.id === id);
  const getRegistrationsForEvent = (eventId: string) => registrations.filter(r => r.eventId === eventId);
  const getRegistrationsForStudent = (studentId: string) => registrations.filter(r => r.studentId === studentId);
  const getFeedbackForEvent = (eventId: string) => feedbacks.filter(f => f.eventId === eventId);

  return (
    <EventContext.Provider value={{
      events,
      registrations,
      feedbacks,
      addEvent,
      updateEvent,
      deleteEvent,
      registerForEvent,
      cancelRegistration,
      submitFeedback,
      markAttendance,
      getEventById,
      getRegistrationsForEvent,
      getRegistrationsForStudent,
      getFeedbackForEvent
    }}>
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventContext);
  if (context === undefined) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
};