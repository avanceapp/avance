import { useState, useEffect, useCallback, useRef } from 'react';

export type LiveEventUpdate = {
  id: number;
  eventId: number;
  type: 'participant_joined' | 'participant_progress' | 'event_status' | 'results';
  participantId?: string;
  data: any;
  timestamp: string;
};

export type ParticipantPosition = {
  lat: number;
  lng: number;
  timestamp: Date;
  progress?: number;
};

export type EventConnectionStatus = 'connecting' | 'connected' | 'disconnected' | 'error';

export function useEventTracking(eventId: number) {
  const [updates, setUpdates] = useState<LiveEventUpdate[]>([]);
  const [connectionStatus, setConnectionStatus] = useState<EventConnectionStatus>('disconnected');
  const [participantCount, setParticipantCount] = useState(0);
  const [liveParticipants, setLiveParticipants] = useState<any[]>([]);
  const eventSourceRef = useRef<EventSource | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Connect to event stream
  const connect = useCallback(() => {
    if (eventSourceRef.current) {
      return; // Already connected
    }

    setConnectionStatus('connecting');
    
    const eventSource = new EventSource(`/api/events/${eventId}/live`);
    eventSourceRef.current = eventSource;

    eventSource.onopen = () => {
      setConnectionStatus('connected');
      console.log(`Connected to event ${eventId} live stream`);
    };

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        if (data.type === 'heartbeat') {
          return; // Ignore heartbeat messages
        }

        if (data.type === 'connected') {
          console.log('Received connection confirmation');
          return;
        }

        // Handle live updates
        const update: LiveEventUpdate = {
          id: data.id,
          eventId: data.eventId,
          type: data.type,
          participantId: data.participantId,
          data: data.data,
          timestamp: data.timestamp,
        };

        setUpdates(prev => [update, ...prev].slice(0, 100)); // Keep last 100 updates

        // Update participant count and positions
        if (update.type === 'participant_joined') {
          setParticipantCount(prev => prev + 1);
        } else if (update.type === 'participant_progress') {
          setLiveParticipants(prev => {
            const updated = prev.map(p => 
              p.participantId === update.participantId 
                ? { ...p, position: update.data, lastUpdate: update.timestamp }
                : p
            );
            
            // Add participant if not exists
            if (!updated.find(p => p.participantId === update.participantId)) {
              updated.push({
                participantId: update.participantId,
                position: update.data,
                lastUpdate: update.timestamp,
              });
            }
            
            return updated;
          });
        }
      } catch (error) {
        console.error('Error parsing event data:', error);
      }
    };

    eventSource.onerror = (error) => {
      console.error('EventSource error:', error);
      setConnectionStatus('error');
      
      // Attempt to reconnect after 3 seconds
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      
      reconnectTimeoutRef.current = setTimeout(() => {
        disconnect();
        connect();
      }, 3000);
    };

    eventSource.onclose = () => {
      setConnectionStatus('disconnected');
      console.log('Event stream closed');
    };
  }, [eventId]);

  // Disconnect from event stream
  const disconnect = useCallback(() => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }
    
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
    
    setConnectionStatus('disconnected');
  }, []);

  // Send position update
  const updatePosition = useCallback(async (position: ParticipantPosition) => {
    try {
      const response = await fetch(`/api/events/${eventId}/live`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          lat: position.lat,
          lng: position.lng,
          timestamp: position.timestamp.toISOString(),
          progress: position.progress,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to update position: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating position:', error);
      throw error;
    }
  }, [eventId]);

  // Auto-connect when component mounts
  useEffect(() => {
    connect();
    
    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, []);

  return {
    // State
    updates,
    connectionStatus,
    participantCount,
    liveParticipants,
    
    // Actions
    connect,
    disconnect,
    updatePosition,
    
    // Computed values
    isConnected: connectionStatus === 'connected',
    isConnecting: connectionStatus === 'connecting',
    hasError: connectionStatus === 'error',
  };
}

// Hook for managing geolocation tracking
export function useGeolocationTracking() {
  const [position, setPosition] = useState<GeolocationPosition | null>(null);
  const [error, setError] = useState<GeolocationPositionError | null>(null);
  const [isTracking, setIsTracking] = useState(false);
  const watchIdRef = useRef<number | null>(null);

  const startTracking = useCallback(() => {
    if (!navigator.geolocation) {
      setError({
        code: 0,
        message: 'Geolocation is not supported by this browser.',
      } as GeolocationPositionError);
      return;
    }

    setIsTracking(true);
    setError(null);

    const options = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 5000,
    };

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        setPosition(position);
        setError(null);
      },
      (error) => {
        setError(error);
        console.error('Geolocation error:', error);
      },
      options
    );
  }, []);

  const stopTracking = useCallback(() => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setIsTracking(false);
  }, []);

  useEffect(() => {
    return () => {
      stopTracking();
    };
  }, [stopTracking]);

  return {
    position,
    error,
    isTracking,
    startTracking,
    stopTracking,
  };
}