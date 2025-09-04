# Let me create a comprehensive dataset for the Explore India website
import json

# Create structured data for the website
website_data = {
    "hero_images": [
        {
            "id": "image:26",
            "title": "Taj Mahal, Agra",
            "description": "An eternal symbol of love, the Taj Mahal stands majestically by the Yamuna River",
            "location": "Uttar Pradesh"
        },
        {
            "id": "image:32", 
            "title": "Kerala Backwaters",
            "description": "Serene houseboats gliding through palm-fringed waterways in God's Own Country",
            "location": "Kerala"
        },
        {
            "id": "image:24",
            "title": "Hawa Mahal, Jaipur", 
            "description": "The Palace of Winds showcases the architectural grandeur of the Pink City",
            "location": "Rajasthan"
        },
        {
            "id": "image:31",
            "title": "Goa Beach Sunset",
            "description": "Golden sunsets and swaying palms create paradise on India's western coast",
            "location": "Goa"
        },
        {
            "id": "image:28",
            "title": "Holi Festival",
            "description": "The vibrant Festival of Colors celebrates joy and unity across India",
            "location": "Pan India"
        }
    ],
    
    "states": [
        {
            "name": "Rajasthan", 
            "nickname": "Land of Kings",
            "capital": "Jaipur",
            "region": "Western India",
            "attractions": [
                {"name": "Jaipur", "type": "Heritage", "description": "The Pink City with magnificent palaces and forts"},
                {"name": "Udaipur", "type": "Heritage", "description": "City of Lakes with romantic palaces"},
                {"name": "Jaisalmer", "type": "Adventure", "description": "Golden City in the heart of Thar Desert"},
                {"name": "Jodhpur", "type": "Heritage", "description": "Blue City with imposing Mehrangarh Fort"},
                {"name": "Ranthambore National Park", "type": "Wildlife", "description": "Famous tiger reserve with ancient ruins"}
            ],
            "cuisine": [
                "Dal Bati Churma - Traditional lentils with baked wheat balls",
                "Laal Maas - Spicy red meat curry", 
                "Ker Sangri - Desert beans and berries curry",
                "Ghewar - Sweet honeycomb dessert"
            ],
            "festivals": [
                {"name": "Gangaur", "description": "Celebrates marital bliss and fertility"},
                {"name": "Teej", "description": "Monsoon festival honoring Parvati"},
                {"name": "Desert Festival", "description": "Cultural extravaganza in Jaisalmer"},
                {"name": "Pushkar Camel Fair", "description": "World's largest camel trading fair"}
            ],
            "culture": "Rich Rajput heritage with colorful folk dances, music, and handicrafts"
        },
        
        {
            "name": "Kerala",
            "nickname": "God's Own Country", 
            "capital": "Thiruvananthapuram",
            "region": "Southern India",
            "attractions": [
                {"name": "Munnar", "type": "Hill Station", "description": "Misty mountains and tea plantations"},
                {"name": "Alleppey", "type": "Backwaters", "description": "Venice of the East with houseboat cruises"},
                {"name": "Kochi", "type": "Heritage", "description": "Historic port city with colonial architecture"},
                {"name": "Thekkady", "type": "Wildlife", "description": "Periyar National Park with elephant rides"},
                {"name": "Kovalam", "type": "Beach", "description": "Pristine beaches with lighthouse views"}
            ],
            "cuisine": [
                "Sadya - Traditional feast served on banana leaf",
                "Puttu Kadala - Steamed rice cake with chickpea curry",
                "Fish Curry - Coconut-based spicy fish preparation",
                "Payasam - Sweet rice pudding dessert"
            ],
            "festivals": [
                {"name": "Onam", "description": "Harvest festival celebrating King Mahabali"},
                {"name": "Vishu", "description": "Malayalam New Year with auspicious sightings"},
                {"name": "Thrissur Pooram", "description": "Temple festival with decorated elephants"},
                {"name": "Theyyam", "description": "Ritualistic dance-drama performances"}
            ],
            "culture": "Rich tradition of classical dance, Ayurveda, and spice cultivation"
        },
        
        {
            "name": "Goa",
            "nickname": "Pearl of the Orient",
            "capital": "Panaji", 
            "region": "Western India",
            "attractions": [
                {"name": "Baga Beach", "type": "Beach", "description": "Vibrant beach with water sports and nightlife"},
                {"name": "Old Goa", "type": "Heritage", "description": "UNESCO churches and colonial architecture"}, 
                {"name": "Dudhsagar Falls", "type": "Adventure", "description": "Spectacular four-tiered waterfall"},
                {"name": "Anjuna Beach", "type": "Beach", "description": "Bohemian vibes with flea markets"},
                {"name": "Basilica of Bom Jesus", "type": "Heritage", "description": "16th century church with St. Francis Xavier"}
            ],
            "cuisine": [
                "Vindaloo - Spicy Portuguese-influenced curry",
                "Fish Curry Rice - Coconut-based curry with rice", 
                "Bebinca - Traditional layered dessert",
                "Xacuti - Aromatic chicken curry with coconut"
            ],
            "festivals": [
                {"name": "Carnival", "description": "Colorful street parade before Lent"},
                {"name": "Shigmo", "description": "Spring festival with folk performances"},
                {"name": "Feast of St. Francis Xavier", "description": "Religious celebration honoring patron saint"},
                {"name": "Sunburn Festival", "description": "Electronic dance music festival"}
            ],
            "culture": "Unique blend of Indian and Portuguese influences with laid-back lifestyle"
        },

        {
            "name": "Uttar Pradesh",
            "nickname": "Heartland of India",
            "capital": "Lucknow",
            "region": "Northern India", 
            "attractions": [
                {"name": "Taj Mahal, Agra", "type": "Heritage", "description": "UNESCO World Heritage marble mausoleum"},
                {"name": "Varanasi", "type": "Spiritual", "description": "Ancient holy city on the Ganges"},
                {"name": "Fatehpur Sikri", "type": "Heritage", "description": "Deserted Mughal capital near Agra"},
                {"name": "Ayodhya", "type": "Spiritual", "description": "Birthplace of Lord Rama"},
                {"name": "Sarnath", "type": "Buddhist", "description": "Where Buddha gave first sermon"}
            ],
            "cuisine": [
                "Lucknowi Biryani - Fragrant rice with tender meat",
                "Tunday Kabab - Melt-in-mouth spiced kebabs",
                "Bedmi Puri - Lentil-stuffed fried bread", 
                "Petha - Translucent sweet from Agra"
            ],
            "festivals": [
                {"name": "Kumbh Mela", "description": "World's largest religious gathering"},
                {"name": "Ram Navami", "description": "Celebration of Lord Rama's birth"}, 
                {"name": "Ganga Aarti", "description": "Daily river worship ceremony in Varanasi"},
                {"name": "Taj Mahotsav", "description": "Cultural festival near Taj Mahal"}
            ],
            "culture": "Center of Hindu and Mughal civilization with classical music and dance"
        },
        
        {
            "name": "Tamil Nadu",
            "nickname": "Land of Temples",
            "capital": "Chennai",
            "region": "Southern India",
            "attractions": [
                {"name": "Madurai", "type": "Heritage", "description": "Ancient city with Meenakshi Temple"},
                {"name": "Kodaikanal", "type": "Hill Station", "description": "Princess of Hill Stations with lakes"},
                {"name": "Mahabalipuram", "type": "Heritage", "description": "UNESCO rock-cut temples by the sea"},
                {"name": "Rameshwaram", "type": "Spiritual", "description": "Sacred island temple town"},
                {"name": "Ooty", "type": "Hill Station", "description": "Queen of Hill Stations with toy train"}
            ],
            "cuisine": [
                "Idli Sambar - Steamed rice cakes with lentil curry",
                "Chettinad Chicken - Fiery spiced chicken curry",
                "Dosa - Crispy fermented crepe with coconut chutney",
                "Payasam - Sweet milk rice pudding"
            ],
            "festivals": [
                {"name": "Pongal", "description": "Harvest festival thanking Sun God"},
                {"name": "Thaipusam", "description": "Hindu festival honoring Lord Murugan"},
                {"name": "Natyanjali Festival", "description": "Classical dance festival at Chidambaram"},
                {"name": "Karthigai Deepam", "description": "Festival of lights on Tiruvannamalai hill"}
            ],
            "culture": "Ancient Dravidian culture with classical music, dance, and temple architecture"
        },
        
        {
            "name": "Himachal Pradesh",
            "nickname": "Land of Gods",
            "capital": "Shimla",
            "region": "Northern India",
            "attractions": [
                {"name": "Shimla", "type": "Hill Station", "description": "Former British summer capital with colonial charm"},
                {"name": "Manali", "type": "Adventure", "description": "Adventure hub with snow-capped mountains"},
                {"name": "Dharamshala", "type": "Spiritual", "description": "Home of Dalai Lama with Tibetan culture"},
                {"name": "Spiti Valley", "type": "Adventure", "description": "High-altitude desert with ancient monasteries"},
                {"name": "Kasauli", "type": "Hill Station", "description": "Quaint cantonment town with mountain views"}
            ],
            "cuisine": [
                "Dham - Traditional feast served on special occasions",
                "Sidu - Steamed wheat bread stuffed with poppy seeds",
                "Chana Madra - Chickpeas in yogurt-based curry",
                "Babru - Black gram dumplings in tamarind sauce"
            ],
            "festivals": [
                {"name": "Dussehra", "description": "Victory of good over evil celebrated uniquely"},
                {"name": "Losar", "description": "Tibetan New Year in Buddhist regions"},
                {"name": "Minjar Fair", "description": "Harvest festival in Chamba"},
                {"name": "Ice Skating Carnival", "description": "Winter sports celebration in Shimla"}
            ],
            "culture": "Mountain culture blending Hindu traditions with Tibetan Buddhism"
        }
    ],
    
    "hidden_gems": [
        {
            "name": "Ziro Valley, Arunachal Pradesh",
            "description": "UNESCO World Heritage site with Apatani tribe culture and music festival",
            "category": "Cultural Heritage",
            "best_time": "September-November, March-May"
        },
        {
            "name": "Orchha, Madhya Pradesh", 
            "description": "Medieval town with 16th-century palaces frozen in time",
            "category": "Heritage",
            "best_time": "October-March"
        },
        {
            "name": "Tirthan Valley, Himachal Pradesh",
            "description": "Gateway to Great Himalayan National Park with pristine nature",
            "category": "Nature",
            "best_time": "March-June, October-November"
        },
        {
            "name": "Mawlynnong, Meghalaya",
            "description": "Asia's cleanest village with living root bridges", 
            "category": "Eco-tourism",
            "best_time": "September-May"
        },
        {
            "name": "Dholavira, Gujarat",
            "description": "Ancient Indus Valley Civilization site in the Rann of Kutch",
            "category": "Archaeological", 
            "best_time": "November-February"
        },
        {
            "name": "Chanderi, Madhya Pradesh",
            "description": "Historic town famous for handloom silk and medieval architecture",
            "category": "Heritage Crafts",
            "best_time": "October-March"
        }
    ],
    
    "travel_categories": [
        {
            "name": "Heritage",
            "description": "Explore ancient monuments, palaces, and historical sites",
            "icon": "🏛️"
        },
        {
            "name": "Adventure", 
            "description": "Trekking, rafting, and thrilling outdoor activities",
            "icon": "🏔️"
        },
        {
            "name": "Wildlife",
            "description": "National parks, tiger reserves, and bird sanctuaries", 
            "icon": "🐅"
        },
        {
            "name": "Spiritual",
            "description": "Temples, monasteries, and pilgrimage destinations",
            "icon": "🕉️"
        },
        {
            "name": "Beach",
            "description": "Coastal destinations with pristine beaches",
            "icon": "🏖️"
        },
        {
            "name": "Hill Station",
            "description": "Mountain retreats with cool climate and scenic beauty",
            "icon": "⛰️"
        }
    ]
}

# Convert to JSON for use in the web app
json_data = json.dumps(website_data, indent=2)
print("Website data structure created successfully!")
print(f"Total states: {len(website_data['states'])}")
print(f"Total hidden gems: {len(website_data['hidden_gems'])}")
print(f"Total hero images: {len(website_data['hero_images'])}")
print(f"Travel categories: {len(website_data['travel_categories'])}")