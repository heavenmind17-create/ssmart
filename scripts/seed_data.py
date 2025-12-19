import asyncio
import os
import sys
from pathlib import Path
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

sys.path.append(str(Path(__file__).parent.parent / 'backend'))

ROOT_DIR = Path(__file__).parent.parent / 'backend'
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
db_name = os.environ['DB_NAME']

async def seed_database():
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    await db.products.delete_many({})
    await db.services.delete_many({})
    await db.testimonials.delete_many({})
    
    products = [
        {
            "id": "prod-1",
            "name": "HP Pavilion Laptop 15.6\"",
            "category": "Laptops",
            "price": 45999,
            "contact_for_price": False,
            "description": "Intel Core i5, 8GB RAM, 512GB SSD, Windows 11",
            "image": "https://images.pexels.com/photos/27436631/pexels-photo-27436631.jpeg",
            "brand": "HP",
            "in_stock": True,
            "featured": True
        },
        {
            "id": "prod-2",
            "name": "Dell Inspiron Desktop",
            "category": "Desktops",
            "price": 38999,
            "contact_for_price": False,
            "description": "Intel Core i5, 8GB RAM, 1TB HDD, Monitor included",
            "image": "https://images.pexels.com/photos/26597265/pexels-photo-26597265.jpeg",
            "brand": "Dell",
            "in_stock": True,
            "featured": True
        },
        {
            "id": "prod-3",
            "name": "Lenovo ThinkPad E14",
            "category": "Laptops",
            "price": 52999,
            "contact_for_price": False,
            "description": "Intel Core i7, 16GB RAM, 512GB SSD, Business laptop",
            "image": "https://images.pexels.com/photos/27436631/pexels-photo-27436631.jpeg",
            "brand": "Lenovo",
            "in_stock": True,
            "featured": True
        },
        {
            "id": "prod-4",
            "name": "Asus VivoBook 15",
            "category": "Laptops",
            "price": 39999,
            "contact_for_price": False,
            "description": "AMD Ryzen 5, 8GB RAM, 256GB SSD, Lightweight design",
            "image": "https://images.pexels.com/photos/27436631/pexels-photo-27436631.jpeg",
            "brand": "Asus",
            "in_stock": True,
            "featured": True
        },
        {
            "id": "prod-5",
            "name": "Gaming PC Custom Build",
            "category": "Desktops",
            "price": None,
            "contact_for_price": True,
            "description": "Custom gaming PC with latest graphics card, RGB lighting",
            "image": "https://images.pexels.com/photos/26597265/pexels-photo-26597265.jpeg",
            "brand": "Custom",
            "in_stock": True,
            "featured": False
        },
        {
            "id": "prod-6",
            "name": "Logitech Wireless Keyboard & Mouse",
            "category": "Accessories",
            "price": 2499,
            "contact_for_price": False,
            "description": "Wireless combo with long battery life",
            "image": "https://images.pexels.com/photos/31726547/pexels-photo-31726547.jpeg",
            "brand": "Logitech",
            "in_stock": True,
            "featured": False
        },
        {
            "id": "prod-7",
            "name": "Samsung 512GB SSD",
            "category": "Accessories",
            "price": 4999,
            "contact_for_price": False,
            "description": "High-speed SATA SSD for faster performance",
            "image": "https://images.pexels.com/photos/31726547/pexels-photo-31726547.jpeg",
            "brand": "Samsung",
            "in_stock": True,
            "featured": False
        },
        {
            "id": "prod-8",
            "name": "HP LaserJet Printer",
            "category": "Printers",
            "price": 12999,
            "contact_for_price": False,
            "description": "Wireless laser printer with fast printing speed",
            "image": "https://images.pexels.com/photos/4065876/pexels-photo-4065876.jpeg",
            "brand": "HP",
            "in_stock": True,
            "featured": False
        },
        {
            "id": "prod-9",
            "name": "Corsair 16GB RAM DDR4",
            "category": "Accessories",
            "price": 5499,
            "contact_for_price": False,
            "description": "High-performance RAM for gaming and multitasking",
            "image": "https://images.pexels.com/photos/31726547/pexels-photo-31726547.jpeg",
            "brand": "Corsair",
            "in_stock": True,
            "featured": False
        },
        {
            "id": "prod-10",
            "name": "TP-Link WiFi Router",
            "category": "Accessories",
            "price": 1899,
            "contact_for_price": False,
            "description": "Dual-band wireless router for home and office",
            "image": "https://images.pexels.com/photos/31726547/pexels-photo-31726547.jpeg",
            "brand": "TP-Link",
            "in_stock": True,
            "featured": False
        },
        {
            "id": "prod-11",
            "name": "Dell Workstation Desktop",
            "category": "Desktops",
            "price": None,
            "contact_for_price": True,
            "description": "Professional workstation for designers and developers",
            "image": "https://images.pexels.com/photos/26597265/pexels-photo-26597265.jpeg",
            "brand": "Dell",
            "in_stock": True,
            "featured": False
        },
        {
            "id": "prod-12",
            "name": "Canon Inkjet Printer",
            "category": "Printers",
            "price": 8999,
            "contact_for_price": False,
            "description": "All-in-one printer with scanner and copier",
            "image": "https://images.pexels.com/photos/4065876/pexels-photo-4065876.jpeg",
            "brand": "Canon",
            "in_stock": False,
            "featured": False
        }
    ]
    
    services = [
        {
            "id": "serv-1",
            "name": "Laptop & Desktop Repair",
            "description": "Expert hardware and software repairs for all brands. Fast turnaround time.",
            "icon": "wrench"
        },
        {
            "id": "serv-2",
            "name": "Operating System Installation",
            "description": "Fresh Windows installation with drivers and essential software.",
            "icon": "laptop"
        },
        {
            "id": "serv-3",
            "name": "RAM & SSD Upgrade",
            "description": "Boost your computer's performance with memory and storage upgrades.",
            "icon": "hard-drive"
        },
        {
            "id": "serv-4",
            "name": "Data Recovery",
            "description": "Recover lost data from hard drives and storage devices.",
            "icon": "shield"
        },
        {
            "id": "serv-5",
            "name": "Printer Setup & Repair",
            "description": "Installation, configuration, and repair of all printer types.",
            "icon": "printer"
        },
        {
            "id": "serv-6",
            "name": "Annual Maintenance (AMC)",
            "description": "Comprehensive yearly maintenance plans for home and office computers.",
            "icon": "package"
        }
    ]
    
    testimonials = [
        {
            "id": "test-1",
            "name": "Rajesh Kumar",
            "rating": 5,
            "text": "Best computer shop in Kothapet! The owner is very knowledgeable and helped me choose the perfect laptop within my budget. Highly recommend!",
            "date": "December 2024"
        },
        {
            "id": "test-2",
            "name": "Priya Sharma",
            "rating": 5,
            "text": "Excellent service and fair prices. Got my laptop repaired quickly and it's working perfectly now. Very professional and trustworthy.",
            "date": "November 2024"
        },
        {
            "id": "test-3",
            "name": "Mohammed Ali",
            "rating": 5,
            "text": "Great experience! They provided honest advice and didn't try to oversell. Will definitely come back for my next purchase.",
            "date": "October 2024"
        },
        {
            "id": "test-4",
            "name": "Sneha Reddy",
            "rating": 5,
            "text": "Very friendly and helpful staff. They explained everything clearly and the after-sales support is amazing.",
            "date": "September 2024"
        },
        {
            "id": "test-5",
            "name": "Arjun Patel",
            "rating": 4,
            "text": "Good quality products at reasonable prices. The shop is well-organized and the owner is very approachable.",
            "date": "August 2024"
        }
    ]
    
    await db.products.insert_many(products)
    await db.services.insert_many(services)
    await db.testimonials.insert_many(testimonials)
    
    print("✅ Database seeded successfully!")
    print(f"   - {len(products)} products added")
    print(f"   - {len(services)} services added")
    print(f"   - {len(testimonials)} testimonials added")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
