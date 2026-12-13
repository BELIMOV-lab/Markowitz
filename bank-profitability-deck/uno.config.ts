import { defineConfig } from 'unocss'

// Slidev ships presetAttributify, which would turn SVG presentation attributes
// such as font-size="20" into utilities (font-size: 5rem). Block those.
export default defineConfig({
  blocklist: [/^(font-size|font-weight|stroke-width|stroke-dasharray|stroke-linecap|stroke-linejoin|stroke|fill|fill-opacity|opacity|text-anchor|width|height|x|y|r|cx|cy)[-:~=]/],
})
