-- Update CUTM Main Campus (Jatni) coordinates - 20.1753°N, 85.7057°E

-- Update existing CUTM locations with correct Jatni campus coordinates
UPDATE locations 
SET latitude = 20.1753, longitude = 85.7057
WHERE name LIKE 'Centurion%' AND id IN (16, 17, 18);

-- Add Centurion University Parlakhemundi Campus - 18.81°N, 84.14°E
INSERT INTO locations (name, description, latitude, longitude, radius_meters, nft_name, nft_image_url, nft_image_cid, metadata_uri)
VALUES (
  'Centurion University Parlakhemundi Campus',
  'Centurion University of Technology and Management Parlakhemundi campus located in Parlakhemundi, Odisha.',
  18.81,
  84.14,
  200,
  'CUTM Parlakhemundi Campus NFT',
  'https://images.unsplash.com/photo-1599922860805-5c0e2e9d0b27?w=1200&h=1200&fit=crop',
  NULL,
  NULL
);

-- Verify updates
SELECT id, name, latitude, longitude, radius_meters FROM locations WHERE id >= 16 ORDER BY id;
