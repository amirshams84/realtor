# Zillow Scraper

This script scrapes sold properties from the Haider Abbas Zillow profile.

## Usage

Run the scraper with:

```bash
npm run scrape-zillow
```

Or directly:

```bash
node scripts/scrape-zillow.js
```

### Debug Mode

To run in non-headless mode (see the browser window):

```bash
HEADLESS=false npm run scrape-zillow
```

This is useful for debugging if the script isn't working correctly.

## Output

The script saves results in the `results/` folder:

- `sold-properties.json` - JSON format with all property data
- `sold-properties-readable.txt` - Human-readable text format

## Data Extracted

For each sold property, the script extracts:
- **First image** - URL of the property image
- **Price** - Sale price
- **Address** - Property address
- **Bedrooms** - Number of bedrooms
- **Square Footage** - Property size
- **Link** - Direct link to the property on Zillow

## Notes

- The script uses Puppeteer to handle JavaScript-rendered content
- It may take 10-30 seconds to complete
- Results are saved with a timestamp
- Duplicate properties are automatically removed

