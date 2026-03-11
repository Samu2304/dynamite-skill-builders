import logoImg from '../assets/Logo 4.jpeg';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
}

function Logo({ size = 'medium', showText = true }: LogoProps) {
  const dimensions = {
    small: { img: 40, titleSize: 'text-sm', subtitleSize: 'text-xs' },
    medium: { img: 56, titleSize: 'text-xl', subtitleSize: 'text-sm' },
    large: { img: 80, titleSize: 'text-3xl', subtitleSize: 'text-base' },
  };

  const { img, titleSize, subtitleSize } = dimensions[size];

  return (
    <div className="flex items-center gap-3">
      <img
        src={logoImg}
        alt="Dynamite Skill Builders Logo"
        width={img}
        height={img}
        className="object-contain"
      />
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`font-black tracking-widest uppercase text-[#1a2340] ${titleSize}`}>
            Dynamite
          </span>
          <span className={`font-semibold tracking-wider uppercase text-[#1a2340] ${subtitleSize}`}>
            Skill Builders
          </span>
        </div>
      )}
    </div>
  );
}

export default Logo;