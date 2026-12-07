const fs = require('node:fs')
const path = require('node:path')
const { PNG } = require('pngjs')

const size = 512
const scale = 3
const navy = [16, 43, 58, 255]
const paper = [244, 247, 248, 255]
const orange = [255, 138, 36, 255]

function put(data, width, x, y, color) {
  if (x < 0 || y < 0 || x >= width || y >= width) return
  const offset = (y * width + x) * 4
  data[offset] = color[0]
  data[offset + 1] = color[1]
  data[offset + 2] = color[2]
  data[offset + 3] = color[3]
}

function roundedRect(data, width, x, y, w, h, radius, color) {
  const x0 = Math.max(0, Math.floor(x * scale))
  const y0 = Math.max(0, Math.floor(y * scale))
  const x1 = Math.min(width, Math.ceil((x + w) * scale))
  const y1 = Math.min(width, Math.ceil((y + h) * scale))
  for (let py = y0; py < y1; py++) for (let px = x0; px < x1; px++) {
    const cx = px / scale + 0.5 / scale
    const cy = py / scale + 0.5 / scale
    const qx = Math.max(x + radius, Math.min(cx, x + w - radius))
    const qy = Math.max(y + radius, Math.min(cy, y + h - radius))
    if ((cx - qx) ** 2 + (cy - qy) ** 2 <= radius ** 2) put(data, width, px, py, color)
  }
}

function line(data, width, start, end, thickness, color) {
  const [x1, y1] = start
  const [x2, y2] = end
  const radius = thickness / 2
  const minX = Math.max(0, Math.floor((Math.min(x1, x2) - radius) * scale))
  const maxX = Math.min(width, Math.ceil((Math.max(x1, x2) + radius) * scale))
  const minY = Math.max(0, Math.floor((Math.min(y1, y2) - radius) * scale))
  const maxY = Math.min(width, Math.ceil((Math.max(y1, y2) + radius) * scale))
  const dx = x2 - x1
  const dy = y2 - y1
  const length2 = dx * dx + dy * dy
  for (let py = minY; py < maxY; py++) for (let px = minX; px < maxX; px++) {
    const x = px / scale + 0.5 / scale
    const y = py / scale + 0.5 / scale
    const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / length2))
    if ((x - x1 - t * dx) ** 2 + (y - y1 - t * dy) ** 2 <= radius * radius) put(data, width, px, py, color)
  }
}

function cubic(p0, p1, p2, p3, steps = 24) {
  const points = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, u = 1 - t
    points.push([
      u ** 3 * p0[0] + 3 * u ** 2 * t * p1[0] + 3 * u * t ** 2 * p2[0] + t ** 3 * p3[0],
      u ** 3 * p0[1] + 3 * u ** 2 * t * p1[1] + 3 * u * t ** 2 * p2[1] + t ** 3 * p3[1],
    ])
  }
  return points
}

function polyline(data, width, points, thickness, color) {
  for (let i = 1; i < points.length; i++) line(data, width, points[i - 1], points[i], thickness, color)
}

function drawSymbol(data, width, foreground = false, monochrome = false, light = false) {
  if (!foreground) roundedRect(data, width, 0, 0, size, size, 116, navy)
  const frame = monochrome ? paper : light ? navy : paper
  const accent = monochrome ? paper : orange
  const upper = cubic([247, 146], [191, 146], [156, 181], [156, 238])
  const lower = cubic([156, 274], [156, 331], [191, 366], [247, 366])
  polyline(data, width, [[348, 146], ...upper, [156, 274], ...lower.slice(1), [348, 366]], 38, frame)
  line(data, width, [282, 213], [346, 213], 16, accent)
  line(data, width, [282, 256], [324, 256], 16, accent)
  line(data, width, [282, 299], [346, 299], 16, accent)
}

function render(sizeOut, foreground = false, monochrome = false, light = false) {
  const width = size * scale
  const high = Buffer.alloc(width * width * 4)
  drawSymbol(high, width, foreground, monochrome, light)
  const factor = (size * scale) / sizeOut
  const pixels = Buffer.alloc(sizeOut * sizeOut * 4)
  for (let y = 0; y < sizeOut; y++) for (let x = 0; x < sizeOut; x++) {
    let red = 0, green = 0, blue = 0, alpha = 0
    for (let oy = 0; oy < factor; oy++) for (let ox = 0; ox < factor; ox++) {
      const source = (((y * factor + oy) * width) + x * factor + ox) * 4
      red += high[source]; green += high[source + 1]; blue += high[source + 2]; alpha += high[source + 3]
    }
    const count = factor * factor
    const target = (y * sizeOut + x) * 4
    pixels[target] = Math.round(red / count)
    pixels[target + 1] = Math.round(green / count)
    pixels[target + 2] = Math.round(blue / count)
    pixels[target + 3] = Math.round(alpha / count)
  }
  return PNG.sync.write({ width: sizeOut, height: sizeOut, data: pixels, colorType: 6 })
}

const output = path.join(__dirname, '..', 'assets')
fs.writeFileSync(path.join(output, 'icon.png'), render(512))
fs.writeFileSync(path.join(output, 'favicon.png'), render(64))
fs.writeFileSync(path.join(output, 'android-icon-foreground.png'), render(512, true))
fs.writeFileSync(path.join(output, 'android-icon-monochrome.png'), render(512, true, true))
fs.writeFileSync(path.join(output, 'splash-icon.png'), render(512, true))
const lightMark = Buffer.from(render(512, true, false, true))
fs.writeFileSync(path.join(output, 'brand-mark-light.png'), lightMark)
