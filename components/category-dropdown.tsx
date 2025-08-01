"use client"

import { Fragment } from "react"
import { Listbox, Transition } from "@headlessui/react"
import { ChevronDown, Check } from "lucide-react"

interface Category {
  value: string
  label: string
}

interface CategoryDropdownProps {
  categories: Category[]
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

export function CategoryDropdown({ categories, selectedCategory, onCategoryChange }: CategoryDropdownProps) {
  const selectedCategoryLabel = categories.find((cat) => cat.value === selectedCategory)?.label || "All Categories"

  return (
    <div className="relative">
      <Listbox value={selectedCategory} onChange={onCategoryChange}>
        {({ open }) => (
          <>
            <Listbox.Button className="relative w-full min-w-[160px] cursor-pointer rounded-lg bg-white dark:bg-gray-800 py-2 pl-3 pr-10 text-left shadow-sm ring-1 ring-gray-300 dark:ring-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm">
              <span className="block truncate text-gray-900 dark:text-white">{selectedCategoryLabel}</span>
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronDown
                  className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </span>
            </Listbox.Button>
            <Transition
              as={Fragment}
              leave="transition ease-in duration-100"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white dark:bg-gray-800 py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                {categories.map((category, index) => (
                  <Listbox.Option
                    key={category.value}
                    className={({ active }) =>
                      `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                        active
                          ? "bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100"
                          : "text-gray-900 dark:text-gray-100"
                      }`
                    }
                    value={category.value}
                  >
                    {({ selected }) => (
                      <div
                        style={{
                          opacity: 1,
                          transform: "translateX(0px)",
                          transition: `all 0.2s ease ${index * 0.05}s`,
                        }}
                      >
                        <span className={`block truncate ${selected ? "font-medium" : "font-normal"}`}>
                          {category.label}
                        </span>
                        {selected ? (
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-blue-600 dark:text-blue-400">
                            <Check className="h-5 w-5" aria-hidden="true" />
                          </span>
                        ) : null}
                      </div>
                    )}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </Transition>
          </>
        )}
      </Listbox>
    </div>
  )
}
