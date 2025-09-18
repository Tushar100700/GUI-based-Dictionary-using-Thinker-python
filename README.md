# GUI-based-Dictionary-using-Thinker-python
🧠 GUI-Based Dictionary (Tkinter + Python) 🔎 Simple, user-friendly desktop dictionary built with Tkinter  A lightweight GUI dictionary application written in Python using Tkinter. The app lets users search for word meanings, example sentences, pronunciations (if available), and synonyms  using Python.

<img src="https://github.com/Tushar100700/GUI-based-Dictionary-using-Thinker-python/blob/main/Screenshot%202025-09-18%20161715.png">

✨ Features

Clean Tkinter graphical interface with search bar and results panel.

Fetches definitions, examples, phonetics, and synonyms.

Option to use a public dictionary API (online) or local WordNet (offline via NLTK) as the backend.

Error handling for missing words and network failures.

Save favorite words to a local JSON file for quick access.

Lightweight and cross-platform (Windows / macOS / Linux).

🛠️ Built With

Python 3.8+

Tkinter (standard library) — for GUI

requests — for calling an online dictionary API (optional)

nltk (optional) — WordNet integration for offline definitions

json / os — for local favorites storage

📁 Project Structure
├── app.py                 # Main Tkinter application
├── dictionary_api.py      # Wrapper to call online dictionary API (optional)
├── wordnet_backend.py     # WordNet helper (optional)
├── favorites.json         # Saved favorite words (created at runtime)
├── requirements.txt       # Third-party packages (requests, nltk)
├── images/
│   └── screenshot.png     # Screenshot for README
└── README.md

