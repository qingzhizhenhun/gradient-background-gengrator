# Gradient Background Generator

A powerful Next.js application for creating stunning SVG gradient backgrounds with real-time preview, interactive color wheel, and AI-powered color recommendations.

## Features

- **Real-time Preview**: See your gradient backgrounds update instantly as you modify colors
- **Interactive Color Wheel**: Select colors intuitively using a visual color wheel interface
- **Dual Selection Modes**:
  - **Free Selection Mode**: Manually choose and customize colors
  - **Recommended Mode**: AI-powered color harmony suggestions based on color theory
- **Color Harmony Algorithms**: Supports complementary, analogous, triadic, split-complementary, tetradic, and monochromatic color schemes
- **Preset Templates**: Choose from professionally designed color combinations
- **API Integration**: Generate gradients programmatically via REST API
- **SVG Export**: Download your creations as high-quality SVG files
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Color Selection Features

### Color Wheel Interface
The new color selection module features an interactive color wheel that allows you to:
- **Visual Color Picking**: Click or drag on the color wheel to select your base color
- **Hue and Saturation Control**: The wheel's position determines hue (angle) and saturation (distance from center)
- **Lightness Slider**: Adjust the brightness of your selected color with a dedicated slider

### Selection Modes

#### Free Selection Mode
- Manually select your base color using the color wheel
- Add or remove colors individually
- Full control over each color in your gradient
- Generate random color palettes

#### Recommended Mode (AI-Powered)
Select a base color and let the system recommend the best color combinations using:

| Harmony Type | Description | Best For |
|-------------|-------------|----------|
| **Complementary** | Colors opposite on the color wheel | High contrast, vibrant designs |
| **Analogous** | Colors adjacent on the color wheel | Harmonious, serene designs |
| **Triadic** | Three evenly spaced colors | Balanced, colorful designs |
| **Split-Complementary** | Base color + two adjacent to its complement | Strong visual contrast with less tension |
| **Tetradic** | Two complementary color pairs | Rich, complex designs |
| **Monochromatic** | Variations in lightness/saturation of one hue | Clean, elegant designs |

The system automatically recommends the best harmony type based on your selected color's properties (hue, saturation, and lightness).

## Getting Started

Read the documentation at https://opennext.js.org/cloudflare.

## Develop

Run the Next.js development server:

```bash
npm run dev
# or similar package manager command
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Testing

Run the test suite to verify color utility functions:

```bash
npm test
```

The test suite includes comprehensive tests for:
- Color format conversions (HEX ↔ RGB ↔ HSL)
- Color harmony generation algorithms
- Position-to-color calculations for the color wheel
- AI recommendation logic

## Preview

Preview the application locally on the Cloudflare runtime:

```bash
npm run preview
# or similar package manager command
```

## Deploy

Deploy the application to Cloudflare:

```bash
npm run deploy
# or similar package manager command
```

## Custom Domain

The deployed application is available at:

**gbg.nuclearrockstone.xyz**

Configure your DNS and Cloudflare settings accordingly (add the appropriate CNAME/A records and route the domain to your Cloudflare deployment).

## API Usage

Generate gradients programmatically using the REST API:

```
GET https://gbg.nuclearrockstone.xyz/api?colors=hex_FF0000&colors=hex_00FF00&width=800&height=600
```

### Parameters:
- `colors`: Hex colors with `hex_` prefix (e.g., `hex_FF0000` for red)
- `width`: Image width in pixels (100-2000)
- `height`: Image height in pixels (100-2000)

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── route.ts          # API endpoint for gradient generation
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main application page
├── components/
│   ├── ui/                   # UI components (Button, Input, Card)
│   ├── ColorWheel.tsx        # Interactive color wheel component
│   └── ColorSelector.tsx     # Main color selection interface
├── hooks/
│   └── useGradientGenerator.tsx  # Hook for gradient generation logic
└── lib/
    ├── services/
    │   └── gradientGenerator.ts  # SVG gradient generation service
    ├── __tests__/
    │   └── colorUtils.test.ts    # Unit tests for color utilities
    ├── colorUtils.ts         # Color conversion and harmony algorithms
    ├── constants.ts          # Color presets and constants
    └── utils.ts              # General utility functions
```

## Color Theory Implementation

The application implements established color theory principles:

### Color Spaces
- **HEX**: Web-standard hexadecimal color representation
- **RGB**: Red-Green-Blue additive color model
- **HSL**: Hue-Saturation-Lightness intuitive color model

### Harmony Algorithms
Based on the color wheel geometry (360° hue spectrum):
- Complementary: `hue + 180°`
- Analogous: `hue ± 30°`
- Triadic: `hue + 120°, hue + 240°`
- Split-Complementary: `hue + 150°, hue + 210°`
- Tetradic: `hue + 90°, hue + 180°, hue + 270°`

### Smart Recommendations
The recommendation engine considers:
- **Saturation**: Low saturation colors → Monochromatic scheme
- **Lightness**: Very dark/light colors → Analogous scheme
- **Hue position**: Different hue ranges trigger different harmonies for optimal visual appeal

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Color Theory References

- [Color Wheel Theory](https://en.wikipedia.org/wiki/Color_wheel)
- [Color Harmony](https://en.wikipedia.org/wiki/Harmony_(color))
- [HSL Color Space](https://en.wikipedia.org/wiki/HSL_and_HSV)
