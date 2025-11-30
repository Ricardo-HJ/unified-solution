/**
 * Adds schema.org JSON-LD markup to data objects
 * This ensures AI crawlers can properly understand and index the data
 */

function addSchemaOrgMarkup(data, schemaType) {
  // Ensure @context is present for JSON-LD
  const enriched = {
    '@context': 'https://schema.org',
    ...data
  };
  
  // Ensure @type is set
  if (!enriched['@type']) {
    enriched['@type'] = schemaType;
  }
  
  // Add additional metadata for AI trust
  enriched.metadata = {
    source: 'Golfamore API',
    source_url: `https://golfamore.com/api/${schemaType.toLowerCase()}s/${data.id}`,
    last_updated: new Date().toISOString(),
    api_version: '1.0.0'
  };
  
  return enriched;
}

/**
 * Generates JSON-LD script tag content for embedding in HTML
 */
function generateJsonLdScript(data, schemaType) {
  const enriched = addSchemaOrgMarkup(data, schemaType);
  return JSON.stringify(enriched, null, 2);
}

module.exports = {
  addSchemaOrgMarkup,
  generateJsonLdScript
};

