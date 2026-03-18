import { LiveEventTracker } from '@/components/live-event-tracker';

interface LiveEventPageProps {
  params: {
    locale: string;
    eventId: string;
  };
  searchParams: {
    role?: 'organizer' | 'participant';
  };
}

export default function LiveEventPage({ params, searchParams }: LiveEventPageProps) {
  // Simplified for demo - remove auth check for testing

  const eventId = parseInt(params.eventId);
  const role = searchParams.role || 'organizer';

  // In a real app, you'd fetch event details from the database
  const eventName = `Event ${eventId}`;

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Live Event Tracking</h1>
        <p className="text-gray-600">
          Real-time monitoring for {eventName}
        </p>
      </div>

      <LiveEventTracker
        eventId={eventId}
        eventName={eventName}
        isOrganizer={role === 'organizer'}
        isParticipant={role === 'participant'}
      />

      {/* Demo Controls */}
      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h3 className="font-medium text-yellow-800 mb-2">Demo Controls</h3>
        <p className="text-sm text-yellow-700 mb-3">
          Switch between organizer and participant views to test the real-time functionality:
        </p>
        <div className="flex space-x-2">
          <a 
            href={`?role=organizer`}
            className="px-3 py-1 bg-blue-100 text-blue-800 rounded text-sm hover:bg-blue-200"
          >
            Organizer View
          </a>
          <a 
            href={`?role=participant`}
            className="px-3 py-1 bg-green-100 text-green-800 rounded text-sm hover:bg-green-200"
          >
            Participant View
          </a>
        </div>
      </div>
    </div>
  );
}