import { useEffect } from "react";

export default function FanKnockoutMls() {
    
  useEffect(()=>{
    document.title = 'Fan Knockout'
  },[])
    return (
      <iframe
        className="h-screen w-screen"
        src="/fan-knockout-mls.html"
        title="Bingo Cricket"
        width="100%"
        height="100%"
        style={{ border: "none", minHeight: "500px" }}
      />
    );
  }
  