import { useState } from 'react'

function ProductImage({ product, color, className, alt, loading }) {
  const colorOption = product.colors?.find((option) => option.name === color)
  const colorImage = color ? colorOption?.image : product.image
  const [failedImages, setFailedImages] = useState([])
  const colorImageUnavailable = Boolean(color && (!colorImage || failedImages.includes(colorImage)))
  const image = colorImageUnavailable ? product.image : colorImage
  const imageUnavailable = !image || failedImages.includes(image)

  return (
    <span className={`relative isolate block overflow-hidden ${className}`}>
      {imageUnavailable ? (
        <span className="grid h-full w-full place-items-center bg-[#ebeae5] p-4 text-center text-xs text-[#77796f]" role="status">
          Photo unavailable for {product.name}: {image || colorImage}
        </span>
      ) : (
        <>
          <img
            className="h-full w-full object-cover"
            src={image}
            alt={alt || (
              colorImageUnavailable
                ? `${product.name} product photo; ${color} variant photo unavailable`
                : `${product.name}${color ? ` in ${color}` : ' base product photo'}`
            )}
            loading={loading}
            onError={() => setFailedImages((failed) => (
              failed.includes(image) ? failed : [...failed, image]
            ))}
          />
          {colorImageUnavailable && (
            <span className="absolute inset-x-0 bottom-0 bg-white/95 px-3 py-2 text-center text-[11px] leading-4 text-[#62635c]" role="status" aria-live="polite">
              {color} variant photo unavailable · showing the original product photo
            </span>
          )}
        </>
      )}
    </span>
  )
}

export default ProductImage
