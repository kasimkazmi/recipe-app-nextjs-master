'use client'

import { useState } from "react"
import axios from "axios"
import RecipeTile from "./components/RecipeTile"
import styles from "./page.module.css"

export default function Home() {
  const [query, setQuery] = useState("")
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const getRecipeInfo = async () => {
    if (!query.trim()) {
      setError("Please enter an ingredient")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const YOUR_APP_ID = process.env.NEXT_PUBLIC_EDAMAM_APP_ID
      const YOUR_APP_KEY = process.env.NEXT_PUBLIC_EDAMAM_APP_KEY

      if (!YOUR_APP_ID || !YOUR_APP_KEY) {
        throw new Error("API credentials not configured")
      }

      const url = `https://api.edamam.com/search?q=${query}&app_id=${YOUR_APP_ID}&app_key=${YOUR_APP_KEY}`
      const result = await axios.get(url)
      setRecipes(result.data.hits || [])
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to fetch recipes")
      setRecipes([])
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    getRecipeInfo()
  }

  return (
    <div className={styles.app}>
      <h1 className={styles.title} onClick={getRecipeInfo}>
        Food Recipe Plaza 🍔
      </h1>
      <form className={styles.searchForm} onSubmit={onSubmit}>
        <input
          className={styles.input}
          type="text"
          placeholder="Enter ingredient"
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={loading}
        />
        <input 
          className={styles.submit} 
          type="submit" 
          value={loading ? "Searching..." : "Search"}
          disabled={loading}
        />
      </form>

      {error && <div className={styles.error}>{error}</div>}

      {loading && <div className={styles.loading}>Loading recipes...</div>}

      <div className={styles.recipes}>
        {recipes.length > 0 &&
          recipes.map((recipe, index) => (
            <RecipeTile key={recipe.recipe.uri || index} recipe={recipe} />
          ))}
      </div>
    </div>
  )
}

