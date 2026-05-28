import React from 'react';

export default function RSAdventBandungLogo({ className = "w-10 h-12" }) { 
  return ( 
    <svg
      viewBox="0 0 400 500"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    > 
      {/* Outer Border */} 
      <path
        d="M40 20 Q200 -10 360 20 L390 460 Q200 500 10 460 Z"
        fill="white"
        stroke="#006b43"
        strokeWidth="8"
      />

      {/* Text Top */}
      <text
        x="200"
        y="70"
        textAnchor="middle"
        fontSize="30"
        fontWeight="bold"
        fill="black"
        fontFamily="serif"
      >
        RUMAH SAKIT ADVENT
      </text>

      {/* Triangle */}
      <polygon
        points="200,100 95,320 305,320"
        fill="none"
        stroke="#008c5a"
        strokeWidth="8"
      />

      {/* Hands */}
      <path
        d="M90 300 C60 310, 55 350, 110 345 L165 330 C170 325, 165 310, 150 305 Z"
        fill="#008c5a"
        />

      <path
        d="M310 300 C340 310, 345 350, 290 345 L235 330 C230 325, 235 310, 250 305 Z"
        fill="#008c5a"
      />

      {/* Medical Symbol */}
      <g transform="translate(200 240)">
        {/* Wings */}
        <path
          d="M-90 -40 Q-120 -80, -40 -85 L0 -70 L0 -30 Z"
          fill="#f2d53c"
        />

        <path
          d="M90 -40 Q120 -80, 40 -85 L0 -70 L0 -30 Z"
          fill="#f2d53c"
        />

        {/* Staff */}
        <rect
          x="-5"
          y="-120"
          width="10"
          height="220"
          fill="#f2d53c"
          rx="5"
        />

        {/* Snake */}
        <path
          d="M0 -20 C-35 0, -35 40, 0 60 C35 80, 35 120, 0 140"
          fill="none"
          stroke="#f2d53c"
          strokeWidth="8"
        />

        <path
          d="M0 -20 C35 0, 35 40, 0 60 C-35 80, -35 120, 0 140"
          fill="none"
          stroke="#f2d53c"
          strokeWidth="8"
        />
      </g>

      {/* Bottom Text */}
      <text
        x="200"
        y="410"
        textAnchor="middle"
        fontSize="42"
        fontWeight="bold"
        fill="black"
        fontFamily="serif"
      >
        1950
      </text>

      <text
        x="200"
        y="460"
        textAnchor="middle"
        fontSize="38"
        fontWeight="bold"
        fill="black"
        fontFamily="serif"
      >
        BANDUNG
      </text>
    </svg>
  ); 
}