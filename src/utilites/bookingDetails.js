const customers = [
  {
    id: 1,
    name: "John Doe",
    phone: "+1 234 567 8901",
    location: "The Grand Palm Hotel, New York",
    roomType: "Deluxe",
    roomPrice: "$150/night",
    checkIn: "2025-07-10",
    checkOut: "2025-07-15",
    unread: true,
    timestamp: "10:15 AM",
   conversation: [
  { from: "user", message: "Hi, I want to book a room in New York." },
  { from: "ai", message: "Sure! We have rooms available at The Grand Palm Hotel. What dates?" },
  { from: "user", message: "From July 10 to July 15." },
  { from: "ai", message: "Great! Deluxe room is $150/night. Shall I confirm?" },
  { from: "user", message: "Yes, please confirm it." },
  { from: "ai", message: "Perfect. May I have your full name and phone number?" },
  { from: "user", message: "Sure, it's Ankit Narayan, +1 234 567 8901." },
  { from: "ai", message: "Thanks! Do you want to receive the confirmation on email?" },
  { from: "user", message: "Yes, please send it to ankitnarayan@example.com." },
  { from: "ai", message: "Got it. Your booking from July 10 to July 15 at The Grand Palm Hotel has been confirmed." },
  { from: "ai", message: "A confirmation email has been sent. Thank you for choosing us!" },
  { from: "user", message: "Thank you!" }
]

  },
  {
    id: 2,
    name: "Emily Smith",
    phone: "+1 876 543 2109",
    location: "Beachview Resort, Miami",
    roomType: "Standard",
    roomPrice: "$100/night",
    checkIn: "2025-07-20",
    checkOut: "2025-07-25",
    unread: false,
    timestamp: "09:45 AM",
    conversation: [
      { from: "user", message: "I want to reschedule my Miami trip." },
      { from: "ai", message: "What new dates would you like?" },
      { from: "user", message: "July 20 to 25." },
      { from: "ai", message: "Done. Standard room at Beachview Resort is booked for you." }
    ]
  },
  {
    id: 3,
    name: "Michael Lee",
    phone: "+1 503 234 9891",
    location: "Sea Breeze Hotel, Los Angeles",
    roomType: "Suite",
    roomPrice: "$200/night",
    checkIn: "2025-08-01",
    checkOut: "2025-08-05",
    unread: true,
    timestamp: "Yesterday",
    conversation: [
      { from: "user", message: "Do you have sea-facing suites in LA?" },
      { from: "ai", message: "Yes, at Sea Breeze Hotel. $200/night." },
      { from: "user", message: "Book it for August 1–5." },
      { from: "ai", message: "Confirmed! Enjoy your view!" }
    ]
  },
  {
    id: 4,
    name: "Sarah Johnson",
    phone: "+1 225 765 5182",
    location: "Mountain View Inn, Denver",
    roomType: "Deluxe",
    roomPrice: "$130/night",
    checkIn: "2025-06-18",
    checkOut: "2025-06-22",
    unread: false,
    timestamp: "2 days ago",
    conversation: [
      { from: "user", message: "Booking confirmed, right?" },
      { from: "ai", message: "Yes! Deluxe room at Mountain View Inn is confirmed from June 18 to 22." }
    ]
  },
  {
    id: 5,
    name: "David Martinez",
    phone: "+1 617 901 2684",
    location: "CityLights Hotel, Chicago",
    roomType: "Standard",
    roomPrice: "$110/night",
    checkIn: "2025-07-05",
    checkOut: "2025-07-09",
    unread: false,
    timestamp: "1 week ago",
    conversation: [
      { from: "user", message: "Please send payment link for CityLights booking." },
      { from: "ai", message: "Here's the link: https://pay.example.com/xyz" },
      { from: "user", message: "Paid it. Thanks!" },
      { from: "ai", message: "Confirmed. Enjoy your stay from July 5 to 9!" }
    ]
  }
];

export default customers;
