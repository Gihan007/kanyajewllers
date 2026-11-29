import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// The supplier catalogue files in public/ hold more than the shop needs, including the supplier's own prices
// (originalPrice, and the price and SKU of every variant). Only the fields the shop uses go into the published site.
// KANYA's own pieces (kan-...) are defined in src/data/products.js, so their copies in the supplier catalogue are left out.
function stripVariant(variant) {
  const copy = { ...variant }
  delete copy.price
  delete copy.sku
  return copy
}

function trimSupplierCatalogue() {
  return {
    name: 'kanya-trim-supplier-catalogue',
    enforce: 'pre',
    transform(code, id) {
      const file = id.split('?')[0].replace(/\\/g, '/')
      if (file.endsWith('/public/qimati-catalog.json')) {
        const entries = JSON.parse(code)
          .filter((entry) => !String(entry.id).startsWith('kan-'))
          .map((entry) => {
            const copy = { ...entry }
            delete copy.originalPrice
            if (Array.isArray(copy.variants)) copy.variants = copy.variants.map(stripVariant)
            return copy
          })
        return { code: JSON.stringify(entries), map: null }
      }
      if (file.endsWith('/public/qimati-variants.json')) {
        const byProduct = JSON.parse(code)
        for (const value of Object.values(byProduct)) {
          if (Array.isArray(value?.variants)) value.variants = value.variants.map(stripVariant)
        }
        return { code: JSON.stringify(byProduct), map: null }
      }
      return null
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [trimSupplierCatalogue(), react(), tailwindcss()],
  server: {
    allowedHosts: [".trycloudflare.com"],
  },
  preview: {
    allowedHosts: [".trycloudflare.com"],
  },
})
