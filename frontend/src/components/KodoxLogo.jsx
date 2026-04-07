/**
 * KodoxLogo — uses the actual KK logo image directly.
 * The logo is a combination of K + K with a halftone star in the center.
 * The star is part of the static design — not animated.
 */
import kodoxLogoImg from '../assets/kodox-logo.jpg';

const KodoxLogo = ({ size = 40, className = '', style = {} }) => {
  return (
    <img
      src={kodoxLogoImg}
      alt="Kodox Technologies"
      className={className}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        display: 'block',
        ...style,
      }}
    />
  );
};

export default KodoxLogo;
