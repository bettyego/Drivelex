import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { calculateQuote, generateReference, readStorage, rentalDays, todayISO, writeStorage } from '../utils/helpers'
import { getVehicle } from '../data/vehicles'

const AppContext = createContext(null)

const KEYS = {
  bookings: 'drivelux_bookings',
  favourites: 'drivelux_favourites',
  user: 'drivelux_user',
}

export const DEMO_CUSTOMER = {
  firstName: 'Amara',
  lastName: 'Eze',
  email: 'amara.eze@example.com',
  phone: '0803 000 0000',
  city: 'Abuja',
  memberSince: '2024-03-12',
  tier: 'Gold Member',
}

const seedBooking = (vehicleId, offsetStart, length, extra = {}) => {
  const vehicle = getVehicle(vehicleId)
  const pickupDate = todayISO(offsetStart)
  const returnDate = todayISO(offsetStart + length)
  const base = {
    pickupLocation: 'Abuja',
    returnLocation: 'Abuja',
    pickupTime: '10:00',
    returnTime: '10:00',
    rentalType: 'self-drive',
    ...extra,
  }
  const days = rentalDays(pickupDate, base.pickupTime, returnDate, base.returnTime)
  return {
    reference: generateReference(),
    vehicleId,
    vehicleName: vehicle.name,
    pickupDate,
    returnDate,
    ...base,
    customer: { ...DEMO_CUSTOMER },
    quote: calculateQuote({ vehicle, days, ...base }),
    status: base.status || 'confirmed',
    createdAt: new Date(Date.now() + (offsetStart - 7) * 86400000).toISOString(),
    seeded: true,
  }
}

const seedBookings = () => [
  seedBooking('mercedes-benz-e-class', -1, 3, { rentalType: 'chauffeur' }),
  seedBooking('range-rover-sport', 9, 4, { pickupLocation: 'Lagos', returnLocation: 'Lagos' }),
  seedBooking('toyota-land-cruiser', -40, 5, { pickupLocation: 'Abuja', returnLocation: 'Enugu' }),
  seedBooking('lexus-es-350', -75, 2, { rentalType: 'airport', pickupLocation: 'Lagos', returnLocation: 'Lagos' }),
  seedBooking('bmw-x5', -20, 2, { status: 'cancelled', pickupLocation: 'Port Harcourt', returnLocation: 'Port Harcourt' }),
]

export function AppProvider({ children }) {
  const [bookings, setBookings] = useState(() => {
    const stored = readStorage(KEYS.bookings, null)
    return stored ?? seedBookings()
  })
  const [favourites, setFavourites] = useState(() => readStorage(KEYS.favourites, ['mercedes-benz-s-class', 'toyota-prado']))
  const [user, setUser] = useState(() => readStorage(KEYS.user, DEMO_CUSTOMER))
  const [toast, setToast] = useState(null)

  useEffect(() => writeStorage(KEYS.bookings, bookings), [bookings])
  useEffect(() => writeStorage(KEYS.favourites, favourites), [favourites])
  useEffect(() => writeStorage(KEYS.user, user), [user])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(t)
  }, [toast])

  const notify = useCallback((message, type = 'success') => setToast({ message, type, id: Date.now() }), [])

  const toggleFavourite = useCallback(
    (id) => {
      const exists = favourites.includes(id)
      setFavourites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
      notify(exists ? 'Removed from saved vehicles' : 'Saved to your favourites')
    },
    [favourites, notify]
  )

  const addBooking = useCallback(
    (data) => {
      let reference = generateReference()
      while (bookings.some((b) => b.reference === reference)) reference = generateReference()
      const booking = { ...data, reference, status: 'confirmed', createdAt: new Date().toISOString() }
      setBookings((prev) => [booking, ...prev])
      return booking
    },
    [bookings]
  )

  const cancelBooking = useCallback(
    (reference) => {
      setBookings((prev) => prev.map((b) => (b.reference === reference ? { ...b, status: 'cancelled', cancelledAt: new Date().toISOString() } : b)))
      notify('Booking cancelled')
    },
    [notify]
  )

  const updateUser = useCallback((data) => setUser((u) => ({ ...(u || DEMO_CUSTOMER), ...data })), [])
  const signIn = useCallback((data) => setUser({ ...DEMO_CUSTOMER, ...data }), [])
  const signOut = useCallback(() => setUser(null), [])

  const value = useMemo(
    () => ({
      bookings, favourites, user, toast, notify, toggleFavourite, addBooking, cancelBooking, updateUser, signIn, signOut,
      isFavourite: (id) => favourites.includes(id),
    }),
    [bookings, favourites, user, toast, notify, toggleFavourite, addBooking, cancelBooking, updateUser, signIn, signOut]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => useContext(AppContext)
