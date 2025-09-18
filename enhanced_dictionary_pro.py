#!/usr/bin/env python3
"""
Enhanced Dictionary Pro Launcher
Comprehensive dictionary with Wikipedia integration and 100+ premium words
"""

import sys
import tkinter as tk
from tkinter import messagebox
from pathlib import Path

# Add src to path  
sys.path.append(str(Path(__file__).parent / "src"))

def main():
    """Launch Enhanced Dictionary Pro"""
    try:
        print("🚀 Starting Enhanced Dictionary Pro v2.0...")
        print("📚 Loading comprehensive word database...")

        from gui.enhanced_tkinter_app import EnhancedTkinterDictionaryApp
        from core.enhanced_dictionary_engine import EnhancedDictionaryEngine
        from utils.config_manager import ConfigManager

        # Initialize with enhanced database
        config = ConfigManager()
        engine = EnhancedDictionaryEngine(config.config.get("dictionary", {}))

        print("✅ Enhanced Dictionary Pro loaded successfully!")
        print("🌟 Features: 100+ premium words, Wikipedia integration, pronunciations")

        # Launch GUI
        app = EnhancedTkinterDictionaryApp(engine, config)
        app.run()

    except ImportError as e:
        error_msg = f"Failed to start Enhanced Dictionary Pro: {e}"
        print(f"❌ Import error: {error_msg}")
        try:
            messagebox.showerror("Enhanced Dictionary Pro - Error", error_msg)
        except:
            pass
    except Exception as e:
        error_msg = f"Application error: {e}"
        print(f"❌ {error_msg}")
        try:
            messagebox.showerror("Enhanced Dictionary Pro - Error", error_msg)  
        except:
            pass

if __name__ == "__main__":
    main()
