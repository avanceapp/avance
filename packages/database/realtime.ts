import { client } from './index';
import { eventUpdates, events, athletes } from './schema/events';
import { eq, desc } from 'drizzle-orm';
import db from './index';

export type EventUpdate = {
  id: number;
  eventId: number;
  updateType: 'participant_joined' | 'participant_progress' | 'event_status' | 'results';
  participantId?: string;
  data: any;
  timestamp: Date;
};

export type ParticipantPosition = {
  lat: number;
  lng: number;
  timestamp: Date;
  progress?: number; // 0-100 percentage
};

export type EventStatus = 'draft' | 'published' | 'active' | 'completed' | 'cancelled';

// Real-time event tracking service
export class EventTracker {
  private listeners: Map<number, Set<(update: EventUpdate) => void>> = new Map();
  private pollingInterval: NodeJS.Timeout | null = null;
  private lastUpdateId = 0;

  constructor() {
    this.startPolling();
  }

  // Subscribe to real-time updates for a specific event
  subscribe(eventId: number, callback: (update: EventUpdate) => void) {
    if (!this.listeners.has(eventId)) {
      this.listeners.set(eventId, new Set());
    }
    this.listeners.get(eventId)!.add(callback);

    // Return unsubscribe function
    return () => {
      const eventListeners = this.listeners.get(eventId);
      if (eventListeners) {
        eventListeners.delete(callback);
        if (eventListeners.size === 0) {
          this.listeners.delete(eventId);
        }
      }
    };
  }

  // Update participant position (called by mobile apps)
  async updateParticipantPosition(
    eventId: number,
    participantId: string,
    position: ParticipantPosition
  ) {
    try {
      // Update athlete position and progress
      await db
        .update(athletes)
        .set({
          currentPosition: JSON.stringify(position),
          progress: position.progress,
          lastUpdate: new Date(),
        })
        .where(eq(athletes.eventId, eventId));

      // Create event update record
      const [update] = await db
        .insert(eventUpdates)
        .values({
          eventId,
          updateType: 'participant_progress',
          participantId,
          data: position,
          timestamp: new Date(),
        })
        .returning();

      // Notify listeners
      this.notifyListeners(eventId, {
        id: update.id,
        eventId: update.eventId!,
        updateType: update.updateType as EventUpdate['updateType'],
        participantId: update.participantId!,
        data: update.data,
        timestamp: update.timestamp!,
      });

      return update;
    } catch (error) {
      console.error('Error updating participant position:', error);
      throw error;
    }
  }

  // Register a new participant for an event
  async registerParticipant(eventId: number, participantId: string, userDetails: any) {
    try {
      // Add participant to athletes table
      await db.insert(athletes).values({
        userId: parseInt(participantId), // This would be mapped from Clerk ID
        eventId,
        registrationTime: new Date(),
        status: 'registered',
      });

      // Create event update
      const [update] = await db
        .insert(eventUpdates)
        .values({
          eventId,
          updateType: 'participant_joined',
          participantId,
          data: userDetails,
          timestamp: new Date(),
        })
        .returning();

      // Notify listeners
      this.notifyListeners(eventId, {
        id: update.id,
        eventId: update.eventId!,
        updateType: update.updateType as EventUpdate['updateType'],
        participantId: update.participantId!,
        data: update.data,
        timestamp: update.timestamp!,
      });

      return update;
    } catch (error) {
      console.error('Error registering participant:', error);
      throw error;
    }
  }

  // Update event status
  async updateEventStatus(eventId: number, status: EventStatus, metadata?: any) {
    try {
      // Update event status
      await db
        .update(events)
        .set({
          status,
          updated_at: new Date(),
        })
        .where(eq(events.id, eventId));

      // Create event update
      const [update] = await db
        .insert(eventUpdates)
        .values({
          eventId,
          updateType: 'event_status',
          data: { status, metadata },
          timestamp: new Date(),
        })
        .returning();

      // Notify listeners
      this.notifyListeners(eventId, {
        id: update.id,
        eventId: update.eventId!,
        updateType: update.updateType as EventUpdate['updateType'],
        data: update.data,
        timestamp: update.timestamp!,
      });

      return update;
    } catch (error) {
      console.error('Error updating event status:', error);
      throw error;
    }
  }

  // Get live participants for an event
  async getLiveParticipants(eventId: number) {
    try {
      const participants = await db
        .select()
        .from(athletes)
        .where(eq(athletes.eventId, eventId));

      return participants.map(p => ({
        ...p,
        currentPosition: p.currentPosition ? JSON.parse(p.currentPosition) : null,
      }));
    } catch (error) {
      console.error('Error getting live participants:', error);
      throw error;
    }
  }

  // Get recent updates for an event
  async getRecentUpdates(eventId: number, limit = 50) {
    try {
      return await db
        .select()
        .from(eventUpdates)
        .where(eq(eventUpdates.eventId, eventId))
        .orderBy(desc(eventUpdates.timestamp))
        .limit(limit);
    } catch (error) {
      console.error('Error getting recent updates:', error);
      throw error;
    }
  }

  // Start polling for new updates (simple polling-based approach)
  private startPolling() {
    this.pollingInterval = setInterval(async () => {
      try {
        // Get all new updates since last check
        const newUpdates = await db
          .select()
          .from(eventUpdates)
          .where(eq(eventUpdates.id, this.lastUpdateId))
          .orderBy(desc(eventUpdates.id));

        for (const update of newUpdates) {
          if (update.id > this.lastUpdateId) {
            this.lastUpdateId = update.id;
            
            this.notifyListeners(update.eventId!, {
              id: update.id,
              eventId: update.eventId!,
              updateType: update.updateType as EventUpdate['updateType'],
              participantId: update.participantId || undefined,
              data: update.data,
              timestamp: update.timestamp!,
            });
          }
        }
      } catch (error) {
        console.error('Error polling for updates:', error);
      }
    }, 1000); // Poll every second
  }

  // Notify all listeners for a specific event
  private notifyListeners(eventId: number, update: EventUpdate) {
    const eventListeners = this.listeners.get(eventId);
    if (eventListeners) {
      eventListeners.forEach(callback => {
        try {
          callback(update);
        } catch (error) {
          console.error('Error in event listener:', error);
        }
      });
    }
  }

  // Cleanup
  destroy() {
    if (this.pollingInterval) {
      clearInterval(this.pollingInterval);
      this.pollingInterval = null;
    }
    this.listeners.clear();
  }
}

// Export a singleton instance
export const eventTracker = new EventTracker();

// Export helper functions for common operations
export const trackingHelpers = {
  // Calculate progress based on distance covered
  calculateProgress(startLat: number, startLng: number, currentLat: number, currentLng: number, totalDistance: number): number {
    const distanceCovered = getDistanceFromLatLonInKm(startLat, startLng, currentLat, currentLng);
    return Math.min(100, (distanceCovered / totalDistance) * 100);
  },

  // Validate position data
  isValidPosition(position: any): position is ParticipantPosition {
    return position &&
           typeof position.lat === 'number' &&
           typeof position.lng === 'number' &&
           position.timestamp instanceof Date;
  },

  // Format update for client consumption
  formatUpdateForClient(update: EventUpdate) {
    return {
      id: update.id,
      eventId: update.eventId,
      type: update.updateType,
      participantId: update.participantId,
      data: update.data,
      timestamp: update.timestamp.toISOString(),
    };
  }
};

// Helper function to calculate distance between two coordinates
function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}