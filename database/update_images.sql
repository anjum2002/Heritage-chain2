-- Update NFT images for all locations with better quality images

-- Famous Monuments (1-10)
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80' WHERE id = 1; -- Taj Mahal
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80' WHERE id = 2; -- India Gate
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800&q=80' WHERE id = 3; -- Haji Ali
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800&q=80' WHERE id = 4; -- Konark Sun Temple
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80' WHERE id = 5; -- Jal Mahal
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80' WHERE id = 6; -- Darjeeling Railway
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80' WHERE id = 7; -- Meenakshi Temple
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1597395453806-64eec82a3b56?w=800&q=80' WHERE id = 8; -- Qutb Minar
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&q=80' WHERE id = 9; -- Varanasi Ghats
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80' WHERE id = 10; -- Gateway of India

-- Odisha Heritage Sites (11-15)
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80' WHERE id = 11; -- Dhauli Stupa
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80' WHERE id = 12; -- Khandagiri Caves
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80' WHERE id = 13; -- Chandrabhaga Beach
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80' WHERE id = 14; -- Puri Beach
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80' WHERE id = 15; -- Udayagiri Caves

-- Centurion University Locations (16-19)
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80' WHERE id = 16; -- Cafeteria
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80' WHERE id = 17; -- Butterfly Garden
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80' WHERE id = 18; -- Library
UPDATE locations SET nft_image_url = 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80' WHERE id = 19; -- Parlakhemundi Campus

-- Display updated locations
SELECT id, name, nft_image_url FROM locations ORDER BY id;
