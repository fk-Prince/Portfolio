export const imageUrl = (name) => `${import.meta.env.BASE_URL}images/${name}.webp`

export const imageSet = (name) => `${imageUrl(`${name}-small`)} 820w, ${imageUrl(name)} 1600w`

export const stageSizes = '(max-width: 900px) 94vw, 740px'
