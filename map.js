document.addEventListener('DOMContentLoaded', () => {
    const mapEl = document.getElementById('travel-map');
    if (!mapEl) return;

    const map = L.map('travel-map', {
        center: [10, 10],
        zoom: 2,
        scrollWheelZoom: true,
        zoomControl: true,
        minZoom: 2,
        maxBoundsViscosity: 1.0,
        maxBounds: [[-85, -180], [85, 180]]
    });

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
        maxZoom: 16
    }).addTo(map);

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
        attribution: '',
        maxZoom: 16,
        pane: 'overlayPane'
    }).addTo(map);

    const pinIcon = L.divIcon({
        className: 'map-pin',
        html: '<div style="width:10px;height:10px;background:#2563eb;border-radius:50%;border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.3);"></div>',
        iconSize: [14, 14],
        iconAnchor: [7, 7]
    });

    const places = [
        { name: "Hyderabad, India", lat: 17.385, lng: 78.487 },
        { name: "Chennai, India", lat: 13.083, lng: 80.271 },
        { name: "Tirupathi, India", lat: 13.629, lng: 79.419 },
        { name: "Vijayawada, India", lat: 16.506, lng: 80.648 },
        { name: "Bangalore, India", lat: 12.972, lng: 77.595 },
        { name: "Nellore, India", lat: 14.443, lng: 79.987 },
        { name: "Tokyo, Japan", lat: 35.676, lng: 139.650 },
        { name: "Osaka, Japan", lat: 34.694, lng: 135.502 },
        { name: "Nara, Japan", lat: 34.685, lng: 135.805 },
        { name: "Kyoto, Japan", lat: 35.012, lng: 135.768 },
        { name: "Seoul, South Korea", lat: 37.567, lng: 126.978 },
        { name: "Dubai, UAE", lat: 25.205, lng: 55.271 },
        { name: "Nice, France", lat: 43.710, lng: 7.262 },
        { name: "Monaco", lat: 43.738, lng: 7.425 },
        { name: "Cannes, France", lat: 43.553, lng: 7.017 },
        { name: "Eze, France", lat: 43.728, lng: 7.361 },
        { name: "Saint-Tropez, France", lat: 43.273, lng: 6.641 },
        { name: "Marseille, France", lat: 43.297, lng: 5.370 },
        { name: "Menton, France", lat: 43.775, lng: 7.497 },
        { name: "Paris, France", lat: 48.857, lng: 2.352 },
        { name: "London, UK", lat: 51.507, lng: -0.128 },
        { name: "Rome, Italy", lat: 41.903, lng: 12.496 },
        { name: "Venice, Italy", lat: 45.441, lng: 12.316 },
        { name: "Lake Como, Italy", lat: 45.995, lng: 9.257 },
        { name: "Florence, Italy", lat: 43.770, lng: 11.256 },
        { name: "Milan, Italy", lat: 45.464, lng: 9.190 },
        { name: "Pisa, Italy", lat: 43.723, lng: 10.402 },
        { name: "Budapest, Hungary", lat: 47.498, lng: 19.040 },
        { name: "Barcelona, Spain", lat: 41.387, lng: 2.169 },
        { name: "Granada, Spain", lat: 37.177, lng: -3.599 },
        { name: "Malaga, Spain", lat: 36.721, lng: -4.421 },
        { name: "Dublin, Ireland", lat: 53.350, lng: -6.260 },
        { name: "Amsterdam, Netherlands", lat: 52.368, lng: 4.904 },
        { name: "Jamaica", lat: 18.110, lng: -77.298 },
        { name: "Cancun, Mexico", lat: 21.162, lng: -86.852 },
        { name: "Cabo, Mexico", lat: 22.891, lng: -109.917 },
        { name: "Haiti", lat: 18.971, lng: -72.285 },
        { name: "Cozumel, Mexico", lat: 20.432, lng: -86.920 },
        { name: "Victoria, BC", lat: 48.428, lng: -123.366 },
        { name: "Key West, Florida", lat: 24.555, lng: -81.780 },
        { name: "Florida", lat: 28.538, lng: -81.379 },
        { name: "Alaska", lat: 61.217, lng: -149.863 },
        { name: "Washington", lat: 47.751, lng: -120.740 },
        { name: "California", lat: 36.778, lng: -119.418 },
        { name: "Colorado", lat: 39.550, lng: -105.782 },
        { name: "Nevada", lat: 36.169, lng: -115.140 },
        { name: "Arizona", lat: 33.449, lng: -112.074 },
        { name: "Texas", lat: 30.267, lng: -97.743 },
        { name: "Oklahoma", lat: 35.473, lng: -97.517 },
        { name: "Nebraska", lat: 40.813, lng: -96.707 },
        { name: "South Dakota", lat: 43.970, lng: -99.902 },
        { name: "North Dakota", lat: 46.879, lng: -100.779 },
        { name: "Minnesota", lat: 44.978, lng: -93.265 },
        { name: "Iowa", lat: 41.878, lng: -93.098 },
        { name: "Missouri", lat: 38.627, lng: -90.199 },
        { name: "Tennessee", lat: 36.163, lng: -86.781 },
        { name: "Illinois", lat: 41.878, lng: -87.630 },
        { name: "Wisconsin", lat: 43.075, lng: -89.384 },
        { name: "Michigan", lat: 42.332, lng: -83.046 },
        { name: "Georgia", lat: 33.749, lng: -84.388 },
        { name: "Pennsylvania", lat: 40.441, lng: -79.996 },
        { name: "Maryland", lat: 39.290, lng: -76.612 },
        { name: "New Jersey", lat: 40.058, lng: -74.406 },
        { name: "New York", lat: 40.713, lng: -74.006 }
    ];

    places.forEach(place => {
        const marker = L.marker([place.lat, place.lng], { icon: pinIcon }).addTo(map);
        marker.bindTooltip(place.name, {
            permanent: false,
            direction: 'top',
            offset: [0, -8],
            className: 'map-tooltip'
        });
    });

    setTimeout(() => map.invalidateSize(), 100);

    const mapObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                map.invalidateSize();
                mapObserver.disconnect();
            }
        });
    }, { threshold: 0.1 });
    mapObserver.observe(mapEl);
});
