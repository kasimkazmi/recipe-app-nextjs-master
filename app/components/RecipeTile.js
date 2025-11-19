'use client'

import styles from './RecipeTile.module.css'

export default function RecipeTile({ recipe }) {
  if (!recipe?.recipe?.image?.match(/\.(jpeg|jpg|gif|png)$/)) {
    return null
  }

  const handleClick = () => {
    window.open(recipe.recipe.url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className={styles.recipeTile} onClick={handleClick}>
      <img 
        className={styles.recipeTileImg} 
        src={recipe.recipe.image} 
        alt={recipe.recipe.label}
        loading="lazy"
      />
      <p className={styles.recipeTileName}>
        {recipe.recipe.label}
      </p>
    </div>
  )
}

