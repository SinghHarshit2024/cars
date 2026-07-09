import React from 'react';
import { Booking } from '../types';
import { Trash2, AlertCircle, Calendar, MapPin, DollarSign, Clock, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MyBookingsViewProps {
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  onNavigateToFleet: () => void;
}

export default function MyBookingsView({ bookings, onCancelBooking, onNavigateToFleet }: MyBookingsViewProps) {
  const [cancellingId, setCancellingId] = React.useState<string | null>(null);

  const handleConfirmCancel = () => {
    if (cancellingId) {
      onCancelBooking(cancellingId);
      setCancellingId(null);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Heading */}
        <div className="mb-10 text-center sm:text-left">
          <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#017bfd] uppercase block mb-1">
            Dashboard
          </span>
          <h1 className="text-3xl font-display font-extrabold text-gray-900 tracking-tight">
            My Reservations
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Track, review, or cancel your active premium car rentals.
          </p>
        </div>

        {/* Bookings List */}
        <div className="space-y-6">
          {bookings.length > 0 ? (
            bookings.map((booking) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden hover:shadow-md transition-all p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center"
                id={`booking-item-${booking.id}`}
              >
                {/* Vehicle Thumbnail */}
                <div className="w-full md:w-44 shrink-0 bg-gray-50 rounded-2xl overflow-hidden aspect-16/10 border border-gray-100">
                  <img
                    src={booking.carImage}
                    alt={booking.carName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Booking Information */}
                <div className="flex-grow space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-50 pb-3">
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">Rental Code</span>
                      <span className="text-sm font-mono font-bold text-gray-900">{booking.id}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full">
                        {booking.status}
                      </span>
                      <span className="text-[10px] text-gray-400 font-mono">{booking.createdAt}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-display font-extrabold text-gray-900 leading-tight">
                    {booking.carName}
                  </h3>

                  {/* Route & Times */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-500 font-medium pt-1">
                    <div className="space-y-2">
                      <p className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#017bfd] shrink-0 mt-0.5" />
                        <span>Pickup: <strong className="text-gray-800 font-semibold">{booking.pickupLocation}</strong></span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#017bfd] shrink-0" />
                        <span>Date: <span className="text-gray-800 font-semibold">{booking.pickupDate} @ {booking.pickupTime}</span></span>
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#017bfd] shrink-0 mt-0.5" />
                        <span>Drop-off: <strong className="text-gray-800 font-semibold">{booking.dropoffLocation}</strong></span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#017bfd] shrink-0" />
                        <span>Drop date: <span className="text-gray-800 font-semibold">{booking.dropoffDate}</span></span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pricing & Actions */}
                <div className="w-full md:w-36 md:border-l md:border-gray-100 md:pl-6 flex md:flex-col justify-between items-center md:items-start gap-4 shrink-0 pt-4 md:pt-0 border-t border-gray-100 md:border-t-0">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-bold block mb-0.5">Total Paid</span>
                    <span className="text-xl font-bold text-gray-900">${booking.totalPrice}</span>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCancellingId(booking.id)}
                    className="flex items-center justify-center gap-1.5 text-xs font-semibold text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100/50 px-3.5 py-2.5 rounded-xl cursor-pointer transition-colors focus:outline-hidden"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Cancel Booking</span>
                  </motion.button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
              <div className="w-16 h-16 bg-blue-50 text-[#017bfd] rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8" />
              </div>
              <p className="text-gray-500 font-medium">You don't have any active vehicle bookings yet.</p>
              <button
                onClick={onNavigateToFleet}
                className="mt-6 inline-flex items-center gap-2 bg-[#017bfd] text-white px-6 py-3 rounded-xl font-bold text-xs tracking-wider uppercase shadow-sm hover:bg-blue-600 transition-all cursor-pointer focus:outline-hidden"
              >
                Browse Fleet & Book a Car
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      <AnimatePresence>
        {cancellingId !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setCancellingId(null)}
              className="absolute inset-0 bg-black/50"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white p-6 rounded-3xl max-w-sm w-full shadow-2xl z-10 text-center space-y-5"
            >
              <div className="w-12 h-12 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto">
                <HelpCircle className="w-7 h-7" />
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display font-extrabold text-gray-900 text-lg leading-tight">Cancel Reservation?</h3>
                <p className="text-sm text-gray-500">
                  Are you sure you want to cancel this booking? This action will immediately release the vehicle key locks.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setCancellingId(null)}
                  className="w-1/2 py-3 text-sm font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-xl transition-all cursor-pointer focus:outline-hidden"
                >
                  Keep Booking
                </button>
                <button
                  onClick={handleConfirmCancel}
                  className="w-1/2 py-3 text-sm font-bold bg-red-500 hover:bg-red-600 text-white rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer focus:outline-hidden"
                >
                  Yes, Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
