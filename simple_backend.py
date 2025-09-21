#!/usr/bin/env python3
"""
Simple HTTP Server for Testing Mobile Connectivity
This creates a basic HTTP server that can handle login requests
"""

import http.server
import socketserver
import json
import urllib.parse
from urllib.parse import urlparse, parse_qs

class TestHandler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        """Handle GET requests"""
        parsed_path = urlparse(self.path)
        
        if parsed_path.path == '/health':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            response = {"status": "healthy", "message": "Server is running"}
            self.wfile.write(json.dumps(response).encode())
            
        elif parsed_path.path == '/':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            response = {"message": "Alumni Management API is running!", "status": "success"}
            self.wfile.write(json.dumps(response).encode())
            
        else:
            self.send_response(404)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            response = {"error": "Not found"}
            self.wfile.write(json.dumps(response).encode())

    def do_POST(self):
        """Handle POST requests"""
        parsed_path = urlparse(self.path)
        
        if parsed_path.path == '/users/login':
            # Read the request body
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length)
            
            print(f"DEBUG: Received login request from {self.client_address[0]}")
            print(f"DEBUG: Content-Type: {self.headers.get('Content-Type', 'Not specified')}")
            print(f"DEBUG: Content-Length: {content_length}")
            print(f"DEBUG: Raw data: {post_data}")
            
            try:
                # Try to parse as JSON first
                if self.headers.get('Content-Type', '').startswith('application/json'):
                    data = json.loads(post_data.decode('utf-8'))
                    email = data.get('email', '')
                    password = data.get('password', '')
                else:
                    # Try to parse as form data (URL encoded)
                    form_data = urllib.parse.parse_qs(post_data.decode('utf-8'))
                    email = form_data.get('username', [''])[0]  # FastAPI uses 'username' for email
                    password = form_data.get('password', [''])[0]
                
                print(f"DEBUG: Parsed email: {email}, password: {password}")
                
                # Simple mock authentication
                if email == 'test@example.com' and password == 'password123':
                    self.send_response(200)
                    self.send_header('Content-type', 'application/json')
                    self.send_header('Access-Control-Allow-Origin', '*')
                    self.send_header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
                    self.send_header('Access-Control-Allow-Headers', 'Content-Type')
                    self.end_headers()
                    
                    response = {
                        "access_token": "mock_access_token_test@example.com",
                        "refresh_token": "mock_refresh_token_test@example.com",
                        "user": {
                            "email": "test@example.com",
                            "full_name": "Test User",
                            "role": "admin"
                        }
                    }
                    self.wfile.write(json.dumps(response).encode())
                    print(f"DEBUG: Login successful for {email}")
                else:
                    self.send_response(401)
                    self.send_header('Content-type', 'application/json')
                    self.send_header('Access-Control-Allow-Origin', '*')
                    self.end_headers()
                    response = {"error": "Invalid credentials"}
                    self.wfile.write(json.dumps(response).encode())
                    print(f"DEBUG: Login failed for email: {email}")
                    
            except Exception as e:
                print(f"DEBUG: Exception occurred: {e}")
                self.send_response(400)
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                response = {"error": f"Invalid request: {str(e)}"}
                self.wfile.write(json.dumps(response).encode())
        else:
            self.send_response(404)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            response = {"error": "Not found"}
            self.wfile.write(json.dumps(response).encode())

    def do_OPTIONS(self):
        """Handle CORS preflight requests"""
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def log_message(self, format, *args):
        """Override to reduce log noise"""
        print(f"[{self.address_string()}] {format % args}")

def start_server():
    """Start the HTTP server"""
    PORT = 8000
    HOST = "0.0.0.0"  # Allow connections from any IP
    
    print("🚀 Starting Simple Test Backend Server...")
    print("=" * 50)
    print(f"🌐 Server will be accessible at:")
    print(f"   • http://localhost:{PORT} (from this computer)")
    print(f"   • http://192.168.5.113:{PORT} (from mobile devices)")
    print()
    print("📱 Test with these credentials:")
    print("   Email: test@example.com")
    print("   Password: password123")
    print()
    print("🔧 Starting server...")
    print("=" * 50)
    
    try:
        with socketserver.TCPServer((HOST, PORT), TestHandler) as httpd:
            print(f"✅ Server running on {HOST}:{PORT}")
            print("Press Ctrl+C to stop the server")
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}")

if __name__ == "__main__":
    start_server()
