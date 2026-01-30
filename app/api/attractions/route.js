import { NextResponse } from 'next/server';

const API_KEY = process.env.GEOAPIFY_API_KEY;

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get('city');
    const country = searchParams.get('country');
    const zipcode = searchParams.get('zipcode');

    if (!city) {
        return NextResponse.json({ error: 'City is required' }, { status: 400 });
    }

    if (!API_KEY) {
        return NextResponse.json({ error: 'Server configuration error: Missing API Key' }, { status: 500 });
    }

    try {
        // Step 1: Geocode the location
        // Construct address string. Prioritize zipcode if provided for accuracy, but city/country is mandatory per prompt design.
        // Actually prompt said optional zipcode.
        let textQuery = `${city}`;
        if (zipcode) textQuery += `, ${zipcode}`;
        if (country) textQuery += `, ${country}`;

        const geoResponse = await fetch(
            `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(textQuery)}&apiKey=${API_KEY}&limit=1`
        );
        const geoData = await geoResponse.json();

        if (!geoData.features || geoData.features.length === 0) {
            return NextResponse.json({ error: 'Location not found' }, { status: 404 });
        }

        const { lat, lon } = geoData.features[0].properties;

        // Step 2: Search for tourist attractions
        // categories: tourism.attraction, tourism.sights
        const placesResponse = await fetch(
            `https://api.geoapify.com/v2/places?categories=tourism.attraction&filter=circle:${lon},${lat},5000&bias=proximity:${lon},${lat}&limit=10&apiKey=${API_KEY}`
        );
        const placesData = await placesResponse.json();

        // Transform results
        const attractions = placesData.features.map(place => ({
            id: place.properties.place_id,
            name: place.properties.name || 'Unnamed Attraction',
            address: place.properties.formatted,
            category: place.properties.categories[0] || 'attraction',
            lat: place.properties.lat,
            lon: place.properties.lon,
            // Geoapify basic tier doesn't always have photos, but we can check
            // No direct photo URL in basic places response usually, keeping UI simple
        }));

        return NextResponse.json({
            location: { lat, lon, formatted: geoData.features[0].properties.formatted },
            attractions
        });

    } catch (error) {
        console.error('Attractions API Error:', error);
        return NextResponse.json({ error: 'Failed to fetch attractions' }, { status: 500 });
    }
}
