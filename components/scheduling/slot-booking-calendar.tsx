"use client"

import { useMemo, useState } from 'react'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, CalendarDays } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'
// Avoid external tz libs; convert local <-> UTC using timezoneOffset (DST-aware at that date)

interface TimeSlot {
  time: string
  available: boolean
}

interface SlotBookingCalendarProps {
  selectedDate: Date | undefined
  onDateSelect: (date: Date | undefined) => void
  selectedSlot: TimeSlot | null
  onSlotSelect: (slot: TimeSlot | null) => void
}

const generateTimeSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = []
  for (let h = 9; h <= 20; h++) {
    for (const m of [0, 30]) {
      const hh = `${h}`.padStart(2, '0')
      const mm = `${m}`.padStart(2, '0')
      slots.push({ time: `${hh}:${mm}`, available: true })
    }
  }
  return slots
}

export function SlotBookingCalendar({ selectedDate, onDateSelect, selectedSlot, onSlotSelect }: SlotBookingCalendarProps) {
  const [hoveredSlot, setHoveredSlot] = useState<string | null>(null)

  const month = selectedDate ? selectedDate.getMonth() + 1 : new Date().getMonth() + 1
  const year = selectedDate ? selectedDate.getFullYear() : new Date().getFullYear()

  const { data } = useQuery({
    queryKey: ['availability', year, month],
    queryFn: async () => {
      const res = await api.get('/api/v1/availability', { params: { year, month } })
      return res.data as Record<string, string[]>
    },
  })

  const filteredTimeSlots = useMemo((): TimeSlot[] => {
    const base = generateTimeSlots()
    if (!selectedDate) return base
    if (!data) return base
    return base.map(s => {
      // Build local Date for this slot, convert to UTC, and check availability
      const [h, m] = s.time.split(':').map(Number)
      const local = new Date(selectedDate)
      local.setHours(h, m, 0, 0)
      const utc = new Date(local.getTime() - local.getTimezoneOffset() * 60000)
      const iso = utc.toISOString()
      const keyUtc = iso.split('T')[0]
      const hhmmUtc = iso.split('T')[1].slice(0, 5)
      const dayList = data[keyUtc] ?? []
      const isAvailable = dayList.includes(hhmmUtc)
      return { ...s, available: isAvailable }
    })
  }, [data, selectedDate])

  const isDateDisabled = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    // Allow all days; only disable past dates
    return date < today
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Calendar Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5" />
            Select Date
          </CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center p-0">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={onDateSelect}
            disabled={isDateDisabled}
            className="rounded-md border-0 w-full"
          />
        </CardContent>
      </Card>

      {/* Time Slots Section */}
      <Card>
            <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Available Time Slots
            {selectedDate && (
              <Badge variant="secondary" className="ml-auto">
                {filteredTimeSlots.filter(slot => slot.available).length} available
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!selectedDate ? (
            <div className="flex items-center justify-center h-32 text-gray-500">
              <div className="text-center">
                <CalendarDays className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Please select a date first</p>
              </div>
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
              {filteredTimeSlots.length === 0 && selectedDoctor ? (
                <div className="flex items-center justify-center h-32 text-gray-500">
                  <div className="text-center">
                    <p className="text-sm">No slots available for {selectedDoctor} on this date.</p>
                  </div>
                </div>
              ) : (
                filteredTimeSlots.map((slot) => (
                  <Button
                    key={slot.time}
                    variant={selectedSlot?.time === slot.time ? "default" : (slot.available ? "outline" : "destructive")}
                    className={`w-full justify-start h-auto p-3 ${
                      !slot.available 
                        ? 'opacity-60 cursor-not-allowed bg-red-50 border-red-200 text-red-700' 
                        : selectedSlot?.time === slot.time 
                          ? '' 
                          : hoveredSlot === slot.time 
                            ? 'border-primary/50 bg-primary/5' 
                            : ''
                    }`}
                    disabled={!slot.available}
                    onClick={() => onSlotSelect(slot.available ? slot : null)}
                    onMouseEnter={() => setHoveredSlot(slot.time)}
                    onMouseLeave={() => setHoveredSlot(null)}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-3">
                        <Clock className="h-4 w-4" />
                        <span className="font-medium">{slot.time}</span>
                      </div>
                       <div className="flex items-center gap-2">
                         {!slot.available && (
                          <Badge variant="destructive" className="text-xs">
                            Booked
                          </Badge>
                        )}
                      </div>
                    </div>
                  </Button>
                ))
              )}
              
              {selectedSlot && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 text-green-800">
                    <Clock className="h-4 w-4" />
                    <span className="font-medium">{selectedSlot.time}</span>
                  </div>
                  <p className="text-xs text-green-600 mt-1">
                    Slot selected for {formatDate(selectedDate)}
                  </p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {selectedDate && (
        <div className="lg:col-span-2 p-3 bg-primary/5 rounded-lg border border-primary/20">
          <p className="text-sm font-medium text-primary">
            Selected: {formatDate(selectedDate)}
          </p>
        </div>
      )}
    </div>
  )
}
