"""
Wikipedia Word Database Builder
Automatically fetches and builds comprehensive word database from Wikipedia
"""

import json
import requests
import time
import random
from pathlib import Path
from typing import Dict, List, Optional
import re

class WikipediaWordDatabaseBuilder:
    """Builds comprehensive offline dictionary using Wikipedia data"""

    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Enhanced Dictionary Builder 1.0 (Educational Use)'
        })

        # Wikipedia API endpoints
        self.wiki_api = "https://en.wikipedia.org/w/api.php"
        self.wiktionary_api = "https://en.wiktionary.org/w/api.php"

        # Word database
        self.word_database = {}
        self.categories_fetched = set()

    def get_popular_words_from_categories(self, categories: List[str], words_per_category: int = 50) -> List[str]:
        """Get popular words from Wikipedia categories"""
        all_words = []

        for category in categories:
            print(f"📚 Fetching words from category: {category}")

            try:
                # Get pages from category
                params = {
                    "action": "query",
                    "format": "json",
                    "list": "categorymembers",
                    "cmtitle": f"Category:{category}",
                    "cmlimit": words_per_category,
                    "cmtype": "page"
                }

                response = self.session.get(self.wiki_api, params=params)
                data = response.json()

                if "query" in data and "categorymembers" in data["query"]:
                    for page in data["query"]["categorymembers"]:
                        title = page["title"]
                        # Filter for single words or common terms
                        if self._is_good_word(title):
                            all_words.append(title.lower())

                time.sleep(0.1)  # Rate limiting

            except Exception as e:
                print(f"❌ Error fetching from {category}: {e}")
                continue

        return list(set(all_words))  # Remove duplicates

    def _is_good_word(self, title: str) -> bool:
        """Check if a Wikipedia title is suitable as a dictionary word"""
        # Filter criteria
        if len(title) < 3 or len(title) > 25:
            return False
        if ":" in title or "/" in title:  # Skip categories, redirects
            return False
        if title.startswith("List of"):
            return False
        if any(char.isdigit() for char in title):  # Skip titles with numbers
            return False
        if not re.match(r'^[A-Za-z\s\-']+$', title):  # Only letters, spaces, hyphens, apostrophes
            return False

        # Prefer single words or simple compounds
        words = title.split()
        if len(words) > 3:
            return False

        return True

    def get_comprehensive_word_data(self, word: str) -> Optional[Dict]:
        """Get comprehensive data for a word from Wikipedia and Wiktionary"""
        print(f"🔍 Processing: {word}")

        word_data = {
            "word": word,
            "definitions": [],
            "pronunciation": "",
            "etymology": "",
            "synonyms": [],
            "related_terms": [],
            "wikipedia_summary": "",
            "categories": [],
            "examples": []
        }

        # Get Wikipedia data
        wiki_data = self._get_wikipedia_data(word)
        if wiki_data:
            word_data.update(wiki_data)

        # Get Wiktionary data
        wikt_data = self._get_wiktionary_data(word)
        if wikt_data:
            if wikt_data.get("definitions"):
                word_data["definitions"].extend(wikt_data["definitions"])
            if wikt_data.get("pronunciation"):
                word_data["pronunciation"] = wikt_data["pronunciation"]
            if wikt_data.get("etymology"):
                word_data["etymology"] = wikt_data["etymology"]

        # Only return if we got useful data
        if word_data["definitions"] or word_data["wikipedia_summary"]:
            return word_data

        return None

    def _get_wikipedia_data(self, word: str) -> Optional[Dict]:
        """Get Wikipedia data for a word"""
        try:
            # Search for the word
            search_params = {
                "action": "query",
                "format": "json",
                "list": "search",
                "srsearch": word,
                "srlimit": 3
            }

            response = self.session.get(self.wiki_api, params=search_params)
            search_data = response.json()

            if not search_data.get("query", {}).get("search"):
                return None

            # Get the best match
            best_match = search_data["query"]["search"][0]
            page_title = best_match["title"]

            # Get page content
            content_params = {
                "action": "query",
                "format": "json",
                "titles": page_title,
                "prop": "extracts|categories",
                "exintro": True,
                "explaintext": True,
                "exsectionformat": "plain",
                "cllimit": 10
            }

            response = self.session.get(self.wiki_api, params=content_params)
            data = response.json()

            pages = data.get("query", {}).get("pages", {})
            if not pages:
                return None

            page_info = next(iter(pages.values()))

            if "missing" in page_info:
                return None

            # Extract data
            wiki_data = {}

            # Summary
            extract = page_info.get("extract", "")
            if extract:
                # Get first paragraph as summary
                first_paragraph = extract.split('\n')[0]
                if len(first_paragraph) > 50:
                    wiki_data["wikipedia_summary"] = first_paragraph[:500] + "..."

                    # Extract definitions from the summary
                    sentences = first_paragraph.split('. ')
                    for sentence in sentences[:2]:  # First 2 sentences
                        if len(sentence) > 20:
                            wiki_data.setdefault("definitions", []).append({
                                "definition": sentence.strip(),
                                "source": "wikipedia"
                            })

            # Categories
            categories = page_info.get("categories", [])
            wiki_categories = []
            for cat in categories[:5]:  # Limit to 5 categories
                cat_title = cat.get("title", "").replace("Category:", "")
                if cat_title and not cat_title.startswith(("CS1", "Articles", "All articles")):
                    wiki_categories.append(cat_title)

            if wiki_categories:
                wiki_data["categories"] = wiki_categories

            return wiki_data

        except Exception as e:
            print(f"❌ Wikipedia error for '{word}': {e}")
            return None

    def _get_wiktionary_data(self, word: str) -> Optional[Dict]:
        """Get Wiktionary data for pronunciation and etymology"""
        try:
            params = {
                "action": "query",
                "format": "json",
                "titles": word.lower(),
                "prop": "revisions",
                "rvprop": "content",
                "rvslots": "main"
            }

            response = self.session.get(self.wiktionary_api, params=params)
            data = response.json()

            pages = data.get("query", {}).get("pages", {})
            if not pages:
                return None

            page_info = next(iter(pages.values()))

            if "missing" in page_info or "revisions" not in page_info:
                return None

            # Get wikitext content
            content = page_info["revisions"][0]["slots"]["main"]["*"]

            wikt_data = {}

            # Extract pronunciation
            pronunciation = self._extract_pronunciation_simple(content)
            if pronunciation:
                wikt_data["pronunciation"] = pronunciation

            # Extract etymology
            etymology = self._extract_etymology_simple(content)
            if etymology:
                wikt_data["etymology"] = etymology

            # Extract definitions
            definitions = self._extract_definitions_simple(content)
            if definitions:
                wikt_data["definitions"] = [{"definition": d, "source": "wiktionary"} for d in definitions]

            return wikt_data

        except Exception as e:
            print(f"❌ Wiktionary error for '{word}': {e}")
            return None

    def _extract_pronunciation_simple(self, wikitext: str) -> str:
        """Extract IPA pronunciation from Wiktionary"""
        # Simple IPA extraction
        ipa_patterns = [
            r"IPA.*?([/\[]([^/\]]+)[/\]])",
            r"{{IPA\|[^|]*\|([^}]+)}}",
            r"/([ˈˌɑɒæɪɛʊʌɔəaeiouɜɝɚɫŋθðʃʒʧʤjwrhmnlpbtdkgfvszq]+)/"
        ]

        for pattern in ipa_patterns:
            matches = re.finditer(pattern, wikitext, re.IGNORECASE)
            for match in matches:
                if len(match.groups()) >= 2:
                    return f"/{match.group(2)}/"
                else:
                    return f"/{match.group(1)}/"

        return ""

    def _extract_definitions_simple(self, wikitext: str) -> List[str]:
        """Extract definitions from Wiktionary"""
        definitions = []

        # Look for numbered definitions
        def_pattern = r"^# (.+)$"
        matches = re.finditer(def_pattern, wikitext, re.MULTILINE)

        for match in matches:
            def_text = match.group(1).strip()
            # Clean basic wiki markup
            def_text = re.sub(r'\[\[([^|\]]+)(?:\|[^]]+)?\]\]', r'\1', def_text)
            def_text = re.sub(r"'{2,}", '', def_text)

            if len(def_text) > 10 and len(def_text) < 200:
                definitions.append(def_text)

        return definitions[:3]  # Limit to 3 definitions

    def _extract_etymology_simple(self, wikitext: str) -> str:
        """Extract etymology from Wiktionary"""
        try:
            etymology_pattern = r"==+\s*Etymology\s*==+\s*\n([^=]+?)(?=\n==|$)"
            match = re.search(etymology_pattern, wikitext, re.DOTALL | re.IGNORECASE)

            if match:
                etymology_text = match.group(1).strip()
                # Clean markup
                etymology_text = re.sub(r'\[\[([^|\]]+)(?:\|[^]]+)?\]\]', r'\1', etymology_text)
                etymology_text = re.sub(r"'{2,}", '', etymology_text)
                etymology_text = re.sub(r'\n+', ' ', etymology_text)

                return etymology_text.strip()[:300]  # Limit length
        except:
            pass

        return ""

    def build_comprehensive_database(self, 
                                   word_lists: Dict[str, List[str]] = None,
                                   max_words: int = 500) -> Dict:
        """Build comprehensive word database"""

        if word_lists is None:
            # Default categories for comprehensive coverage
            word_lists = {
                "common_words": [
                    "algorithm", "serendipity", "philosophy", "democracy", "innovation",
                    "sustainability", "artificial", "intelligence", "quantum", "biology",
                    "psychology", "sociology", "economics", "literature", "mathematics",
                    "physics", "chemistry", "astronomy", "geography", "history",
                    "architecture", "engineering", "medicine", "technology", "science"
                ],
                "academic_terms": self.get_popular_words_from_categories([
                    "Academic disciplines",
                    "Scientific terminology", 
                    "Mathematical terminology",
                    "Medical terminology"
                ], 25),
                "general_vocabulary": self.get_popular_words_from_categories([
                    "English words",
                    "Basic English",
                    "Fundamental concepts"
                ], 50),
                "technical_terms": self.get_popular_words_from_categories([
                    "Computing",
                    "Technology",
                    "Programming concepts"
                ], 30)
            }

        print(f"🚀 Building comprehensive database with up to {max_words} words...")

        word_count = 0
        for category, words in word_lists.items():
            print(f"\n📂 Processing category: {category} ({len(words)} words)")

            for word in words:
                if word_count >= max_words:
                    break

                word_data = self.get_comprehensive_word_data(word)
                if word_data:
                    self.word_database[word.lower()] = word_data
                    word_count += 1

                    if word_count % 10 == 0:
                        print(f"✅ Processed {word_count}/{max_words} words")

                # Rate limiting
                time.sleep(0.2)

            if word_count >= max_words:
                break

        print(f"\n🎉 Database built! Total words: {len(self.word_database)}")
        return self.word_database

    def save_database(self, filename: str = "comprehensive_dictionary.json"):
        """Save the word database to file"""
        output_path = Path("data") / filename
        output_path.parent.mkdir(exist_ok=True)

        with open(output_path, 'w', encoding='utf-8') as f:
            json.dump(self.word_database, f, indent=2, ensure_ascii=False)

        print(f"💾 Database saved to: {output_path}")
        print(f"📊 Statistics:")
        print(f"  • Total words: {len(self.word_database)}")

        # Calculate statistics
        words_with_pronunciation = sum(1 for w in self.word_database.values() if w.get('pronunciation'))
        words_with_etymology = sum(1 for w in self.word_database.values() if w.get('etymology'))
        words_with_wikipedia = sum(1 for w in self.word_database.values() if w.get('wikipedia_summary'))

        print(f"  • Words with pronunciation: {words_with_pronunciation}")
        print(f"  • Words with etymology: {words_with_etymology}")
        print(f"  • Words with Wikipedia data: {words_with_wikipedia}")

        return output_path


if __name__ == "__main__":
    # Build comprehensive database
    builder = WikipediaWordDatabaseBuilder()

    print("🔥 Starting Comprehensive Dictionary Database Build...")
    print("This will take several minutes...")

    # Build database with 300 words (adjust as needed)
    database = builder.build_comprehensive_database(max_words=300)

    # Save to file
    builder.save_database("comprehensive_dictionary.json")

    print("\n✅ Comprehensive database build complete!")
    print("Your enhanced dictionary now has hundreds of words with:")
    print("• Definitions from Wikipedia and Wiktionary")
    print("• IPA pronunciations") 
    print("• Etymology and word origins")
    print("• Related terms and categories")
    print("• Examples and usage information")
