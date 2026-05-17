import { NextRequest } from 'next/server';
import { db } from '@/lib/db';

// Simple token-based auth for demo purposes
// In production, use NextAuth.js or JWT properly

export function generateToken(userId: string): string {
  return btoa(JSON.stringify({ userId, timestamp: Date.now() }));
}

export function verifyToken(token: string): { userId: string; timestamp: number } | null {
  try {
    const decoded = JSON.parse(atob(token));
    // Token expires after 24 hours
    if (Date.now() - decoded.timestamp > 24 * 60 * 60 * 1000) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export async function getUserFromRequest(request: NextRequest) {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) return null;

  const token = authHeader.substring(7);
  const decoded = verifyToken(token);
  if (!decoded) return null;

  const user = await db.user.findUnique({
    where: { id: decoded.userId },
    select: { id: true, name: true, email: true, role: true, avatar: true, phone: true, company: true },
  });

  return user;
}
