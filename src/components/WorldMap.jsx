import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import topology from '../assets/world-110m.json';

const baseStyle = {
  fill: '#3a4358',
  stroke: '#222838',
  strokeWidth: 0.4,
  outline: 'none',
  transition: 'fill 200ms ease',
};

const hoverStyle = {
  ...baseStyle,
  fill: '#ffffff',
};

export default function WorldMap() {
  return (
    <ComposableMap
      projectionConfig={{ scale: 145 }}
      width={900}
      height={450}
      style={{ width: '100%', height: 'auto' }}
    >
      <Geographies geography={topology}>
        {({ geographies }) =>
          geographies.map((geo) => (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              style={{
                default: baseStyle,
                hover: hoverStyle,
                pressed: hoverStyle,
              }}
            />
          ))
        }
      </Geographies>
    </ComposableMap>
  );
}
