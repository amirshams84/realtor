const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const ZILLOW_PROFILE_URL = 'https://www.zillow.com/profile/Realtor%20Haider%20Abbas';
const RESULTS_DIR = path.join(__dirname, '../results');
const OUTPUT_FILE = path.join(RESULTS_DIR, 'sold-properties.json');

// Ensure results directory exists
if (!fs.existsSync(RESULTS_DIR)) {
  fs.mkdirSync(RESULTS_DIR, { recursive: true });
}

// Helper function to wait/delay (replacement for deprecated waitForTimeout)
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function scrapeSoldProperties() {
  console.log('🚀 Starting Zillow profile scrape...');
  console.log(`📍 Profile URL: ${ZILLOW_PROFILE_URL}`);
  
  // Allow headless mode to be controlled via environment variable
  const headlessMode = process.env.HEADLESS !== 'false';
  
  const browser = await puppeteer.launch({
    headless: headlessMode,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-dev-shm-usage',
      '--disable-accelerated-2d-canvas',
      '--no-first-run',
      '--no-zygote',
      '--disable-gpu'
    ]
  });

  try {
    const page = await browser.newPage();
    
    // Set a realistic user agent and viewport
    await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    await page.setViewport({ width: 1920, height: 1080 });
    
    // Remove webdriver property
    await page.evaluateOnNewDocument(() => {
      Object.defineProperty(navigator, 'webdriver', {
        get: () => false,
      });
    });
    
    // Add Chrome property
    await page.evaluateOnNewDocument(() => {
      window.chrome = {
        runtime: {},
      };
    });
    
    console.log('📄 Loading profile page...');
    try {
      await page.goto(ZILLOW_PROFILE_URL, {
        waitUntil: 'domcontentloaded',
        timeout: 60000
      });
      console.log('✅ Page loaded successfully');
    } catch (error) {
      console.log('⚠️  Initial load timeout, trying alternative approach...');
      // Try with a simpler wait strategy
      await page.goto(ZILLOW_PROFILE_URL, {
        waitUntil: 'load',
        timeout: 60000
      });
    }

    // Wait for the sold properties section to load
    console.log('⏳ Waiting for content to load...');
    await delay(5000);
    
    // Check if page loaded correctly
    const pageTitle = await page.title();
    console.log(`📋 Page title: ${pageTitle}`);
    
    // Check current URL (in case of redirects)
    const currentUrl = page.url();
    console.log(`🔗 Current URL: ${currentUrl}`);
    
    // Take a screenshot for debugging
    const screenshotPath = path.join(RESULTS_DIR, 'zillow-page.png');
    await page.screenshot({ path: screenshotPath, fullPage: false });
    console.log(`📸 Screenshot saved to: ${screenshotPath}`);

    // Try to find and click "Sold" tab if it exists
    try {
      const soldTab = await page.$('button[data-testid="sold-tab"], a[href*="sold"], button:has-text("Sold")');
      if (soldTab) {
        console.log('🖱️  Clicking Sold tab...');
        await soldTab.click();
        await delay(2000);
      }
    } catch (e) {
      console.log('⚠️  Could not find Sold tab, continuing...');
    }

    // Scroll to load more properties if needed
    console.log('📜 Scrolling to load properties...');
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
    await delay(2000);

    // Extract sold properties
    console.log('🔍 Extracting sold properties data...');
    const properties = await page.evaluate(() => {
      const propertyCards = [];
      
      // Try multiple selectors for property cards
      const selectors = [
        '[data-testid="property-card"]',
        '.PropertyCardContainer',
        '.property-card',
        '[class*="PropertyCard"]',
        '[class*="property-card"]',
        'article',
        '.SearchResultItem'
      ];

      let cards = [];
      for (const selector of selectors) {
        cards = Array.from(document.querySelectorAll(selector));
        if (cards.length > 0) {
          console.log(`Found ${cards.length} cards with selector: ${selector}`);
          break;
        }
      }

      cards.forEach((card, index) => {
        try {
          // Extract image
          let image = '';
          const imgSelectors = [
            'img[data-testid="property-image"]',
            'img[src*="zillow"]',
            'img',
            'picture img',
            '[class*="Image"] img'
          ];
          
          for (const imgSelector of imgSelectors) {
            const img = card.querySelector(imgSelector);
            if (img && img.src) {
              image = img.src;
              break;
            }
          }

          // Extract price
          let price = '';
          const priceSelectors = [
            '[data-testid="property-price"]',
            '[class*="Price"]',
            '[class*="price"]',
            'span:contains("$")'
          ];
          
          for (const priceSelector of priceSelectors) {
            const priceEl = card.querySelector(priceSelector);
            if (priceEl) {
              price = priceEl.textContent.trim();
              if (price.includes('$')) break;
            }
          }
          
          // If no price found, search in all text
          if (!price) {
            const allText = card.textContent || '';
            const priceMatch = allText.match(/\$[\d,]+/);
            if (priceMatch) price = priceMatch[0];
          }

          // Extract address
          let address = '';
          const addressSelectors = [
            '[data-testid="property-address"]',
            '[class*="Address"]',
            '[class*="address"]',
            'address',
            'a[href*="/homedetails"]'
          ];
          
          for (const addrSelector of addressSelectors) {
            const addrEl = card.querySelector(addrSelector);
            if (addrEl) {
              address = addrEl.textContent.trim();
              if (address.length > 5) break;
            }
          }

          // Extract link
          let link = '';
          const linkEl = card.querySelector('a[href*="/homedetails"], a[href*="/profile"]');
          if (linkEl) {
            link = linkEl.href;
            if (!link.startsWith('http')) {
              link = 'https://www.zillow.com' + link;
            }
          }

          // Extract bedrooms and bathrooms from all text
          let bedrooms = '';
          let bathrooms = '';
          const allText = card.textContent || '';
          
          // Try to find bedrooms/bathrooms in text patterns
          // Look for patterns like "3bd 2ba" or "3 bed 2 bath"
          const bedBathMatch = allText.match(/(\d+)\s*(?:bd|bed|bedroom).*?(\d+)\s*(?:ba|bath|bathroom)/i);
          if (bedBathMatch) {
            bedrooms = bedBathMatch[1];
            bathrooms = bedBathMatch[2];
          } else {
            // Try separate matches
            const bedMatch = allText.match(/(\d+)\s*(?:bd|bed|bedroom)/i);
            if (bedMatch) bedrooms = bedMatch[1];
            
            const bathMatch = allText.match(/(\d+)\s*(?:ba|bath|bathroom)/i);
            if (bathMatch) bathrooms = bathMatch[1];
          }
          
          // Also try specific selectors
          if (!bedrooms) {
            const bedSelectors = [
              '[data-testid="property-beds"]',
              '[class*="Bed"]',
              '[class*="bed"]'
            ];
            
            for (const bedSelector of bedSelectors) {
              const bedEl = card.querySelector(bedSelector);
              if (bedEl) {
                const bedText = bedEl.textContent.trim();
                const bedMatch = bedText.match(/(\d+)/);
                if (bedMatch) {
                  bedrooms = bedMatch[1];
                  break;
                }
              }
            }
          }

          // Extract square footage
          let sqft = '';
          // Try in all text first
          const sqftMatch = allText.match(/([\d,]+)\s*(?:sqft|sq\s*ft|sq\.?\s*ft\.?)/i);
          if (sqftMatch) {
            sqft = sqftMatch[1].replace(/,/g, '');
          } else {
            // Try specific selectors
            const sqftSelectors = [
              '[data-testid="property-sqft"]',
              '[class*="Sqft"]',
              '[class*="sqft"]'
            ];
            
            for (const sqftSelector of sqftSelectors) {
              const sqftEl = card.querySelector(sqftSelector);
              if (sqftEl) {
                const sqftText = sqftEl.textContent.trim();
                const sqftMatch = sqftText.match(/([\d,]+)/);
                if (sqftMatch) {
                  sqft = sqftMatch[1].replace(/,/g, '');
                  break;
                }
              }
            }
          }

          // Only add if we have at least address or price
          if (address || price) {
            propertyCards.push({
              image: image || null,
              price: price || null,
              address: address || null,
              bedrooms: bedrooms || null,
              bathrooms: bathrooms || null,
              squareFootage: sqft || null,
              link: link || null
            });
          }
        } catch (error) {
          console.error(`Error processing card ${index}:`, error);
        }
      });

      return propertyCards;
    });

    // If the above didn't work, try a more aggressive approach
    if (properties.length === 0) {
      console.log('⚠️  First extraction method found no properties, trying alternative method...');
      
      const altProperties = await page.evaluate(() => {
        const results = [];
        const allLinks = Array.from(document.querySelectorAll('a[href*="/homedetails"]'));
        
        allLinks.forEach((link, index) => {
          try {
            const card = link.closest('article, div[class*="card"], div[class*="Card"]') || link.parentElement;
            if (!card) return;

            // Get image
            const img = card.querySelector('img');
            const image = img ? img.src : null;

            // Get all text
            const text = card.textContent || '';

            // Extract price
            const priceMatch = text.match(/\$[\d,]+/);
            const price = priceMatch ? priceMatch[0] : null;

            // Extract address (from link text or nearby)
            let address = link.textContent.trim();
            if (address.length < 5) {
              const addrEl = link.parentElement.querySelector('span, div');
              if (addrEl) address = addrEl.textContent.trim();
            }

            // Extract bedrooms and bathrooms
            const bedBathMatch = text.match(/(\d+)\s*(?:bd|bed|bedroom).*?(\d+)\s*(?:ba|bath|bathroom)/i);
            let bedrooms = null;
            let bathrooms = null;
            if (bedBathMatch) {
              bedrooms = bedBathMatch[1];
              bathrooms = bedBathMatch[2];
            } else {
              const bedMatch = text.match(/(\d+)\s*(?:bd|bed|bedroom)/i);
              if (bedMatch) bedrooms = bedMatch[1];
              
              const bathMatch = text.match(/(\d+)\s*(?:ba|bath|bathroom)/i);
              if (bathMatch) bathrooms = bathMatch[1];
            }

            // Extract sqft
            const sqftMatch = text.match(/([\d,]+)\s*(?:sqft|sq\s*ft|sq\.?\s*ft\.?)/i);
            const sqft = sqftMatch ? sqftMatch[1].replace(/,/g, '') : null;

            // Get full link
            let fullLink = link.href;
            if (!fullLink.startsWith('http')) {
              fullLink = 'https://www.zillow.com' + fullLink;
            }

            if (address || price) {
              results.push({
                image: image || null,
                price: price || null,
                address: address || null,
                bedrooms: bedrooms || null,
                bathrooms: bathrooms || null,
                squareFootage: sqft || null,
                link: fullLink || null
              });
            }
          } catch (e) {
            console.error(`Error processing link ${index}:`, e);
          }
        });

        return results;
      });

      properties.push(...altProperties);
    }

    // Parse the concatenated address field to extract all information
    const parsedProperties = properties.map(prop => {
      if (!prop.address) return prop;
      
      const addressText = prop.address;
      
      // Parse the concatenated string
      // Format: "1407 Willow Oak DrFrederick, MD, 21701Sold date:7/31/2025Closing price:$449,000Represented:Buyer"
      
      // Extract sold date
      const soldDateMatch = addressText.match(/Sold date:(\d+\/\d+\/\d+)/);
      const soldDate = soldDateMatch ? soldDateMatch[1] : null;
      
      // Extract closing price (this is the correct price)
      const closingPriceMatch = addressText.match(/Closing price:(\$[\d,]+)/);
      const closingPrice = closingPriceMatch ? closingPriceMatch[1] : null;
      
      // Extract represented
      const representedMatch = addressText.match(/Represented:(Buyer|Seller)/);
      const represented = representedMatch ? representedMatch[1] : null;
      
      // Extract address (everything before "Sold date:")
      let cleanAddress = addressText.split('Sold date:')[0].trim();
      
      // Fix missing space between street and city (e.g., "DrFrederick" -> "Dr, Frederick")
      // Look for pattern: word ending with letter, followed by capital letter (city name)
      cleanAddress = cleanAddress.replace(/([a-z])([A-Z])/g, '$1, $2');
      
      // Check if zip code and bedrooms are concatenated (e.g., "217043" -> zip "21704", bedrooms "3")
      // Look for pattern: 5-digit zip code followed by a single digit at the end
      const zipBedroomMatch = cleanAddress.match(/(\d{5})(\d)(?!\d)/);
      if (zipBedroomMatch) {
        const zipCode = zipBedroomMatch[1];
        const bedroomDigit = zipBedroomMatch[2];
        
        // Replace the concatenated zip+bedroom with just the zip code
        cleanAddress = cleanAddress.replace(/\d{6}(?!\d)/, zipCode);
        
        // If bedrooms is not already set, use the extracted digit
        if (!prop.bedrooms) {
          prop.bedrooms = bedroomDigit;
        }
      }
      
      // Also check if there's a zip code that's 6 digits (5 digit zip + 1 digit bedroom)
      // This handles cases where the zip might be at the end: "MD, 217043"
      const zipCodeMatch = cleanAddress.match(/(\d{5})(\d)(?:\s|$|,)/);
      if (zipCodeMatch && !prop.bedrooms) {
        const zipCode = zipCodeMatch[1];
        const bedroomDigit = zipCodeMatch[2];
        cleanAddress = cleanAddress.replace(/\d{6}(?:\s|$|,)/, zipCode + ' ');
        prop.bedrooms = bedroomDigit;
      }
      
      // Use closing price if found, otherwise use the original price
      const finalPrice = closingPrice || prop.price;
      
      // Fix bedrooms if it's concatenated with zip code
      let fixedBedrooms = prop.bedrooms;
      if (fixedBedrooms) {
        const zipBedMatch = String(fixedBedrooms).match(/^(\d{5})(\d)$/);
        if (zipBedMatch) {
          fixedBedrooms = zipBedMatch[2]; // Extract just the last digit
        }
      }
      
      return {
        ...prop,
        address: cleanAddress || prop.address,
        price: finalPrice,
        soldDate: soldDate,
        closingPrice: closingPrice,
        represented: represented,
        bedrooms: fixedBedrooms
      };
    });

    // Remove duplicates based on address
    const uniqueProperties = [];
    const seenAddresses = new Set();
    
    parsedProperties.forEach(prop => {
      const addressKey = (prop.address || prop.link || '').toLowerCase();
      if (addressKey && !seenAddresses.has(addressKey)) {
        seenAddresses.add(addressKey);
        uniqueProperties.push(prop);
      }
    });

    console.log(`✅ Found ${uniqueProperties.length} unique sold properties`);

    // Visit each property page to get detailed information
    console.log('\n🏠 Visiting individual property pages to get detailed info...');
    const detailedProperties = [];
    
    for (let i = 0; i < uniqueProperties.length; i++) {
      const prop = uniqueProperties[i];
      if (!prop.link) {
        detailedProperties.push(prop);
        continue;
      }
      
      console.log(`\n📄 [${i + 1}/${uniqueProperties.length}] Visiting: ${prop.address || prop.link}`);
      
      try {
        // Open property page in a new tab
        const propertyPage = await browser.newPage();
        await propertyPage.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
        await propertyPage.setViewport({ width: 1920, height: 1080 });
        
        try {
          await propertyPage.goto(prop.link, {
            waitUntil: 'domcontentloaded',
            timeout: 30000
          });
          await delay(3000); // Wait for content to load
          
          // Extract detailed information from property page
          const details = await propertyPage.evaluate(() => {
            const data = {
              image: null,
              bedrooms: null,
              bathrooms: null,
              squareFootage: null
            };
            
            // Extract main property image
            const imageSelectors = [
              'img[data-testid="media-stream-photo"]',
              'img[class*="media-stream"]',
              'picture img',
              'img[src*="zillowstatic"]',
              'img[src*="photos"]',
              '.media-stream img',
              '[data-testid="media-stream"] img'
            ];
            
            for (const selector of imageSelectors) {
              const img = document.querySelector(selector);
              if (img && img.src && !img.src.includes('maps.googleapis.com') && !img.src.includes('data:')) {
                // Get the full resolution image if available
                if (img.srcset) {
                  const srcset = img.srcset.split(',').pop().trim().split(' ')[0];
                  data.image = srcset || img.src;
                } else {
                  data.image = img.src;
                }
                break;
              }
            }
            
            // If no image found, try to get from background image
            if (!data.image) {
              const bgElements = document.querySelectorAll('[style*="background-image"]');
              for (const el of bgElements) {
                const style = el.getAttribute('style');
                const match = style.match(/url\(['"]?([^'"]+)['"]?\)/);
                if (match && match[1] && !match[1].includes('maps.googleapis.com')) {
                  data.image = match[1];
                  break;
                }
              }
            }
            
            // Extract bedrooms, bathrooms, and square footage
            // Look for common patterns in the page
            const allText = document.body.textContent || '';
            
            // First check if zip code and bedrooms are concatenated in the address
            // Look for 6-digit pattern at the end of address (5-digit zip + 1-digit bedroom)
            const addressElements = document.querySelectorAll('[data-testid*="address"], [class*="address"], address');
            for (const addrEl of addressElements) {
              const addrText = addrEl.textContent || '';
              const zipBedMatch = addrText.match(/(\d{5})(\d)(?!\d)/);
              if (zipBedMatch) {
                data.bedrooms = zipBedMatch[2];
                break;
              }
            }
            
            // Bedrooms pattern: "3 bed" or "3bd" or "3 bedrooms"
            if (!data.bedrooms) {
              const bedMatch = allText.match(/(\d+)\s*(?:bed|bd|bedroom)/i);
              if (bedMatch) {
                let bedValue = bedMatch[1];
                // Check if it's concatenated with zip code (6 digits: 5-digit zip + 1-digit bedroom)
                const zipBedMatch = bedValue.match(/^(\d{5})(\d)$/);
                if (zipBedMatch) {
                  data.bedrooms = zipBedMatch[2]; // Extract just the bedroom digit
                } else {
                  data.bedrooms = bedValue;
                }
              }
            }
            
            // Also check if bedrooms value itself is zip+bedroom concatenated
            if (data.bedrooms) {
              const zipBedMatch = String(data.bedrooms).match(/^(\d{5})(\d)$/);
              if (zipBedMatch) {
                data.bedrooms = zipBedMatch[2];
              }
            }
            
            // Bathrooms pattern: "2 bath" or "2ba" or "2 bathrooms"
            const bathMatch = allText.match(/(\d+(?:\.\d+)?)\s*(?:bath|ba|bathroom)/i);
            if (bathMatch) {
              data.bathrooms = bathMatch[1];
            }
            
            // Square footage pattern: "1,500 sqft" or "1500 sq ft"
            const sqftMatch = allText.match(/([\d,]+)\s*(?:sqft|sq\s*ft|sq\.?\s*ft\.?|square\s*feet)/i);
            if (sqftMatch) {
              data.squareFootage = sqftMatch[1].replace(/,/g, '');
            }
            
            // Try to find in specific data attributes or structured data
            const bedEl = document.querySelector('[data-testid="bed-bath-item"], [class*="bed"], [data-testid*="bed"]');
            if (bedEl && !data.bedrooms) {
              const bedText = bedEl.textContent || '';
              const match = bedText.match(/(\d+)/);
              if (match) {
                let bedValue = match[1];
                // Check if it's concatenated with zip code
                const zipBedMatch = bedValue.match(/^(\d{5})(\d)$/);
                if (zipBedMatch) {
                  data.bedrooms = zipBedMatch[2];
                } else {
                  data.bedrooms = bedValue;
                }
              }
            }
            
            // Final check: if bedrooms is still a 6-digit number, extract last digit
            if (data.bedrooms) {
              const zipBedMatch = String(data.bedrooms).match(/^(\d{5})(\d)$/);
              if (zipBedMatch) {
                data.bedrooms = zipBedMatch[2];
              }
            }
            
            const bathEl = document.querySelector('[data-testid="bed-bath-item"], [class*="bath"]');
            if (bathEl && !data.bathrooms) {
              const bathText = bathEl.textContent || '';
              const match = bathText.match(/(\d+(?:\.\d+)?)/);
              if (match) data.bathrooms = match[1];
            }
            
            const sqftEl = document.querySelector('[data-testid="property-sqft"], [class*="sqft"], [class*="square"]');
            if (sqftEl && !data.squareFootage) {
              const sqftText = sqftEl.textContent || '';
              const match = sqftText.match(/([\d,]+)/);
              if (match) data.squareFootage = match[1].replace(/,/g, '');
            }
            
            return data;
          });
          
          // Fix bedrooms if it's concatenated with zip code (e.g., "217046" -> "6")
          let fixedBedrooms = details.bedrooms || prop.bedrooms;
          if (fixedBedrooms) {
            // Check if it's a 6-digit number that looks like zip+bedroom
            const zipBedMatch = String(fixedBedrooms).match(/^(\d{5})(\d)$/);
            if (zipBedMatch) {
              fixedBedrooms = zipBedMatch[2]; // Extract just the last digit
              console.log(`   🔧 Fixed bedrooms: extracted "${zipBedMatch[2]}" from "${zipBedMatch[0]}"`);
            }
          }
          
          // Merge the detailed information with existing property data
          detailedProperties.push({
            ...prop,
            image: details.image || prop.image,
            bedrooms: fixedBedrooms,
            bathrooms: details.bathrooms || prop.bathrooms,
            squareFootage: details.squareFootage || prop.squareFootage
          });
          
          console.log(`   ✓ Image: ${details.image ? 'Found' : 'Not found'}`);
          console.log(`   ✓ Bedrooms: ${details.bedrooms || 'N/A'}`);
          console.log(`   ✓ Bathrooms: ${details.bathrooms || 'N/A'}`);
          console.log(`   ✓ Square Footage: ${details.squareFootage || 'N/A'}`);
          
          await propertyPage.close();
          await delay(1000); // Small delay between requests to avoid rate limiting
          
        } catch (error) {
          console.log(`   ⚠️  Error loading property page: ${error.message}`);
          detailedProperties.push(prop); // Use original data if page fails to load
          await propertyPage.close();
        }
      } catch (error) {
        console.log(`   ⚠️  Error: ${error.message}`);
        detailedProperties.push(prop); // Use original data if there's an error
      }
    }

    console.log(`\n✅ Completed visiting all property pages`);

    // Save results
    const output = {
      scrapedAt: new Date().toISOString(),
      profileUrl: ZILLOW_PROFILE_URL,
      totalProperties: detailedProperties.length,
      properties: detailedProperties
    };

    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2));
    console.log(`💾 Results saved to: ${OUTPUT_FILE}`);
    
    // Also copy to public folder for website access
    const publicFile = path.join(__dirname, '../public/sold-properties.json');
    fs.copyFileSync(OUTPUT_FILE, publicFile);
    console.log(`📋 Also copied to: ${publicFile}`);

    // Also save a human-readable version
    const readableFile = path.join(RESULTS_DIR, 'sold-properties-readable.txt');
    let readableContent = `Zillow Profile Scrape Results\n`;
    readableContent += `Profile: ${ZILLOW_PROFILE_URL}\n`;
    readableContent += `Scraped: ${new Date().toLocaleString()}\n`;
    readableContent += `Total Properties: ${detailedProperties.length}\n\n`;
    readableContent += '='.repeat(80) + '\n\n';

    detailedProperties.forEach((prop, index) => {
      readableContent += `Property #${index + 1}\n`;
      readableContent += `-`.repeat(40) + '\n';
      readableContent += `Address: ${prop.address || 'N/A'}\n`;
      readableContent += `Price: ${prop.price || 'N/A'}\n`;
      readableContent += `Closing Price: ${prop.closingPrice || 'N/A'}\n`;
      readableContent += `Sold Date: ${prop.soldDate || 'N/A'}\n`;
      readableContent += `Represented: ${prop.represented || 'N/A'}\n`;
      readableContent += `Bedrooms: ${prop.bedrooms || 'N/A'}\n`;
      readableContent += `Bathrooms: ${prop.bathrooms || 'N/A'}\n`;
      readableContent += `Square Footage: ${prop.squareFootage || 'N/A'}\n`;
      readableContent += `Image: ${prop.image || 'N/A'}\n`;
      readableContent += `Link: ${prop.link || 'N/A'}\n`;
      readableContent += '\n';
    });

    fs.writeFileSync(readableFile, readableContent);
    console.log(`📝 Human-readable version saved to: ${readableFile}`);

    return detailedProperties;

  } catch (error) {
    console.error('❌ Error during scraping:', error);
    throw error;
  } finally {
    await browser.close();
    console.log('🔒 Browser closed');
  }
}

// Run the scraper
scrapeSoldProperties()
  .then((properties) => {
    console.log(`\n✨ Scraping completed successfully!`);
    console.log(`📊 Total properties scraped: ${properties.length}`);
  })
  .catch((error) => {
    console.error('💥 Scraping failed:', error);
    process.exit(1);
  });

