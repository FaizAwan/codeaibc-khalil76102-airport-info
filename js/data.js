// Demo data for Pakistan Airport Info (browser-only project)
const AIRPORTS = [
  { code: "KHI", name: "Jinnah International Airport", city: "Karachi", terminals: 2, runways: 2, transport: "Access road, taxi, ride-hailing", phone: "+92 21 99051" },
  { code: "LHE", name: "Allama Iqbal International Airport", city: "Lahore", terminals: 3, runways: 2, transport: "Access road, taxi, ride-hailing", phone: "+92 42 99240001" },
  { code: "ISB", name: "Islamabad International Airport", city: "Islamabad", terminals: 1, runways: 2, transport: "Motorway link, taxi, ride-hailing", phone: "+92 51 9271300" },
  { code: "PEW", name: "Bacha Khan International Airport", city: "Peshawar", terminals: 1, runways: 1, transport: "City road, taxi", phone: "+92 91 9210401" },
  { code: "MUX", name: "Multan International Airport", city: "Multan", terminals: 1, runways: 1, transport: "City road, taxi", phone: "+92 61 9220002" },
  { code: "UET", name: "Quetta International Airport", city: "Quetta", terminals: 1, runways: 1, transport: "City road, taxi", phone: "+92 81 9220201" },
  { code: "LYP", name: "Faisalabad International Airport", city: "Faisalabad", terminals: 1, runways: 1, transport: "City road, taxi", phone: "+92 41 9220111" },
  { code: "SIAL", name: "Sialkot International Airport", city: "Sialkot", terminals: 1, runways: 1, transport: "Sambrial road, taxi", phone: "+92 52 4265000" }
];

const FLIGHTS = [
  { time: "06:30", flight: "PK-301", from: "Karachi", to: "Islamabad", airline: "PIA", status: "Departed", mode: "departures", airport: "KHI" },
  { time: "07:15", flight: "PA-210", from: "Karachi", to: "Lahore", airline: "Airblue", status: "Boarding", mode: "departures", airport: "KHI" },
  { time: "08:00", flight: "PK-368", from: "Karachi", to: "Dubai", airline: "PIA", status: "On time", mode: "departures", airport: "KHI" },
  { time: "09:10", flight: "ER-523", from: "Karachi", to: "Multan", airline: "SereneAir", status: "Delayed", mode: "departures", airport: "KHI" },
  { time: "10:25", flight: "PK-452", from: "Lahore", to: "Karachi", airline: "PIA", status: "On time", mode: "departures", airport: "LHE" },
  { time: "11:40", flight: "NL-142", from: "Lahore", to: "Jeddah", airline: "AirSial", status: "On time", mode: "departures", airport: "LHE" },
  { time: "13:05", flight: "PK-611", from: "Islamabad", to: "Toronto", airline: "PIA", status: "On time", mode: "departures", airport: "ISB" },
  { time: "14:30", flight: "ER-711", from: "Islamabad", to: "Karachi", airline: "SereneAir", status: "Boarding", mode: "departures", airport: "ISB" },
  { time: "15:45", flight: "PK-285", from: "Peshawar", to: "Karachi", airline: "PIA", status: "Delayed", mode: "departures", airport: "PEW" },
  { time: "17:20", flight: "NL-233", from: "Sialkot", to: "Sharjah", airline: "AirSial", status: "On time", mode: "departures", airport: "SIAL" },
  { time: "06:50", flight: "PK-302", from: "Islamabad", to: "Karachi", airline: "PIA", status: "Landed", mode: "arrivals", airport: "KHI" },
  { time: "08:35", flight: "EK-600", from: "Dubai", to: "Karachi", airline: "Emirates", status: "Landed", mode: "arrivals", airport: "KHI" },
  { time: "09:55", flight: "PK-453", from: "Karachi", to: "Lahore", airline: "PIA", status: "On time", mode: "arrivals", airport: "LHE" },
  { time: "12:15", flight: "QR-610", from: "Doha", to: "Lahore", airline: "Qatar Airways", status: "Delayed", mode: "arrivals", airport: "LHE" },
  { time: "14:05", flight: "PK-612", from: "Toronto", to: "Islamabad", airline: "PIA", status: "On time", mode: "arrivals", airport: "ISB" },
  { time: "16:40", flight: "EK-615", from: "Dubai", to: "Islamabad", airline: "Emirates", status: "Landed", mode: "arrivals", airport: "ISB" },
  { time: "18:10", flight: "NL-234", from: "Sharjah", to: "Sialkot", airline: "AirSial", status: "On time", mode: "arrivals", airport: "SIAL" },
  { time: "19:30", flight: "ER-524", from: "Multan", to: "Karachi", airline: "SereneAir", status: "On time", mode: "arrivals", airport: "KHI" }
];