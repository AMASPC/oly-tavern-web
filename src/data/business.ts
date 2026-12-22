export const businessInfo = {
  name: "The Town Tavern",
  legacyMisspelling: "The Towne Tavern",
  tagline: "Olympia's Neighborhood Living Room",
  category: "21+ Neighborhood Dive Bar & Tavern",
  phoneDisplay: "(360) 786-6812",
  phoneE164: "+1-360-786-6812",
  phoneHref: "tel:+13607866812",
  streetAddress: "2020 Pacific Ave SE",
  city: "Olympia",
  state: "WA",
  postalCode: "98506",
  fullAddress: "2020 Pacific Ave SE, Olympia, WA 98506",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Town+Tavern+2020+Pacific+Ave+SE+Olympia+WA+98506",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=2020+Pacific+Ave+SE+Olympia+WA+98506",
  hoursDisplay: "10:00 AM – 2:00 AM Daily",
  openDays: "Open 365 Days a Year",
  pullTabsHappyHour: "10:00 AM – 3:00 PM Daily",
  drinkHappyHour: "3:00 PM – 7:00 PM Daily",
  wifiNetwork: "TownGuest",
  wifiPass: "town1234",
  lastVerified: "December 2026",
};

export const tavernJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BarOrPub",
      "@id": "https://olytavern.com/#tavern",
      "name": "The Town Tavern",
      "alternateName": ["Town Tavern Olympia", "Oly Tavern"],
      "description":
        "21+ neighborhood tavern at 2020 Pacific Ave SE in Olympia, WA. Open 10:00 AM to 2:00 AM daily with Pull Tabs Happy Hour (10am-3pm), Drink Happy Hour (3pm-7pm), Wednesday Bar Bingo at 6:30 PM, Free Pool Sundays, one dart board, covered outdoor smoking area, Bar Bites & Baskets, full bar, Golden Tee Golf, and pull tabs.",
      "url": "https://olytavern.com",
      "image": "https://olytavern.com/og-card.png",
      "telephone": "+1-360-786-6812",
      "priceRange": "$",
      "servesCuisine": ["American Bar Food", "Bar Bites & Baskets"],
      "hasMenu": "https://olytavern.com/#menu",
      "acceptsReservations": false,
      "currenciesAccepted": "USD",
      "paymentAccepted": "Cash, Credit Card, Debit Card",
      "publicAccess": true,
      "smokingAllowed": false,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "2020 Pacific Ave SE",
        "addressLocality": "Olympia",
        "addressRegion": "WA",
        "postalCode": "98506",
        "addressCountry": "US",
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 47.0423,
        "longitude": -122.8732,
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          "opens": "10:00",
          "closes": "02:00",
        },
      ],
      "amenityFeature": [
        { "@type": "LocationFeatureSpecification", "name": "Full Liquor Bar", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Pool Table (Free Pool Sundays)", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Wednesday Bar Bingo at 6:30 PM", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Pull Tabs & Punchboards", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Golden Tee Golf", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "One dart board", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Covered outdoor smoking area", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "AMI Play Jukebox", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Free Guest Wi-Fi", "value": true }
      ],
      "additionalProperty": [
        {
          "@type": "PropertyValue",
          "name": "Bar Bingo Night",
          "value": "Free to play every Wednesday starting at 6:30 PM Pacific time (21+)."
        },
        {
          "@type": "PropertyValue",
          "name": "Free Pool Sundays",
          "value": "One pool table, free Sunday from 10:00 AM until Monday 2:00 AM Pacific time (21+)."
        }
      ]
    },
  ]
};