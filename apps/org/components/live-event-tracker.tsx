"use client";

import { useState, useEffect } from 'react';
import { useEventTracking, useGeolocationTracking } from '@/hooks/useEventTracking';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface LiveEventTrackerProps {
  eventId: number;
  eventName: string;
  isOrganizer?: boolean;
  isParticipant?: boolean;
}

export function LiveEventTracker({ 
  eventId, 
  eventName, 
  isOrganizer = false, 
  isParticipant = false 
}: LiveEventTrackerProps) {
  const {
    updates,
    connectionStatus,
    participantCount,
    liveParticipants,
    isConnected,
    isConnecting,
    updatePosition,
  } = useEventTracking(eventId);

  const {
    position,
    error: geoError,
    isTracking,
    startTracking,
    stopTracking,
  } = useGeolocationTracking();

  const [lastUpdateSent, setLastUpdateSent] = useState<Date | null>(null);

  // Auto-send position updates for participants
  useEffect(() => {
    if (isParticipant && isTracking && position && isConnected) {
      const now = new Date();
      
      // Only send updates every 5 seconds to avoid overwhelming the server
      if (!lastUpdateSent || now.getTime() - lastUpdateSent.getTime() > 5000) {
        updatePosition({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          timestamp: new Date(position.timestamp),
          progress: calculateProgress(position), // You'd implement this based on route
        }).then(() => {
          setLastUpdateSent(now);
        }).catch(console.error);
      }
    }
  }, [position, isParticipant, isTracking, isConnected, lastUpdateSent, updatePosition]);

  // Helper function to calculate progress (simplified)
  const calculateProgress = (position: GeolocationPosition): number => {
    // This would be more sophisticated in a real implementation
    // You'd calculate based on the event route/course
    return Math.floor(Math.random() * 100); // Placeholder
  };

  const getConnectionStatusColor = () => {
    switch (connectionStatus) {
      case 'connected': return 'green';
      case 'connecting': return 'yellow';
      case 'disconnected': return 'gray';
      case 'error': return 'red';
      default: return 'gray';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  const getUpdateTypeColor = (type: string) => {
    switch (type) {
      case 'participant_joined': return 'blue';
      case 'participant_progress': return 'green';
      case 'event_status': return 'purple';
      case 'results': return 'orange';
      default: return 'gray';
    }
  };

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Live Event: {eventName}</span>
            <Badge variant="outline" className={`bg-${getConnectionStatusColor()}-100 text-${getConnectionStatusColor()}-800`}>
              {connectionStatus}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{participantCount}</div>
              <div className="text-sm text-gray-600">Total Participants</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{liveParticipants.length}</div>
              <div className="text-sm text-gray-600">Live Tracking</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{updates.length}</div>
              <div className="text-sm text-gray-600">Recent Updates</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {isConnected ? '🟢' : '🔴'}
              </div>
              <div className="text-sm text-gray-600">Real-time Status</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Participant Controls */}
      {isParticipant && (
        <Card>
          <CardHeader>
            <CardTitle>Participant Tracking</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Location Tracking</p>
                <p className="text-sm text-gray-600">
                  {isTracking ? 'Actively sharing your location' : 'Location tracking disabled'}
                </p>
              </div>
              <Button
                onClick={isTracking ? stopTracking : startTracking}
                variant={isTracking ? "destructive" : "default"}
              >
                {isTracking ? 'Stop Tracking' : 'Start Tracking'}
              </Button>
            </div>

            {position && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm">
                  <strong>Current Position:</strong> {position.coords.latitude.toFixed(6)}, {position.coords.longitude.toFixed(6)}
                </p>
                <p className="text-sm">
                  <strong>Accuracy:</strong> ±{position.coords.accuracy.toFixed(0)}m
                </p>
                <p className="text-sm">
                  <strong>Last Update:</strong> {formatTimestamp(new Date(position.timestamp).toISOString())}
                </p>
              </div>
            )}

            {geoError && (
              <div className="bg-red-50 border border-red-200 p-3 rounded-lg">
                <p className="text-red-800 text-sm">
                  <strong>Location Error:</strong> {geoError.message}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Live Participants (Organizer View) */}
      {isOrganizer && liveParticipants.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Live Participant Tracking</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {liveParticipants.map((participant, index) => (
                <div key={participant.participantId || index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Participant {participant.participantId}</p>
                    <p className="text-sm text-gray-600">
                      Position: {participant.position?.lat.toFixed(4)}, {participant.position?.lng.toFixed(4)}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-blue-600">
                      {participant.position?.progress || 0}%
                    </div>
                    <div className="text-xs text-gray-500">
                      {formatTimestamp(participant.lastUpdate)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Updates */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Updates</CardTitle>
        </CardHeader>
        <CardContent>
          {updates.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No recent updates</p>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {updates.slice(0, 10).map((update) => (
                <div key={update.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Badge 
                      variant="outline" 
                      className={`bg-${getUpdateTypeColor(update.type)}-100 text-${getUpdateTypeColor(update.type)}-800`}
                    >
                      {update.type.replace('_', ' ')}
                    </Badge>
                    <div>
                      <p className="text-sm font-medium">
                        {update.type === 'participant_joined' && 'New participant joined'}
                        {update.type === 'participant_progress' && `Progress update from ${update.participantId}`}
                        {update.type === 'event_status' && 'Event status changed'}
                        {update.type === 'results' && 'Results updated'}
                      </p>
                      {update.data && typeof update.data === 'object' && (
                        <p className="text-xs text-gray-600">
                          {JSON.stringify(update.data).slice(0, 100)}...
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {formatTimestamp(update.timestamp)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}