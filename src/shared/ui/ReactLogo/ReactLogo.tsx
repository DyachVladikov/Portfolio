import "./ReactLogo.scss";

const ReactLogo = () => {
  return (
    <span className="react-logo" aria-hidden="true">
      <svg className="react-logo__svg" viewBox="-50 -50 100 100" fill="none">
        <circle className="react-logo__nucleus" r="7.5" />
        <g className="react-logo__orbits">
          <g>
            <ellipse className="react-logo__orbit" rx="44" ry="16.5" />
            <circle className="react-logo__electron" cx="44" cy="0" r="4.5" />
          </g>
          <g transform="rotate(60)">
            <ellipse className="react-logo__orbit" rx="44" ry="16.5" />
            <circle className="react-logo__electron" cx="44" cy="0" r="4.5" />
          </g>
          <g transform="rotate(120)">
            <ellipse className="react-logo__orbit" rx="44" ry="16.5" />
            <circle className="react-logo__electron" cx="44" cy="0" r="4.5" />
          </g>
        </g>
      </svg>
    </span>
  );
};

export default ReactLogo;
