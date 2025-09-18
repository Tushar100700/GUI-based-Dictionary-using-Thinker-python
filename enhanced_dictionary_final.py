"""
Enhanced Dictionary Pro - Final Version
Complete dictionary with 200+ words and Wikipedia integration
"""

import sys
import json
import tkinter as tk
from tkinter import messagebox
from pathlib import Path

# Add src to path
sys.path.append(str(Path(__file__).parent / "src"))

def load_all_dictionaries():
    """Load all available dictionary databases"""
    data_dir = Path(__file__).parent / "data"
    all_words = {}

    # Dictionary files to load
    dict_files = [
        "enhanced_offline_dictionary.json",
        "wikipedia_words_database.json",
        "comprehensive_dictionary.json",
        "offline_dictionary.json"
    ]

    total_loaded = 0

    for filename in dict_files:
        file_path = data_dir / filename
        if file_path.exists():
            try:
                with open(file_path, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                all_words.update(data)
                print(f"  ✅ Loaded {len(data)} words from {filename}")
                total_loaded += len(data)
            except Exception as e:
                print(f"  ❌ Error loading {filename}: {e}")

    print(f"📚 Total words loaded: {len(all_words)} (from {total_loaded} entries)")
    return all_words

def main():
    """Launch Enhanced Dictionary Pro with all databases"""
    try:
        print("🚀 Starting Enhanced Dictionary Pro - Final Version")
        print("=" * 60)

        # Load all dictionaries
        print("📚 Loading comprehensive word databases...")
        unified_words = load_all_dictionaries()

        if not unified_words:
            print("❌ No word databases found!")
            print("Run: python wikipedia_word_fetcher.py first")
            return

        print(f"✅ Loaded {len(unified_words)} total words!")

        # Try to import and launch GUI
        try:
            from gui.enhanced_tkinter_app import EnhancedTkinterDictionaryApp
            from core.enhanced_dictionary_engine import EnhancedDictionaryEngine
            from utils.config_manager import ConfigManager

            # Initialize components
            config = ConfigManager()
            engine = EnhancedDictionaryEngine(config.config.get("dictionary", {}))

            # Inject unified dictionary
            if hasattr(engine, 'offline_dict'):
                engine.offline_dict.update(unified_words)
                print(f"🔗 Integrated {len(unified_words)} words into engine")

            # Launch enhanced GUI
            print("🎯 Launching Enhanced Dictionary Pro GUI...")
            app = EnhancedTkinterDictionaryApp(engine, config)
            app.run()

        except ImportError as e:
            print(f"❌ GUI components not available: {e}")
            print("\n🔤 Starting Console Mode instead...")
            console_mode(unified_words)

    except Exception as e:
        print(f"❌ Error: {e}")
        messagebox.showerror("Enhanced Dictionary Pro", f"Error: {e}")

def console_mode(word_dict):
    """Console mode dictionary"""
    print("\n🔤 Enhanced Dictionary Pro - Console Mode")
    print("=" * 50)
    print("Commands: search <word>, list, stats, quit")

    while True:
        try:
            cmd = input("\nDictionary> ").strip().lower()

            if cmd in ['quit', 'exit', 'q']:
                break
            elif cmd == 'list':
                print(f"Available words: {len(word_dict)}")
                words = list(word_dict.keys())[:20]
                print(f"Sample: {', '.join(words)}")
            elif cmd == 'stats':
                print(f"Total words: {len(word_dict)}")
                categories = {}
                for word_data in word_dict.values():
                    cat = word_data.get('category', 'unknown')
                    categories[cat] = categories.get(cat, 0) + 1
                print("Categories:", categories)
            elif cmd.startswith('search '):
                word = cmd[7:].strip()
                if word in word_dict:
                    data = word_dict[word]
                    print(f"\n📖 {word.upper()}")
                    print("=" * 30)
                    if 'definitions' in data:
                        for i, definition in enumerate(data['definitions'], 1):
                            if isinstance(definition, dict):
                                print(f"{i}. {definition.get('definition', definition)}")
                            else:
                                print(f"{i}. {definition}")
                    if 'pronunciation' in data:
                        print(f"🔊 {data['pronunciation']}")
                    if 'examples' in data:
                        print("Examples:", data['examples'][0] if data['examples'] else 'None')
                else:
                    print(f"❌ '{word}' not found")
                    # Suggest similar words
                    similar = [w for w in word_dict.keys() if word in w][:3]
                    if similar:
                        print(f"Did you mean: {', '.join(similar)}")
            else:
                print("Commands: search <word>, list, stats, quit")

        except KeyboardInterrupt:
            print("\n👋 Goodbye!")
            break
        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    main()
