#!/bin/bash
echo "Enhanced Dictionary Pro - Build Script"
echo "====================================="
echo

echo "Installing build dependencies..."
python3 -m pip install pyinstaller

echo
echo "Building Enhanced Dictionary Pro executable..."
pyinstaller --onefile --windowed --name "Enhanced-Dictionary-Pro" enhanced_dictionary_pro.py

echo
echo "Build complete!"
echo "Executable location: dist/Enhanced-Dictionary-Pro"
echo
