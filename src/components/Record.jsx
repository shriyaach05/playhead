export default function Record( { cover, playing } ) {
    return (
        <img src={cover}
            alt="Album cover"
            className="record"
            style={{ animationPlayState: playing? "running" : "paused" }}
        />
    );
}