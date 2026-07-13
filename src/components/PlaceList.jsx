import PlaceCard from "./PlaceCard";

function ShowPlaces({ places }) {
    return places.map((place) => (
        <PlaceCard
            key={place.placeId}
            placeName={place.placeName}
            state={place.state}
            visitedYear={place.visitedYear}
        />
    ));
}
export default ShowPlaces;
