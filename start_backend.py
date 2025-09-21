#!/usr/bin/env python3
"""
Backend Server Starter Script
This script helps you start your FastAPI backend server with the correct network configuration
so that mobile devices can connect to it.
"""

import subprocess
import sys
import os
from pathlib import Path

def start_backend_server():
    """Start the FastAPI backend server with network access"""
    
    print("🚀 Starting Alumni Management Backend Server...")
    print("=" * 50)
    
    # Check if uvicorn is installed
    try:
        import uvicorn
    except ImportError:
        print("❌ uvicorn not found. Installing...")
        subprocess.run([sys.executable, "-m", "pip", "install", "uvicorn[standard]"], check=True)
    
    # Check if fastapi is installed
    try:
        import fastapi
    except ImportError:
        print("❌ fastapi not found. Installing...")
        subprocess.run([sys.executable, "-m", "pip", "install", "fastapi"], check=True)
    
    print("✅ Dependencies checked")
    print()
    
    # Server configuration
    HOST = "0.0.0.0"  # This allows connections from any IP
    PORT = 8000
    RELOAD = True
    
    print(f"🌐 Server will be accessible at:")
    print(f"   • http://localhost:{PORT} (from this computer)")
    print(f"   • http://192.168.5.113:{PORT} (from mobile devices)")
    print()
    print("📱 Mobile Device Connection:")
    print("   Make sure your mobile device is on the same WiFi network")
    print("   Use the IP address 192.168.5.113:8000 in your mobile app")
    print()
    print("🔧 Starting server...")
    print("=" * 50)
    
    try:
        # Start the server
        subprocess.run([
            sys.executable, "-m", "uvicorn", 
            "main:app",  # Assuming your main FastAPI app is in main.py
            "--host", HOST,
            "--port", str(PORT),
            "--reload" if RELOAD else "",
            "--log-level", "info"
        ], check=True)
        
    except subprocess.CalledProcessError as e:
        print(f"❌ Error starting server: {e}")
        print()
        print("🔧 Manual start command:")
        print(f"   uvicorn main:app --host 0.0.0.0 --port {PORT} --reload")
        return False
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
        return True
    except Exception as e:
        print(f"❌ Unexpected error: {e}")
        return False

if __name__ == "__main__":
    print("Alumni Management Backend Server")
    print("=" * 50)
    
    # Check if we're in the right directory
    if not os.path.exists("main.py") and not os.path.exists("app.py"):
        print("❌ No main.py or app.py found in current directory")
        print("   Please run this script from your backend directory")
        sys.exit(1)
    
    success = start_backend_server()
    sys.exit(0 if success else 1)
