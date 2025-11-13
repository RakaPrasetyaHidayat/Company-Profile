import React from "react";
import Image from "next/image";

export default function Navbar() {
  return(
    <nav>
      <Image
        src="/assets/image/logo.png"
        alt="Danantara Logo"
        width={150}
        height={50}
      />
    </nav>
  ) 
}