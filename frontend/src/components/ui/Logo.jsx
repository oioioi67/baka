export function Logo({ className = "w-8 h-8" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/O/svg"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.6">
        {/* Abstract Neural Nodes Backdrop */}
        <polyline points="20,40 30,20 50,25 65,15 80,30" />
        <polyline points="30,20 40,40 60,35 65,15" />
        <polyline points="20,40 25,60 40,55" />
        <polyline points="80,30 85,50 70,60" />
        <polyline points="50,25 50,45" />
        
        <circle cx="20" cy="40" r="2" fill="currentColor" />
        <circle cx="30" cy="20" r="2" fill="currentColor" />
        <circle cx="50" cy="25" r="2" fill="currentColor" />
        <circle cx="65" cy="15" r="2" fill="currentColor" />
        <circle cx="80" cy="30" r="2" fill="currentColor" />
        
        <circle cx="40" cy="40" r="2" fill="currentColor" />
        <circle cx="60" cy="35" r="2" fill="currentColor" />
        <circle cx="25" cy="60" r="2" fill="currentColor" />
        <circle cx="85" cy="50" r="2" fill="currentColor" />
        <circle cx="40" cy="55" r="2" fill="currentColor" />
        <circle cx="70" cy="60" r="2" fill="currentColor" />
        <circle cx="50" cy="45" r="2" fill="currentColor" />
      </g>
      
      {/* Bold Stylized 'M' over the top */}
      <path
        d="M25 80 V 45 L 50 65 L 75 45 V 80"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner decorative stroke styling (optional for texture) */}
      <path
        d="M25 80 V 45 L 50 65 L 75 45 V 80"
        stroke="#F2EFE8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
