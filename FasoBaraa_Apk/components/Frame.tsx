interface CVFrameProps {
  children: React.ReactNode;
  zoom?: number;
}

export default function Frame({ children, zoom = 1
}: CVFrameProps) {
  return (
    <div className="flex flex-col items-center w-full py-4">
      {/* La Frame A4 simple */}
      <div
        className="flex w-full"
        style={{
          // Le scaling réduit l'espace visuel mais pas l'espace occupé dans le layout.
          // On ajuste la hauteur du parent pour que le reste de la page suive le CV.
          height: `${297 * zoom}mm`,
        }}
      >
        <section
          className="bg-white w-full h-full shadow-2xl relative rounded-sm "
          style={{
            transformOrigin: "top left",
            transform: `scale(${zoom})`,
          }}
        >
          {children}
        </section>
      </div>
    </div>
  );
}
