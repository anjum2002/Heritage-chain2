-- Insert Odisha Monuments and Centurion University Locations

-- 1. Dhauli (Peace Pagoda & Buddhist site, Bhubaneswar)
INSERT INTO locations (name, description, latitude, longitude, radius_meters, nft_name, nft_image_url, nft_image_cid, metadata_uri)
VALUES (
  'Dhauli Shanti Stupa',
  'Historic Buddhist site where Emperor Ashoka embraced Buddhism after the Kalinga War. Features white peace pagoda.',
  20.1890,
  85.8337,
  500,
  'Dhauli Peace Pagoda NFT',
  'https://images.unsplash.com/photo-1599922860795-5c0e2e9d0b1f?w=1200&h=1200&fit=crop',
  NULL,
  NULL
);

-- 2. Khandagiri Caves (Ancient Jain rock-cut caves, Bhubaneswar)
INSERT INTO locations (name, description, latitude, longitude, radius_meters, nft_name, nft_image_url, nft_image_cid, metadata_uri)
VALUES (
  'Khandagiri Caves',
  'Ancient Jain rock-cut caves dating back to 2nd century BCE with intricate carvings and inscriptions.',
  20.2644,
  85.7789,
  500,
  'Khandagiri Caves NFT',
  'https://images.unsplash.com/photo-1599922860796-5c0e2e9d0b20?w=1200&h=1200&fit=crop',
  NULL,
  NULL
);

-- 3. Chandrabhaga Beach (Near Konark Sun Temple)
INSERT INTO locations (name, description, latitude, longitude, radius_meters, nft_name, nft_image_url, nft_image_cid, metadata_uri)
VALUES (
  'Chandrabhaga Beach',
  'Pristine beach near Konark Temple, known for golden sands and spiritual significance.',
  19.8856,
  86.1075,
  500,
  'Chandrabhaga Beach NFT',
  'https://images.unsplash.com/photo-1599922860797-5c0e2e9d0b21?w=1200&h=1200&fit=crop',
  NULL,
  NULL
);

-- 4. Puri Beach (Golden Beach, Jagannath Puri)
INSERT INTO locations (name, description, latitude, longitude, radius_meters, nft_name, nft_image_url, nft_image_cid, metadata_uri)
VALUES (
  'Puri Beach',
  'Famous golden beach and sacred pilgrimage destination, known for vibrant sunrises and Jagannath Temple nearby.',
  19.8135,
  85.8312,
  500,
  'Puri Golden Beach NFT',
  'https://images.unsplash.com/photo-1599922860798-5c0e2e9d0b22?w=1200&h=1200&fit=crop',
  NULL,
  NULL
);

-- 5. Udayagiri Caves (Twin caves near Khandagiri)
INSERT INTO locations (name, description, latitude, longitude, radius_meters, nft_name, nft_image_url, nft_image_cid, metadata_uri)
VALUES (
  'Udayagiri Caves',
  'Ancient Jain and Buddhist rock-cut caves with historical inscriptions and sculptures.',
  20.2633,
  85.7751,
  500,
  'Udayagiri Caves NFT',
  'https://images.unsplash.com/photo-1599922860799-5c0e2e9d0b23?w=1200&h=1200&fit=crop',
  NULL,
  NULL
);

-- CENTURION UNIVERSITY OF TECHNOLOGY AND MANAGEMENT, BHUBANESWAR

-- 6. Centurion University Cafeteria
INSERT INTO locations (name, description, latitude, longitude, radius_meters, nft_name, nft_image_url, nft_image_cid, metadata_uri)
VALUES (
  'Centurion University Cafeteria',
  'Campus cafeteria at Centurion University, Bhubaneswar - a gathering spot for students.',
  20.1568,
  85.6762,
  100,
  'CUTM Cafeteria NFT',
  'https://images.unsplash.com/photo-1599922860800-5c0e2e9d0b24?w=1200&h=1200&fit=crop',
  NULL,
  NULL
);

-- 7. Centurion University Butterfly Garden
INSERT INTO locations (name, description, latitude, longitude, radius_meters, nft_name, nft_image_url, nft_image_cid, metadata_uri)
VALUES (
  'Centurion Butterfly Garden',
  'Serene butterfly garden at Centurion University campus with diverse flora and fauna.',
  20.1575,
  85.6770,
  100,
  'CUTM Butterfly Garden NFT',
  'https://images.unsplash.com/photo-1599922860801-5c0e2e9d0b25?w=1200&h=1200&fit=crop',
  NULL,
  NULL
);

-- 8. Centurion University Library
INSERT INTO locations (name, description, latitude, longitude, radius_meters, nft_name, nft_image_url, nft_image_cid, metadata_uri)
VALUES (
  'Centurion University Library',
  'Central library at Centurion University, Bhubaneswar with extensive collection and study facilities.',
  20.1572,
  85.6758,
  100,
  'CUTM Library NFT',
  'https://images.unsplash.com/photo-1599922860802-5c0e2e9d0b26?w=1200&h=1200&fit=crop',
  NULL,
  NULL
);

-- Display inserted locations
SELECT * FROM locations ORDER BY id DESC LIMIT 8;
