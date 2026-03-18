import { NextRequest } from 'next/server';
import { eventTracker, trackingHelpers } from '@avance/database/realtime';

// WebSocket connections are handled differently in Next.js
// We'll use Server-Sent Events (SSE) for real-time updates instead
export async function GET(
  request: NextRequest,
  { params }: { params: { eventId: string } }
) {
  // Simplified for demo - remove auth check for testing

  const eventId = parseInt(params.eventId);
  
  // Create Server-Sent Events stream
  const stream = new ReadableStream({
    start(controller) {
      // Send initial connection message
      controller.enqueue(`data: ${JSON.stringify({ 
        type: 'connected', 
        eventId,
        timestamp: new Date().toISOString() 
      })}\n\n`);

      // Subscribe to event updates
      const unsubscribe = eventTracker.subscribe(eventId, (update) => {
        const formattedUpdate = trackingHelpers.formatUpdateForClient(update);
        controller.enqueue(`data: ${JSON.stringify(formattedUpdate)}\n\n`);
      });

      // Send heartbeat every 30 seconds
      const heartbeat = setInterval(() => {
        controller.enqueue(`data: ${JSON.stringify({ 
          type: 'heartbeat', 
          timestamp: new Date().toISOString() 
        })}\n\n`);
      }, 30000);

      // Cleanup on close
      request.signal.addEventListener('abort', () => {
        unsubscribe();
        clearInterval(heartbeat);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET',
      'Access-Control-Allow-Headers': 'Cache-Control',
    },
  });
}

// Handle participant position updates
export async function POST(
  request: NextRequest,
  { params }: { params: { eventId: string } }
) {
  // Simplified for demo - remove auth check for testing

  try {
    const eventId = parseInt(params.eventId);
    const body = await request.json();
    
    // Validate position data
    if (!trackingHelpers.isValidPosition(body)) {
      return new Response('Invalid position data', { status: 400 });
    }

    // Update participant position
    const update = await eventTracker.updateParticipantPosition(
      eventId,
      'demo-user-123', // Demo user for testing
      {
        lat: body.lat,
        lng: body.lng,
        timestamp: new Date(body.timestamp),
        progress: body.progress,
      }
    );

    return Response.json({ success: true, update });
  } catch (error) {
    console.error('Error updating position:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}