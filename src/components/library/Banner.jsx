

export default function Banner({variant, header, message}) {

    let icon;
    let color;

    if(variant === "success"){
        icon = <svg 
  xmlns="http://www.w3.org/2000/svg" 
  width="20" 
  height="20" 
  viewBox="0 0 48 48"
>
  <circle cx="24" cy="24" r="22" fill="#4CAF50"/>
  
  <path 
    fill="none" 
    stroke="#FFFFFF" 
    stroke-width="4" 
    stroke-linecap="round" 
    stroke-linejoin="round" 
    d="M14 24l8 8 16-16"
  />
</svg>

color = "green"
    } else if (variant === "attention"){
        icon = <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    width="20"
    height="20"
  >
    <path
      fill="#F4B400"
      d="M24,4C22.7,4,21.6,4.6,20.8,5.6L2,38C1,39.6,0.6,41.4,1.1,43.2C1.6,45,2.8,46.5,4.5,47.2L43.5,47.2C45.2,46.5,46.4,45,46.9,43.2C47.4,41.4,47,39.6,46,38L27.2,5.6C26.4,4.6,25.3,4,24,4z"
    />
    <g fill="#212121">
      <rect x="22" y="16" rx="2" ry="2" width="4" height="18" />
      <circle cx="24" cy="40" r="3" />
    </g>
  </svg>
        color ="yellow"
    } else if (variant === "error"){
icon = <svg 
  xmlns="http://www.w3.org/2000/svg" 
  width="20" 
  height="20" 
  viewBox="0 0 48 48"
>
  <circle cx="24" cy="24" r="22" fill="#F44336"/>
  
  <g stroke="#FFFFFF" stroke-width="4" stroke-linecap="round">
    <line x1="16" y1="16" x2="32" y2="32" />
    <line x1="32" y1="16" x2="16" y2="32" />
  </g>
</svg>

color = "red"
} else if (variant === "info"){
 icon = <svg 
  xmlns="http://www.w3.org/2000/svg" 
  width="20" 
  height="20" 
  viewBox="0 0 48 48"
>
  <circle cx="24" cy="24" r="22" fill="#2196F3"/>
  
  <g fill="#FFFFFF">
    <circle cx="24" cy="14" r="3"/>
    <rect x="21" y="20" rx="3" ry="3" width="6" height="18"/>
  </g>
</svg>
color = "blue"
}


  return (
    <div className={`flex gap-2 items-start banner my-2 ${color}`}>
    {icon}
    <div>
        <p className="font-bold mb-2">{header}</p>
        {message && <p className="">{message}</p>}
    </div> 
   </div>
  );
}