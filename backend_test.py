import requests
import sys
import json
from datetime import datetime

class SSMartAPITester:
    def __init__(self, base_url="https://ssmart-computers.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, params=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    if isinstance(response_data, list):
                        print(f"   Response: List with {len(response_data)} items")
                    elif isinstance(response_data, dict):
                        print(f"   Response keys: {list(response_data.keys())}")
                except:
                    print(f"   Response: {response.text[:100]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.failed_tests.append({
                    'name': name,
                    'expected': expected_status,
                    'actual': response.status_code,
                    'response': response.text[:200]
                })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                'name': name,
                'error': str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_get_all_products(self):
        """Test getting all products"""
        success, response = self.run_test("Get All Products", "GET", "products", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} products")
            if len(response) > 0:
                sample_product = response[0]
                required_fields = ['id', 'name', 'category', 'description', 'image']
                missing_fields = [field for field in required_fields if field not in sample_product]
                if missing_fields:
                    print(f"   ⚠️  Missing fields in product: {missing_fields}")
                else:
                    print(f"   ✅ Product structure looks good")
        return success, response

    def test_get_products_by_category(self):
        """Test filtering products by category"""
        categories = ['Laptops', 'Desktops', 'Accessories', 'Printers']
        results = []
        for category in categories:
            success, response = self.run_test(
                f"Get {category} Products", 
                "GET", 
                "products", 
                200, 
                params={'category': category}
            )
            if success:
                print(f"   Found {len(response)} {category.lower()}")
            results.append(success)
        return all(results)

    def test_get_single_product(self, product_id=None):
        """Test getting a single product"""
        if not product_id:
            # First get all products to find a valid ID
            success, products = self.test_get_all_products()
            if not success or not products:
                print("❌ Cannot test single product - no products available")
                return False
            product_id = products[0]['id']
        
        return self.run_test(f"Get Product {product_id}", "GET", f"products/{product_id}", 200)[0]

    def test_get_services(self):
        """Test getting services"""
        success, response = self.run_test("Get Services", "GET", "services", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} services")
        return success

    def test_get_testimonials(self):
        """Test getting testimonials"""
        success, response = self.run_test("Get Testimonials", "GET", "testimonials", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} testimonials")
        return success

    def test_create_order(self):
        """Test creating an order"""
        order_data = {
            "customer_name": "Test Customer",
            "customer_email": "test@example.com",
            "customer_phone": "9876543210",
            "items": [
                {
                    "product_id": "test-product-1",
                    "product_name": "Test Product",
                    "quantity": 2,
                    "price": 50000
                }
            ],
            "total_amount": 100000,
            "delivery_type": "delivery",
            "payment_method": "online",
            "address": "Test Address, Hyderabad"
        }
        
        success, response = self.run_test("Create Order", "POST", "orders", 200, data=order_data)
        if success:
            print(f"   Order ID: {response.get('id', 'N/A')}")
        return success

    def test_create_contact_message(self):
        """Test creating a contact message"""
        message_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "9876543210",
            "message": "This is a test message from automated testing."
        }
        
        success, response = self.run_test("Create Contact Message", "POST", "contact", 200, data=message_data)
        if success:
            print(f"   Message ID: {response.get('id', 'N/A')}")
        return success

    def test_invalid_endpoints(self):
        """Test invalid endpoints return proper errors"""
        tests = [
            ("Invalid Product ID", "GET", "products/invalid-id", 404),
            ("Invalid Endpoint", "GET", "invalid-endpoint", 404)
        ]
        
        results = []
        for name, method, endpoint, expected_status in tests:
            success, _ = self.run_test(name, method, endpoint, expected_status)
            results.append(success)
        
        return all(results)

def main():
    print("🚀 Starting S S Mart Computers API Testing...")
    print("=" * 60)
    
    tester = SSMartAPITester()
    
    # Run all tests
    test_results = []
    
    print("\n📋 Testing Basic Endpoints...")
    test_results.append(tester.test_root_endpoint()[0])
    
    print("\n📦 Testing Product Endpoints...")
    test_results.append(tester.test_get_all_products()[0])
    test_results.append(tester.test_get_products_by_category())
    test_results.append(tester.test_get_single_product())
    
    print("\n🛠️  Testing Service & Testimonial Endpoints...")
    test_results.append(tester.test_get_services())
    test_results.append(tester.test_get_testimonials())
    
    print("\n📝 Testing Order & Contact Endpoints...")
    test_results.append(tester.test_create_order())
    test_results.append(tester.test_create_contact_message())
    
    print("\n🚫 Testing Error Handling...")
    test_results.append(tester.test_invalid_endpoints())
    
    # Print final results
    print("\n" + "=" * 60)
    print(f"📊 FINAL RESULTS")
    print(f"Tests Run: {tester.tests_run}")
    print(f"Tests Passed: {tester.tests_passed}")
    print(f"Tests Failed: {tester.tests_run - tester.tests_passed}")
    print(f"Success Rate: {(tester.tests_passed / tester.tests_run * 100):.1f}%")
    
    if tester.failed_tests:
        print(f"\n❌ Failed Tests:")
        for i, test in enumerate(tester.failed_tests, 1):
            print(f"{i}. {test['name']}")
            if 'error' in test:
                print(f"   Error: {test['error']}")
            else:
                print(f"   Expected: {test['expected']}, Got: {test['actual']}")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())