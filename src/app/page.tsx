import Image from "next/image";

export default function Home() {
  return (
    <div className="flex justify-center items-start min-h-screen">
     
      <main>
        <Image
        className="HERO-BG"
          src="/assets/image/background.png"
          alt="Danantara Logo"
          width={900}
          height={529}
          style={{ objectPosition: "center top" }}
        />
<h1 className="text-6xl font-sans font-bold text-center">
  Company Profile
</h1>        
      </main>
    </div>
  );

}