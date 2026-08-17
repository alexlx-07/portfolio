import "./DeviceMockup.css";

const screenTypeByDevice = {
  laptop: "desktop",
  tablet: "tablet",
  phone: "mobile",
};

export default function DeviceMockup({ type, project }) {
  const screenType = screenTypeByDevice[type];
  const image = project.screens?.[screenType];

  const handleImageError = (event) => {
    event.currentTarget.style.display = "none";
  };

  return (
    <div className={`device device-${type}`}>
      <span className="device-detail" aria-hidden="true" />

      <div className="device-screen">
        <div className="screen-fallback">
          <strong>{project.name}</strong>
          <small>{screenType} experience</small>
        </div>

        {image && (
          <img
            src={image}
            alt={`${project.name} ${screenType} website preview`}
            loading="lazy"
            decoding="async"
            draggable="false"
            onError={handleImageError}
          />
        )}
      </div>

      {type === "laptop" && (
        <i className="laptop-base" aria-hidden="true" />
      )}
    </div>
  );
}