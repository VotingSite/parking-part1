import { useState, useEffect } from 'react';

export interface ParkingSlot {
  id: string;
  isAvailable: boolean;
  type: 'regular' | 'premium' | 'compact';
  price: number;
  location: string;
  floor: string;
  distanceFromEntrance: string;
  features?: string[];
}

export interface Booking {
  id: string;
  slotId: string;
  slot: ParkingSlot;
  startTime: Date;
  endTime: Date;
  duration: number;
  totalAmount: number;
  status: 'active' | 'completed' | 'cancelled';
  paymentMethod: string;
  createdAt: Date;
}

export const useParking = () => {
  const [slots, setSlots] = useState<ParkingSlot[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Generate mock parking data
  useEffect(() => {
    const generateSlots = (): ParkingSlot[] => {
      const slotTypes = ['regular', 'premium', 'compact'] as const;
      const floors = ['Ground Floor', 'First Floor', 'Second Floor'];
      const prices = { regular: 50, premium: 80, compact: 40 };
      
      return Array.from({ length: 50 }, (_, i) => {
        const rowLetter = String.fromCharCode(65 + Math.floor(i / 10));
        const slotNumber = String(i % 10 + 1).padStart(2, '0');
        const type = slotTypes[Math.floor(Math.random() * slotTypes.length)];
        return {
          id: `${rowLetter}${slotNumber}`,
          isAvailable: true,
          type,
          price: prices[type],
          location: `Row ${rowLetter}`,
          floor: floors[Math.floor(i / 20)],
          distanceFromEntrance: `${Math.floor(Math.random() * 100 + 20)}m`,
          features: type === 'premium'
            ? ['Covered', 'CCTV', 'Electric Charging']
            : type === 'compact'
            ? ['Compact Size', 'Quick Access']
            : ['Standard Size', 'CCTV'],
        };
      });
    };

    // No persisted bookings; start clean
    const loadBookings = (): Booking[] => {
      try { localStorage.removeItem('park-easy-bookings'); } catch {}
      return [];
    };

    setSlots(generateSlots());
    setBookings(loadBookings());
    setIsLoading(false);
  }, []);

  const createBooking = (
    slotId: string, 
    duration: number, 
    paymentMethod: string,
    startTime?: Date
  ): Promise<{ success: boolean; booking?: Booking; error?: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const slot = slots.find(s => s.id === slotId);
        if (!slot || !slot.isAvailable) {
          resolve({ success: false, error: 'Slot not available' });
          return;
        }

        const start = startTime || new Date();
        const end = new Date(start.getTime() + duration * 60 * 60 * 1000);
        
        const booking: Booking = {
          id: Math.random().toString(36).substr(2, 9),
          slotId,
          slot,
          startTime: start,
          endTime: end,
          duration,
          totalAmount: slot.price * duration,
          status: 'active',
          paymentMethod,
          createdAt: new Date(),
        };

        const updatedBookings = [...bookings, booking];
        setBookings(updatedBookings);
        
        // Update slot availability
        setSlots(prev => prev.map(s => 
          s.id === slotId ? { ...s, isAvailable: false } : s
        ));

        resolve({ success: true, booking });
      }, 1500); // Simulate API call
    });
  };

  const cancelBooking = (bookingId: string): Promise<{ success: boolean }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const updatedBookings = bookings.map(b => 
          b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
        );
        
        const cancelledBooking = bookings.find(b => b.id === bookingId);
        if (cancelledBooking) {
          // Make slot available again
          setSlots(prev => prev.map(s => 
            s.id === cancelledBooking.slotId ? { ...s, isAvailable: true } : s
          ));
        }

        setBookings(updatedBookings);
        resolve({ success: true });
      }, 1000);
    });
  };

  const extendBooking = (bookingId: string, additionalHours: number): Promise<{ success: boolean }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const updatedBookings = bookings.map(b => {
          if (b.id === bookingId) {
            const newEndTime = new Date(b.endTime.getTime() + additionalHours * 60 * 60 * 1000);
            return {
              ...b,
              endTime: newEndTime,
              duration: b.duration + additionalHours,
              totalAmount: b.totalAmount + (b.slot.price * additionalHours),
            };
          }
          return b;
        });

        setBookings(updatedBookings);
        resolve({ success: true });
      }, 1000);
    });
  };

  const getStats = () => {
    const activeBookings = bookings.filter(b => b.status === 'active');
    const totalSpent = bookings
      .filter(b => b.status !== 'cancelled')
      .reduce((sum, b) => sum + b.totalAmount, 0);
    
    return {
      totalSlots: slots.length,
      availableSlots: slots.filter(s => s.isAvailable).length,
      occupiedSlots: slots.filter(s => !s.isAvailable).length,
      activeBookings: activeBookings.length,
      totalBookings: bookings.length,
      totalSpent,
    };
  };

  return {
    slots,
    bookings,
    isLoading,
    createBooking,
    cancelBooking,
    extendBooking,
    getStats,
  };
};
