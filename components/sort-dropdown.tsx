"use client"

import { Fragment } from "react"
import { Listbox, Transition } from "@headlessui/react"
import { ChevronDown, Check, ArrowUpDown } from "lucide-react"

const sortOptions = [
  { value: "name", label: "Name (A-Z)" },
  { value: "price-low", label: "Price (Low to High)" },
  { value: "price-high", label: "Price (High to Low)" },
  { value: "rating", label: "Rating (High to Low)" },
]

interface SortDropdownProps {
  sortBy: string
  onSortChange: (sort: string) => void
}

export function SortDropdown({ sortBy, onSortChange }: SortDropdownProps) {
  const selectedSortLabel = sortOptions.find((option) => option.value === sortBy)?.label || "Sort by"

  return (
    <div className="relative">
      <Listbox value={sortBy} onChange={onSortChange}>
        {({ open }) => (
          <>
            <Listbox.Button className="relative w-full min-w-[180px] cursor-pointer rounded-lg bg-white dark:bg-gray-800 py-2 pl-3 pr-10 text-left shadow-sm ring-1 ring-gray-300 dark:ring-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm">
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-gray-400" />
                <span className="block truncate text-gray-900 dark:text-white">{selectedSortLabel}</span>
              </div>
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
                {sortOptions.map((option, index) => (
                  <Listbox.Option
                    key={option.value}
                    className={({ active }) =>
                      `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                        active
                          ? "bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100"
                          : "text-gray-900 dark:text-gray-100"
                      }`
                    }
                    value={option.value}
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
                          {option.label}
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
