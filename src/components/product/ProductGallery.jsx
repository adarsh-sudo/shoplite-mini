import { useState } from "react"

function ProductGallery({ images = [], name }) {
  const [selected, setSelected] = useState(0)

  if (images.length === 0) return null

  return (
    <div>
      <img
        src={images[selected]}
        alt={`${name} - image ${selected + 1}`}
        className="w-full aspect-square object-contain p-4 bg-photo rounded-lg"
      />
      {images.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setSelected(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === selected ? "true" : undefined}
              className={`shrink-0 size-16 rounded-md bg-photo overflow-hidden border-2 transition-colors duration-120 ease-out ${
                i === selected ? "border-brand" : "border-transparent hover:border-line-strong"
              }`}
            >
              <img src={src} alt="" className="w-full h-full object-contain p-1" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductGallery
