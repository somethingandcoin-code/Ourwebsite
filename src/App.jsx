import InfiniteGallery from "./components/InfiniteGallery.jsx";

const galleryImages = [
  { src: "/images/DSC07929.jpg" },
  { src: "/images/DSC07930.jpg" },
  { src: "/images/DSC07932.jpg" },
  { src: "/images/DSC07934.jpg" },
  { src: "/images/DSC07941.jpg" },
  { src: "/images/DSC07942.jpg" },
  { src: "/images/DSC07948.jpg" },
  { src: "/images/DSC07952.jpg" },
  { src: "/images/DSC07957.jpg" },
  { src: "/images/DSC07961.jpg" },
  { src: "/images/DSC07966.jpg" },
  { src: "/images/DSC07973.jpg" },
  { src: "/images/DSC07982.jpg" },
  { src: "/images/DSC07987.jpg" },
  { src: "/images/DSC07995.jpg" },
  { src: "/images/DSC07996.jpg" },
  { src: "/images/DSC08003.jpg" },
  { src: "/images/DSC08010.jpg" },
  { src: "/images/DSC08013.jpg" },
  { src: "/images/DSC08020.jpg" },
  { src: "/images/DSC08026.jpg" },
  { src: "/images/DSC08028.jpg" },
  { src: "/images/DSC08033.jpg" },
  { src: "/images/DSC08043.jpg" },
  { src: "/images/DSC08049.jpg" },
  { src: "/images/DSC08056.jpg" },
  { src: "/images/DSC08062.jpg" },
  { src: "/images/DSC08065.jpg" },
  { src: "/images/DSC08070.jpg" },
  { src: "/images/DSC08072.jpg" },
  { src: "/images/DSC08077.jpg" },
  { src: "/images/IMG_0814.PNG" },
  { src: "/images/IMG_1092.PNG" },
  { src: "/images/IMG_6456.jpg" },
  { src: "/images/IMG_6457.jpg" },
  { src: "/images/IMG_6461.JPG" },
  { src: "/images/IMG_6462.JPG" },
  { src: "/images/IMG_6463.JPG" },
  { src: "/images/IMG_6546.jpg" },
  { src: "/images/IMG_6550.jpg" },
  { src: "/images/IMG_6567.jpg" },
  { src: "/images/IMG_6568.jpg" },
  { src: "/images/IMG_7932.PNG" },
  { src: "/images/Untitled.PNG" },
];

export default function App() {
  return (
    <main className="min-h-screen h-full w-full relative">
      <InfiniteGallery
        images={galleryImages}
        speed={1.2}
        zSpacing={5}
        visibleCount={44}
        falloff={{ near: 4, far: 22 }}
        className="h-screen w-full overflow-hidden"
      />

      <div className="h-screen inset-0 pointer-events-none fixed flex flex-col items-center justify-center text-center px-3 mix-blend-exclusion text-white gap-3">
        <h1 className="font-serif text-5xl md:text-8xl tracking-tight italic">
          Something & Co
        </h1>
        <p className="font-mono uppercase text-xs tracking-widest opacity-70">
          For a Greener Tomorrow
        </p>
      </div>

      <div className="text-center fixed bottom-10 left-0 right-0 font-mono uppercase text-[11px] font-semibold text-white">
        <p>Use mouse wheel, arrow keys, or touch to navigate</p>
        <p className="opacity-60">Auto-play resumes after 3 seconds of inactivity</p>
      </div>
    </main>
  );
}
