"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ProductGrid } from "@/components/product-grid"
import { CategoryDropdown } from "@/components/category-dropdown"
import { SearchBar } from "@/components/search-bar"
import { SortDropdown } from "@/components/sort-dropdown"
import { DarkModeToggle } from "@/components/dark-mode-toggle"
import { useDebounce } from "@/hooks/use-debounce"
import { products } from "@/lib/data"

export default function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("name")
  const [isLoading, setIsLoading] = useState(false)

  const debouncedSearchQuery = useDebounce(searchQuery, 300)

  // Get unique categories
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map((product) => product.category))]
    return [{ value: "all", label: "All Categories" }, ...uniqueCategories.map((cat) => ({ value: cat, label: cat }))]
  }, [])

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((product) => product.category === selectedCategory)
    }

    // Filter by search query
    if (debouncedSearchQuery) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(debouncedSearchQuery.toLowerCase()),
      )
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "name":
          return a.name.localeCompare(b.name)
        case "rating":
          return b.rating - a.rating
        default:
          return 0
      }
    })

    return filtered
  }, [selectedCategory, debouncedSearchQuery, sortBy])

  // Simulate loading when filters change
  const handleFilterChange = (callback: () => void) => {
    setIsLoading(true)
    setTimeout(() => {
      callback()
      setIsLoading(false)
    }, 300)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Product Catalog</h1>
            <p className="text-gray-600 dark:text-gray-400">Discover our amazing collection of products</p>
          </div>
          <DarkModeToggle />
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <div className="flex-1">
            <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search products..." />
          </div>
          <div className="flex gap-4">
            <CategoryDropdown
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={(category) => handleFilterChange(() => setSelectedCategory(category))}
            />
            <SortDropdown sortBy={sortBy} onSortChange={(sort) => handleFilterChange(() => setSortBy(sort))} />
          </div>
        </motion.div>

        {/* Results count */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filteredProducts.length}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mb-6"
          >
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Product Grid */}
        <ProductGrid products={filteredProducts} isLoading={isLoading} />
      </div>
    </div>
  )
}
