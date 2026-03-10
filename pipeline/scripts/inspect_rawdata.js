require('dotenv').config();
const mongoose = require('mongoose');
const Pipeline = require('../models/Pipeline');

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);

  // Pick a profile that has location and one that doesn't
  const withLocation = await Pipeline.findOne({ location: { $ne: '' } });
  const withoutLocation = await Pipeline.findOne({
    fullName: 'Harrison Bautista'
  });

  if (withLocation) {
    const d = withLocation.rawData?.data || {};
    console.log('=== PROFILE WITH LOCATION ===');
    console.log('Name:', withLocation.fullName);
    console.log('Stored location:', withLocation.location);
    console.log('addressWithCountry:', d.addressWithCountry);
    console.log('addressWithoutCountry:', d.addressWithoutCountry);
    console.log('geo:', JSON.stringify(d.geo));
    console.log('geoLocation:', d.geoLocation);
    console.log('locationName:', d.locationName);
    console.log('geoLocationName:', d.geoLocationName);
    console.log('address:', d.address);
    // List ALL top-level keys
    console.log('All top-level keys:', Object.keys(d).join(', '));
    console.log('');
  }

  if (withoutLocation) {
    const d = withoutLocation.rawData?.data || {};
    console.log('=== PROFILE WITHOUT LOCATION (Harrison Bautista) ===');
    console.log('Name:', withoutLocation.fullName);
    console.log('Stored location:', withoutLocation.location);
    console.log('addressWithCountry:', d.addressWithCountry);
    console.log('addressWithoutCountry:', d.addressWithoutCountry);
    console.log('geo:', JSON.stringify(d.geo));
    console.log('geoLocation:', d.geoLocation);
    console.log('locationName:', d.locationName);
    console.log('geoLocationName:', d.geoLocationName);
    console.log('address:', d.address);
    console.log('All top-level keys:', Object.keys(d).join(', '));

    // Dump experience structure to see what subComponents look like
    const exp = d.experiences || [];
    if (exp[0]) {
      console.log('\nFirst experience keys:', Object.keys(exp[0]).join(', '));
      console.log('First experience subComponents:', JSON.stringify(exp[0].subComponents, null, 2));
      if (exp[0].caption) console.log('caption:', exp[0].caption);
      if (exp[0].metadata) console.log('metadata:', exp[0].metadata);
    }
  }

  // Also check Jacob Croker (unfixable)
  const jacob = await Pipeline.findOne({ fullName: /Jacob Croker/i });
  if (jacob) {
    const d = jacob.rawData?.data || {};
    console.log('\n=== Jacob Croker (unfixable) ===');
    console.log('All top-level keys:', Object.keys(d).join(', '));
    console.log('addressWithCountry:', d.addressWithCountry);
    console.log('geo:', JSON.stringify(d.geo));
  }

  await mongoose.disconnect();
}

run().catch(console.error);
