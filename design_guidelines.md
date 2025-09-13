# House DNA Platform Design Guidelines

## Design Approach
**Reference-Based Approach** - Drawing inspiration from modern data analytics platforms like Notion, Linear, and real estate platforms like Zillow/Redfin. This utility-focused application prioritizes data clarity and professional credibility while maintaining visual appeal for property stakeholders.

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 220 85% 25% (deep professional blue)
- Secondary: 220 15% 95% (light neutral)
- Accent: 142 70% 45% (success green for positive insights)
- Background: 0 0% 100% (pure white)
- Text: 220 25% 15% (dark blue-gray)

**Dark Mode:**
- Primary: 220 85% 70% (lighter blue)
- Secondary: 220 15% 15% (dark surface)
- Accent: 142 60% 55% (muted success green)
- Background: 220 15% 8% (deep dark)
- Text: 220 15% 90% (light gray)

### Typography
- **Primary Font**: Inter (via Google Fonts CDN)
- **Data Font**: JetBrains Mono (for property codes, coordinates)
- **Hierarchy**: text-4xl/3xl for headers, text-lg for body, text-sm for metadata

### Layout System
**Tailwind Spacing Units**: Consistent use of 4, 6, 8, 12, and 16 units
- Container padding: p-6 or p-8
- Section spacing: space-y-8 or space-y-12
- Component gaps: gap-4 or gap-6

### Component Library

**Navigation:**
- Clean horizontal navbar with logo, main sections, and user profile
- Sidebar navigation for dashboard sections with property icons

**Data Displays:**
- Property cards with image, key metrics, and risk indicators
- Data tables with sorting, filtering, and export capabilities
- Interactive maps with property markers and risk overlays
- Chart components for trends and analytics

**Forms:**
- Property search with filters for location, price, risk factors
- Upload forms for property documents and images
- Settings panels with toggle switches and input fields

**Key Features:**
- Risk assessment badges with color-coded severity
- Property comparison panels
- Timeline views for property history
- Alert notifications for risk changes

## Images
**Hero Section**: Large hero image showcasing aerial view of residential properties with data overlay graphics. Image should convey technology meeting real estate.

**Property Cards**: Placeholder images for individual properties - exterior shots, street views
**Dashboard Graphics**: Data visualization mockups, charts, and infographic elements
**Background Elements**: Subtle geometric patterns or property-related imagery for section backgrounds

## Special Considerations
- Emphasize data credibility through clean, professional presentation
- Use consistent iconography from Heroicons for property-related actions
- Implement responsive grid layouts for property listings
- Ensure high contrast for data readability in both themes
- Minimal animations - focus on smooth transitions for data loading states

The design should feel like a premium B2B analytics tool that property professionals would trust with critical investment decisions.