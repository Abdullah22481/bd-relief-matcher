export interface ParsedSms {
  type: 'need' | 'offer';
  category: string;
  lat: number;
  lng: number;
  title: string;
  area_name: string;
  senderPhone: string;
}

export function parseIncomingSms(rawText: string, senderPhone: string): ParsedSms {
  // Normalize phone
  let normalizedPhone = senderPhone.trim();
  if (normalizedPhone.startsWith('01')) {
    normalizedPhone = '+88' + normalizedPhone;
  }

  const parts = rawText.trim().split(/\s+/);
  const command = parts[0].toUpperCase();

  // Basic categorization mapping
  const categoryMap: Record<string, string> = {
    'WATER': 'water',
    'FOOD': 'food',
    'MEDICINE': 'medicine',
    'MED': 'medicine',
    'POWER': 'power',
    'POWER_BANK': 'power',
    'BOAT': 'boat',
    'SHELTER': 'shelter'
  };

  if (command === 'SOS' || command === 'NEED') {
    // Attempt standard format: <NEED|OFFER|SOS> <CATEGORY> <LAT> <LNG> <MESSAGE/AREA>
    if (parts.length >= 5 && !isNaN(parseFloat(parts[2])) && !isNaN(parseFloat(parts[3]))) {
      const categoryRaw = parts[1].toUpperCase();
      const lat = parseFloat(parts[2]);
      const lng = parseFloat(parts[3]);
      const message = parts.slice(4).join(' ');

      // Validate bounds (Bangladesh roughly)
      const validLat = lat >= 20.0 && lat <= 27.0;
      const validLng = lng >= 88.0 && lng <= 93.0;

      if (validLat && validLng) {
        return {
          type: 'need',
          category: categoryMap[categoryRaw] || 'water',
          lat,
          lng,
          title: message.substring(0, 50),
          area_name: message,
          senderPhone: normalizedPhone
        };
      }
    }

    // Fallback if parsing fails or not in standard format
    return {
      type: 'need',
      category: categoryMap[parts[1]?.toUpperCase()] || 'water',
      lat: 23.8583,
      lng: 90.2667,
      title: rawText.substring(0, 50),
      area_name: 'Savar Center',
      senderPhone: normalizedPhone
    };
  } else if (command === 'OFFER') {
    // Attempt standard format for Offer
    if (parts.length >= 5 && !isNaN(parseFloat(parts[2])) && !isNaN(parseFloat(parts[3]))) {
      const categoryRaw = parts[1].toUpperCase();
      const lat = parseFloat(parts[2]);
      const lng = parseFloat(parts[3]);
      const message = parts.slice(4).join(' ');

      const validLat = lat >= 20.0 && lat <= 27.0;
      const validLng = lng >= 88.0 && lng <= 93.0;

      if (validLat && validLng) {
        return {
          type: 'offer',
          category: categoryMap[categoryRaw] || 'water',
          lat,
          lng,
          title: message.substring(0, 50),
          area_name: message,
          senderPhone: normalizedPhone
        };
      }
    }

    // Fallback for Offer
    return {
      type: 'offer',
      category: categoryMap[parts[1]?.toUpperCase()] || 'water',
      lat: 23.8583,
      lng: 90.2667,
      title: rawText.substring(0, 50),
      area_name: 'Savar Center',
      senderPhone: normalizedPhone
    };
  }

  // Default fallback
  return {
    type: 'need',
    category: 'water',
    lat: 23.8583,
    lng: 90.2667,
    title: rawText.substring(0, 50),
    area_name: 'Unknown Area',
    senderPhone: normalizedPhone
  };
}
